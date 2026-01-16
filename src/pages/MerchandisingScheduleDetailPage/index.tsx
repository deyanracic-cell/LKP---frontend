import React, { useCallback, useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react';
import { useSelector } from 'react-redux';
import { matchPath, useLocation, useNavigate } from 'react-router-dom';

import { PageHeader } from '@ant-design/pro-layout';
import { Button, DatePicker, Flex, message, notification, Spin, Switch } from 'antd';
import locale from 'antd/es/date-picker/locale/ru_RU';
import {
    MerchandisingScheduleActions,
    MerchandisingScheduleLegend,
    MerchandisingScheduleTable,
    ScheduleToolbar,
} from 'components/services/merchandising/scheduleDetail';
import { TitlePage } from 'components/ui/titlePage/titlePage';
import dayjs, { Dayjs } from 'dayjs';
import { IRootState } from 'redux/reducers/state';
import { useMerchandisingScheduleDetailPageActions } from 'redux/slices/merchandising';
import { useAppDispatch } from 'redux/store';
import {
    getMerchandisingScheduleDetailSelectors,
    workingHoursSelector,
} from 'selectors/merchandising/merchandisingScheduleDetailPageSelectors';
import { getMerchandisingScheduleDetail } from 'services/merchandising/getMerchandisingScheduleDetail';
import { updateMerchandisingScheduleDetail } from 'services/merchandising/updateMerchandisingScheduleDetail';
import { DateFormat } from 'types';
import {
    buildProductGroupsForSave,
    groupStoresWithScheduleDeliveryByDate,
} from 'utils/merchandising';

import {
    updateMerchandisingScheduleDetailMutation,
    useCreateMutation,
    useRegisterMutation,
} from '../../api/merchandisingSchedule/api';
import { scheduleDeliveryApi } from '../../api/scheduleDelivery/api';
import {
    MerchandisingSwitchTo1CWarning,
    MerchandisingViewSwitcher,
} from '../../components/services/merchandising/common';
import { BaseButton } from '../../components/ui/BaseButton/BaseButton';
import { classNames } from '../../utils/classNames/classNames';

import cls from './styles.module.scss';

dayjs.locale('ru');

// todo требуется рефаткор и вынос логики в отедельные части
const MerchandisingScheduleDetailPage = () => {
    const dispatch = useAppDispatch();
    const navigate = useNavigate();

    // todo исправить после того как будет сделана нормальная маршрутизация
    const location = useLocation();

    const merchMatch = matchPath(
        { path: '/services/merchandising/:id', end: false },
        location.pathname,
    );

    const id = merchMatch?.params?.id as string | undefined;

    const supplierId = useSelector((state: IRootState) => {
        return state.user.currentSupplier.id;
    });

    const [isAddAllLoading, setIsAddAllLoading] = useState(false);
    const [isUpdatingSchedule, setIsUpdatingSchedule] = useState(false);

    const skipInitialFetchRef = useRef(false);
    const initialSupplierIdRef = useRef<string | null>(null);

    const {
        scheduleDetail,
        period: periodState,
        waresGroupsByWh,
        isLoading,
        scheduleAdapter,
        selectedWorkingHours,
    } = useSelector(getMerchandisingScheduleDetailSelectors);

    const workingHours = useSelector(workingHoursSelector);

    const [multiMode, setMultiMode] = useState(false);
    const [isDeliveryHighlightEnabled, setIsDeliveryHighlightEnabled] = useState(false);

    const [createSchedule, { isLoading: isCreating }] = useCreateMutation();
    const [registerSchedule, { isLoading: isRegistrLoading }] = useRegisterMutation();

    const isNewSchedulePage = useMemo(() => {
        return id === 'new';
    }, [id]);

    const isSavingOrRegistering = isCreating || isUpdatingSchedule || isRegistrLoading;

    const spinTip = useMemo(() => {
        if (isCreating || isUpdatingSchedule) {
            return (
                <div className={cls.spinTip}>
                    Процесс сохранения графика может занимать некоторое время.
                    <br />
                    Пожалуйста, подождите...
                </div>
            );
        }
        if (isRegistrLoading) {
            return (
                <div className={cls.spinTip}>
                    Процесс проведения графика может занимать некоторое время.
                    <br />
                    Пожалуйста, подождите...
                </div>
            );
        }
        return null;
    }, [isCreating, isUpdatingSchedule, isRegistrLoading]);

    const { setScheduleDetailPeriod, resetDetail, setSelectedWorkingHours, setScheduleFromApi } =
        useMerchandisingScheduleDetailPageActions();

    const canMultiSelect = workingHours.length > 1;

    const formattedDate = useMemo(() => {
        let date = {
            dateFrom: '',
            dateTo: '',
        };
        if (periodState) {
            date = {
                dateFrom: dayjs(periodState[0], DateFormat.toStringDD).format('DD.MM.YYYY'),
                dateTo: periodState ? dayjs(periodState[1]).format('DD.MM.YYYY') : '',
            };
        }
        return date;
    }, [periodState]);

    const [loadScheduleDelivery, { data: scheduleDelivery, isLoading: isScheduleDeliveryLoading }] =
        scheduleDeliveryApi.endpoints.getScheduleCommonRaw.useLazyQuery();

    const handleHighlightDeliveryChange = (checked: boolean) => {
        setIsDeliveryHighlightEnabled(checked);

        if (checked) {
            if (!supplierId || !formattedDate.dateFrom || !formattedDate.dateTo) return;

            loadScheduleDelivery({
                supplierCode: supplierId,
                dateFrom: formattedDate.dateFrom,
                dateTo: formattedDate.dateTo,
                stores: 'None',
            });
        }
    };

    const groupedStoresWithScheduleDelivery = useMemo(
        () =>
            isDeliveryHighlightEnabled
                ? groupStoresWithScheduleDeliveryByDate(scheduleDelivery?.data || [])
                : {},
        [scheduleDelivery, isDeliveryHighlightEnabled],
    );

    const getSchedule = useCallback(() => {
        if (skipInitialFetchRef.current) {
            skipInitialFetchRef.current = false;
            return;
        }

        // грузим деталку ТОЛЬКО если supplier не менялся со времени захода
        if (
            id &&
            !isNewSchedulePage &&
            supplierId &&
            initialSupplierIdRef.current &&
            supplierId === initialSupplierIdRef.current
        ) {
            dispatch(getMerchandisingScheduleDetail({ guid: id, supplierId }));
        }
        // иначе просто ничего не делаем — редирект уже сделает useLayoutEffect
    }, [dispatch, id, isNewSchedulePage, supplierId]);

    const saveMerchSchedule = useCallback(
        async ({
            navigateOnCreate = false,
        }: {
            navigateOnCreate?: boolean;
        } = {}) => {
            if (!workingHours.length) {
                message.warning('Добавьте хотя бы одного сотрудника');
                return false;
            }

            const invalid = workingHours.filter(
                (wh) => !wh.store || String(wh.store).trim() === '',
            );

            if (invalid.length) {
                const names = invalid
                    .map((wh) => wh.merchandiserName || wh.merchandiser)
                    .filter(Boolean)
                    .slice(0, 5)
                    .join(', ');
                message.error(
                    `У некоторых строк не выбран магазин. Поставьте магазин для: ${names}${
                        invalid.length > 5 ? ' и др.' : ''
                    }`,
                );
                return false;
            }

            if (isNewSchedulePage) {
                // сшиваем рабочие часы с расписанием из scheduleAdapter
                const workingHoursPayload = workingHours.map((wh) => {
                    const bucket = scheduleAdapter?.[wh.guid];
                    const schedule = bucket ? bucket.ids.map((el) => bucket.entities[el]!) : [];
                    return { ...wh, schedule };
                });

                const body = {
                    supplierId,
                    comment: scheduleDetail?.comment ?? '',
                    period: dayjs(scheduleDetail?.period).startOf('month').format('YYYY-MM-DD'),
                    workingHours: workingHoursPayload,
                    productGroups: buildProductGroupsForSave(waresGroupsByWh).map((el) => {
                        return {
                            ...el,
                            productGroup: el.productGroup,
                        };
                    }),
                };

                try {
                    const res = await createSchedule(body).unwrap();
                    const apiData = res?.data;
                    const guid = apiData?.guid;
                    if (!guid) {
                        message.error('Сервер не вернул GUID созданного графика');
                        return false;
                    }

                    setScheduleFromApi(apiData);

                    notification.open({
                        type: 'success',
                        message: '',
                        description: 'График создан',
                    });

                    if (navigateOnCreate) {
                        skipInitialFetchRef.current = true;
                        navigate(`/services/merchandising/${guid}`);
                    }

                    return true;
                } catch (e) {
                    return false;
                }
            } else {
                try {
                    setIsUpdatingSchedule(true);
                    const ok = await dispatch(updateMerchandisingScheduleDetail()).unwrap();
                    return ok;
                } finally {
                    setIsUpdatingSchedule(false);
                }
            }
        },
        [
            workingHours,
            isNewSchedulePage,
            supplierId,
            scheduleDetail?.comment,
            scheduleDetail?.period,
            waresGroupsByWh,
            scheduleAdapter,
            createSchedule,
            setScheduleFromApi,
            navigate,
            dispatch,
        ],
    );

    const updateMerchSchedule = () => saveMerchSchedule({ navigateOnCreate: true });

    const onPeriodChange = (value: Dayjs) => {
        setScheduleDetailPeriod(dayjs(value));
    };

    const onConfirm: () => Promise<boolean> = useCallback(async () => {
        const ok = await saveMerchSchedule({ navigateOnCreate: false });
        return Boolean(ok);
    }, [saveMerchSchedule]);

    const toggleMulti = useCallback(() => {
        setMultiMode((v) => {
            setSelectedWorkingHours([]);
            const next = !v;
            // при выключении режима множественного выбора — очистим мультивыбор
            if (!next) setSelectedWorkingHours([]);
            return next;
        });
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, []);

    const addAllMerchandisers = useCallback(async () => {
        setIsAddAllLoading(true);
        if (!isNewSchedulePage && id) {
            try {
                const updated = await dispatch(
                    updateMerchandisingScheduleDetailMutation({
                        guid: id,
                        body: {
                            fillWithAllMerchandisers: true,
                            supplierId,
                        },
                    }),
                ).unwrap();

                // @ts-ignore
                if (updated?.data) {
                    // @ts-ignore
                    setScheduleFromApi(updated.data);
                }

                notification.open({
                    type: 'success',
                    message: '',
                    description: 'Все мерчандайзеры добавлены в график',
                });

                return true;
            } catch (e) {
                console.log(e);
                message.error('Не удалось добавить всех мерчандайзеров');
                return false;
            } finally {
                setIsAddAllLoading(false);
            }
        }

        const body = {
            supplierId,
            period: dayjs(scheduleDetail?.period).startOf('month').format('YYYY-MM-DD'),
            comment: scheduleDetail?.comment ?? '',
        };

        try {
            const res = await createSchedule(body).unwrap();
            const guid = res?.data?.guid;
            if (!guid) {
                return false;
            }

            notification.open({
                type: 'success',
                message: '',
                description: 'График создан',
            });

            const updatedRes = await dispatch(
                updateMerchandisingScheduleDetailMutation({
                    guid,
                    body: {
                        fillWithAllMerchandisers: true,
                        supplierId,
                    },
                }),
            ).unwrap();
            // @ts-ignore
            if (updatedRes?.data) {
                // @ts-ignore
                setScheduleFromApi(updatedRes.data);
            }

            notification.open({
                type: 'success',
                message: '',
                description: 'Все мерчандайзеры добавлены в график',
            });
            skipInitialFetchRef.current = true;
            navigate(`/services/merchandising/${guid}`);

            return true;
        } catch (e) {
            return false;
        } finally {
            setIsAddAllLoading(false);
        }
    }, [
        isNewSchedulePage,
        id,
        supplierId,
        scheduleDetail?.period,
        scheduleDetail?.comment,
        dispatch,
        createSchedule,
        navigate,
        setScheduleFromApi,
    ]);

    const pageTitle = useMemo(() => {
        return `График №${scheduleDetail?.number || ''}`;
    }, [scheduleDetail?.number]);

    const isPeriodInPast = useMemo(() => {
        if (!scheduleDetail?.period) return false;

        const periodMonth = dayjs(scheduleDetail.period).startOf('month');
        const thisMonth = dayjs().startOf('month');

        // true, если период строго раньше текущего месяца
        return periodMonth.isBefore(thisMonth, 'month');
    }, [scheduleDetail?.period]);

    const confirmOnNavigate = useMemo(() => {
        return (
            (!isNewSchedulePage || (isNewSchedulePage && Boolean(workingHours.length))) &&
            !isPeriodInPast
        );
    }, [isNewSchedulePage, isPeriodInPast, workingHours.length]);

    const disabledMonth = useCallback((current: Dayjs) => {
        if (!current) return false;

        const startOfThisMonth = dayjs().startOf('month');

        // true => месяц задизейблен
        return current.isBefore(startOfThisMonth, 'month');
    }, []);

    const actionBtnMods = {
        [cls.actionBtnDisabled]: isPeriodInPast,
    };

    const registerMerchSchedule = useCallback(async () => {
        if (!id || id === 'new') {
            return;
        }

        try {
            await registerSchedule({
                guid: id,
                body: {
                    supplierId,
                },
            }).unwrap();

            notification.open({
                type: 'success',
                message: '',
                description: 'График проведён',
            });
        } catch (e) {
            message.error('Не удалось провести график');
        }
    }, [id, registerSchedule, supplierId]);

    useEffect(() => {
        if (id === 'new') {
            resetDetail();
        }
    }, [id, resetDetail]);

    useEffect(() => {
        getSchedule();
    }, [getSchedule]);

    useLayoutEffect(() => {
        if (!supplierId) return;

        // Зафиксировали supplier на момент открытия страницы
        if (initialSupplierIdRef.current === null) {
            initialSupplierIdRef.current = supplierId;
            return;
        }

        // Как только supplierId стал другим — мгновенно уходим на список
        if (supplierId !== initialSupplierIdRef.current) {
            navigate('/services/merchandising', { replace: true });
        }
    }, [supplierId, navigate]);

    const goToSchedulePage = () => navigate('/services/merchandising');

    return (
        <>
            {isSavingOrRegistering && <Spin spinning tip={spinTip} fullscreen />}
            <Flex
                vertical
                className={classNames(cls.MerchandisingSchedulePage, {}, [
                    'merchandising-schedule-detail',
                ])}
            >
                <PageHeader
                    className={cls.header}
                    backIcon={false}
                    title={
                        <Flex gap={16} vertical>
                            <MerchandisingSwitchTo1CWarning />
                            <Flex gap={16} align="center">
                                <TitlePage title={pageTitle} />
                                <MerchandisingViewSwitcher
                                    confirmOnNavigate={confirmOnNavigate}
                                    onConfirm={onConfirm}
                                />
                            </Flex>
                        </Flex>
                    }
                    extra={[
                        <BaseButton
                            type="button"
                            text="Назад"
                            key="linkReport"
                            onClick={goToSchedulePage}
                        />,
                        <ScheduleToolbar getSchedule={getSchedule} />,
                    ]}
                />

                <Flex vertical gap={20} justify="start" style={{ marginBottom: 40 }}>
                    {scheduleDetail?.comment && <div>{scheduleDetail?.comment}</div>}

                    <Flex gap={20} align="end">
                        <Flex vertical gap={8}>
                            <span>Период: </span>
                            <DatePicker
                                allowClear={false}
                                format="MM.YYYY"
                                locale={locale}
                                picker="month"
                                value={scheduleDetail.period}
                                onChange={onPeriodChange}
                                disabled={!isNewSchedulePage}
                                disabledDate={disabledMonth}
                            />
                        </Flex>

                        <Button
                            onClick={updateMerchSchedule}
                            disabled={
                                isCreating || isUpdatingSchedule || isLoading || isPeriodInPast
                            }
                            loading={isCreating || isUpdatingSchedule}
                            className={classNames(
                                'green completingApplication__update',
                                actionBtnMods,
                            )}
                        >
                            Сохранить
                        </Button>

                        {!isNewSchedulePage && (
                            <Button
                                onClick={registerMerchSchedule}
                                loading={isRegistrLoading}
                                disabled={
                                    isRegistrLoading ||
                                    isUpdatingSchedule ||
                                    isLoading ||
                                    isPeriodInPast
                                }
                                className={classNames(
                                    'green completingApplication__update',
                                    actionBtnMods,
                                )}
                            >
                                Провести
                            </Button>
                        )}
                    </Flex>

                    <MerchandisingScheduleActions
                        multiMode={multiMode}
                        toggleMulti={toggleMulti}
                        addAllMerchandisers={addAllMerchandisers}
                        canMultiSelect={canMultiSelect}
                        period={scheduleDetail.period}
                        isAddAllLoading={isAddAllLoading}
                        isNewSchedulePage={isNewSchedulePage}
                        disabled={isLoading}
                    />
                </Flex>
                <Flex justify="space-between" align="center">
                    <MerchandisingScheduleLegend />
                    <Flex align="center" gap={8}>
                        <span>Подсветить ячейки с поставкой</span>
                        <Switch
                            checked={isDeliveryHighlightEnabled}
                            onChange={handleHighlightDeliveryChange}
                            loading={isScheduleDeliveryLoading}
                            disabled={isScheduleDeliveryLoading || isLoading}
                        />
                    </Flex>
                </Flex>
                <MerchandisingScheduleTable
                    className={cls.table}
                    loading={isLoading || isAddAllLoading}
                    storesWithScheduleDelivery={groupedStoresWithScheduleDelivery}
                    period={scheduleDetail?.period}
                    multiMode={multiMode}
                    selectedKeys={selectedWorkingHours}
                    setSelectedKeys={setSelectedWorkingHours}
                />
            </Flex>
        </>
    );
};

export default MerchandisingScheduleDetailPage;
