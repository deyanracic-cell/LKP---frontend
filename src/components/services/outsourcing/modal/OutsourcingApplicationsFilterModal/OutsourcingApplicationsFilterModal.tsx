import { FC, useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { useSelector } from 'react-redux';

import { DatePicker, Form, Modal, Select } from 'antd';
import locale from 'antd/es/date-picker/locale/ru_RU';
import { Spin } from 'antd/lib';
import { DefaultOptionType } from 'antd/lib/select';
import { outsourcingApi } from 'api/outsourcing/api';
import { REQUIRED_FIELD_MESSAGE } from 'const/constants';
import dayjs from 'dayjs';
import { ReactComponent as ModalCloseIcon } from 'icons/cancel.svg';
import { inputContainOption } from 'modules/antd/utils';
import { openNotification } from 'modules/common';
import type { ValidateErrorEntity } from 'rc-field-form/lib/interface';
import { commonActions, outsourcingActions } from 'redux/actions';
import { IRootState } from 'redux/reducers/state';
import { useAppDispatch } from 'redux/store';
import {
    DateFormat,
    DatePickerType,
    IAvailableStores,
    IFilteredDataForOutsourcingApplications,
} from 'types';

import { BaseButton } from '../../../../ui/BaseButton/BaseButton';
import { TitleModal } from '../../../../ui/titleModal/titleModal';
import { buildCommonFormValues } from '../../utils';

import './style.css';

const { Option } = Select;

interface IValuesForFilteringStores {
    formats: string[];
    cities: string[];
}

interface IOutsourcingApplicationsFilterModalContainerProps {
    isOpen: boolean;
    onCloseFiltersModal: () => void;
}

const INITIAL_FILTERED_DATA = {
    period: { startDate: '', endDate: '' },
    stores: [],
    direction: [],
    typeWork: [],
    employeeGuid: [],
};

const OutsourcingApplicationsFilterModal: FC<IOutsourcingApplicationsFilterModalContainerProps> = ({
    isOpen,
    onCloseFiltersModal,
}) => {
    const dispatch = useAppDispatch();
    const [form] = Form.useForm();
    const periods = useSelector((state: IRootState) => state.outsourcing.period);
    const currentSupplier = useSelector((state: IRootState) => state.user.currentSupplier);
    const { availableCities, availableFormats, filterStores, loadingAvailableStores } = useSelector(
        (state: IRootState) => state.common,
    );

    const [valuesForFilteringStores, setValuesForFilteringStores] =
        useState<IValuesForFilteringStores>({
            formats: [],
            cities: [],
        });
    const [currFilteredStores, setCurrFilteredStores] = useState<IAvailableStores[]>([]);
    const [filteredStoresIds, setFilteredStoresIds] = useState<string[]>([]);
    const [filteredData, setFilteredData] =
        useState<IFilteredDataForOutsourcingApplications>(INITIAL_FILTERED_DATA);
    const prevSupplierIdRef = useRef<string | null>(null);

    const { data: listOfTypesWork, isLoading: isLoadingTypesWork } =
        outsourcingApi.endpoints.getWorkTypes.useQuery(undefined, {
            skip: !isOpen,
            refetchOnMountOrArgChange: false,
        });
    const { data: listOfEmployees, isLoading: isLoadingEmployees } =
        outsourcingApi.endpoints.getOutsourcingEmployees.useQuery(
            { supplierCode: currentSupplier.id, stores: '' },
            { skip: !isOpen, refetchOnMountOrArgChange: false },
        );

    const { formatsIds, citiesIds, formValues } = useMemo(
        () => buildCommonFormValues(availableFormats, availableCities),
        [availableFormats, availableCities],
    );

    const resetFiltersState = useCallback(() => {
        const nextPeriod = {
            startDate: periods.startDate,
            endDate: periods.endDate,
        };

        setFilteredData({
            ...INITIAL_FILTERED_DATA,
            period: nextPeriod,
        });
        setValuesForFilteringStores({ formats: [], cities: [] });
        setCurrFilteredStores([]);
        setFilteredStoresIds([]);
        form.resetFields();

        if (nextPeriod.startDate && nextPeriod.endDate) {
            form.setFieldsValue({
                period: [
                    dayjs(nextPeriod.startDate, DateFormat.toStringDD),
                    dayjs(nextPeriod.endDate, DateFormat.toStringDD),
                ],
            });
        }
    }, [form, periods.endDate, periods.startDate]);

    useEffect(() => {
        form.setFieldsValue(formValues);
        setValuesForFilteringStores({ formats: formatsIds, cities: citiesIds });
    }, [citiesIds, form, formValues, formatsIds]);

    useEffect(() => {
        const supplierId = currentSupplier?.id ?? null;

        if (!supplierId) {
            prevSupplierIdRef.current = null;
            return;
        }

        if (prevSupplierIdRef.current && prevSupplierIdRef.current !== supplierId) {
            resetFiltersState();
        }

        prevSupplierIdRef.current = supplierId;
    }, [currentSupplier?.id, resetFiltersState]);

    useEffect(() => {
        dispatch(
            commonActions.getFilterStores({
                formats: valuesForFilteringStores.formats,
                cities: valuesForFilteringStores.cities,
            }),
        );
    }, [dispatch, valuesForFilteringStores.cities, valuesForFilteringStores.formats]);

    useEffect(() => {
        if (
            valuesForFilteringStores.cities?.length === 0 ||
            valuesForFilteringStores.formats?.length === 0
        ) {
            setCurrFilteredStores([]);
            setFilteredStoresIds([]);
        } else {
            const stores = filterStores.map((param) => param.id);
            setCurrFilteredStores(filterStores);
            setFilteredStoresIds(stores);
        }
    }, [
        filterStores,
        form,
        valuesForFilteringStores.cities?.length,
        valuesForFilteringStores.formats?.length,
    ]);

    useEffect(() => {
        setFilteredData((prev) => {
            const prevStores = prev.stores ?? [];
            const nextStores = prevStores.filter((id) => filteredStoresIds.includes(id));

            if (nextStores.length !== prevStores.length) {
                openNotification(
                    'info',
                    '',
                    `Сняты ${prevStores.length - nextStores.length} магазин(а/ов): не подходят под новые фильтры`,
                );
            }

            form.setFieldsValue({ stores: nextStores });
            return { ...prev, stores: nextStores };
        });
    }, [filteredStoresIds, form]);

    useEffect(() => {
        const { startDate, endDate } = periods;
        form.setFieldsValue({
            period: [
                dayjs(startDate, DateFormat.toStringDD),
                dayjs(endDate, DateFormat.toStringDD),
            ],
        });

        setFilteredData((prevState) => ({
            ...prevState,
            period: { startDate, endDate },
        }));
    }, [form, periods]);

    const handleDateRangeChange = (newDate: DatePickerType, dateString: string[]) => {
        const startDate = !newDate ? periods.startDate : dateString[0];
        const endDate = !newDate ? periods.endDate : dateString[1];

        setFilteredData((prevState) => ({
            ...prevState,
            period: { startDate, endDate },
        }));
    };

    const handleApplyFilters = async () => {
        try {
            await form.validateFields();

            dispatch(outsourcingActions.setFilteredDataForApplications(filteredData));
            dispatch(outsourcingActions.setReloadApplications(true));
            onCloseFiltersModal();
        } catch (error) {
            const errorInfo = error as ValidateErrorEntity;
            if (errorInfo.errorFields?.length > 0) {
                openNotification('error', 'Ошибка', 'Заполните поля');
            }
        }
    };

    return (
        <Modal
            className="modal OutsourcingApplicationsFilterModal"
            forceRender
            title={<TitleModal text="Фильтры" />}
            open={isOpen}
            onCancel={onCloseFiltersModal}
            closeIcon={<ModalCloseIcon />}
            footer={
                <div className="OutsourcingApplicationsFilterModal__footer">
                    <BaseButton text="Применить" onClick={handleApplyFilters} type="button" />
                </div>
            }
        >
            <Form form={form} labelCol={{ span: 6 }} size="small" requiredMark>
                <Spin
                    size="small"
                    spinning={isLoadingTypesWork || loadingAvailableStores || isLoadingEmployees}
                >
                    <Form.Item
                        name="period"
                        label={
                            <p className="OutsourcingApplicationsFilterModal__subtitle">Период</p>
                        }
                    >
                        <DatePicker.RangePicker
                            className="OutsourcingApplicationsFilterModal__rangePicker"
                            format="DD.MM.YYYY"
                            locale={locale}
                            getPopupContainer={(trigger) => trigger.parentElement ?? trigger}
                            onChange={handleDateRangeChange}
                        />
                    </Form.Item>
                    <Form.Item
                        className="OutsourcingApplicationsFilterModal__item"
                        name="formats"
                        label={
                            <p className="OutsourcingApplicationsFilterModal__subtitle">Форматы</p>
                        }
                        rules={[{ required: true, message: REQUIRED_FIELD_MESSAGE }]}
                    >
                        <Select
                            mode="multiple"
                            maxTagCount="responsive"
                            placeholder="Укажите форматы"
                            optionFilterProp="children"
                            filterOption={(input: string, option: DefaultOptionType | undefined) =>
                                inputContainOption(input, option)
                            }
                            onChange={(value: string[]) => {
                                const isAllSelected = value.includes('all');
                                const formats = isAllSelected ? formatsIds : value;

                                setValuesForFilteringStores((prevState) => ({
                                    ...prevState,
                                    formats,
                                }));
                                form.setFieldsValue({ formats });
                            }}
                            allowClear
                        >
                            <Option key="all" value="all">
                                Выбрать все
                            </Option>
                            {availableFormats.map((param) => (
                                <Option key={param.id} value={param.id}>
                                    {param.id ? param.value : 'Формат не настроен'}
                                </Option>
                            ))}
                        </Select>
                    </Form.Item>
                    <Form.Item
                        className="OutsourcingApplicationsFilterModal__item"
                        name="cities"
                        label={
                            <p className="OutsourcingApplicationsFilterModal__subtitle">Города</p>
                        }
                        rules={[{ required: true, message: REQUIRED_FIELD_MESSAGE }]}
                    >
                        <Select
                            mode="multiple"
                            maxTagCount="responsive"
                            placeholder="Укажите города"
                            optionFilterProp="children"
                            filterOption={(input: string, option: DefaultOptionType | undefined) =>
                                inputContainOption(input, option)
                            }
                            onChange={(value: string[]) => {
                                const isAllSelected = value.includes('all');
                                const cities = isAllSelected ? citiesIds : value;

                                setValuesForFilteringStores((prevState) => ({
                                    ...prevState,
                                    cities,
                                }));
                                form.setFieldsValue({ cities });
                            }}
                            allowClear
                        >
                            <Option key="all" value="all">
                                Выбрать все
                            </Option>
                            {availableCities.map((param) => (
                                <Option key={param.id} value={param.id}>
                                    {param.id ? param.value : 'Город не определен'}
                                </Option>
                            ))}
                        </Select>
                    </Form.Item>
                    <Form.Item
                        className="OutsourcingApplicationsFilterModal__item"
                        name="stores"
                        label={
                            <p className="OutsourcingApplicationsFilterModal__subtitle">Магазины</p>
                        }
                        rules={[{ required: true, message: REQUIRED_FIELD_MESSAGE }]}
                    >
                        <Select
                            mode="multiple"
                            maxTagCount="responsive"
                            placeholder="Укажите магазины"
                            optionFilterProp="children"
                            allowClear
                            filterOption={(input: string, option: DefaultOptionType | undefined) =>
                                inputContainOption(input, option)
                            }
                            onChange={(value: string[]) => {
                                const isAllSelected = value.includes('all');
                                const stores = isAllSelected ? filteredStoresIds : value;

                                setFilteredData((prevState) => ({ ...prevState, stores }));
                                form.setFieldsValue({ stores });
                            }}
                        >
                            <Option key="all" value="all">
                                Выбрать все
                            </Option>
                            {currFilteredStores.map((param) => (
                                <Option key={param.id} value={param.id}>
                                    {param.value}
                                </Option>
                            ))}
                        </Select>
                    </Form.Item>
                    <Form.Item
                        className="OutsourcingApplicationsFilterModal__item"
                        name="direction"
                        label={
                            <p className="OutsourcingApplicationsFilterModal__subtitle">
                                Направление
                            </p>
                        }
                    >
                        <Select
                            mode="multiple"
                            maxTagCount="responsive"
                            placeholder="Укажите направление"
                            optionFilterProp="children"
                            allowClear
                            filterOption={(input: string, option: DefaultOptionType | undefined) =>
                                inputContainOption(input, option)
                            }
                            onChange={(value: string[]) => {
                                if (value.includes('all')) {
                                    // const fr = listEmployees.map(
                                    //     (employee) => employee.employeeGuid,
                                    // );
                                    // setEmployeesValues(fr);
                                    // form.setFieldsValue({
                                    //     employees: fr,
                                    // });
                                } else {
                                    // setEmployeesValues(value);
                                }
                            }}
                        >
                            <Option key="all" value="all">
                                Выбрать всех
                            </Option>
                            {/* {listEmployees.map((param) => ( */}
                            {/*     <Option key={param.employeeGuid} value={param.employeeGuid}> */}
                            {/*         {param.employee} */}
                            {/*     </Option> */}
                            {/* ))} */}
                        </Select>
                    </Form.Item>
                    <Form.Item
                        className="OutsourcingApplicationsFilterModal__item"
                        name="typeWork"
                        label={
                            <p className="OutsourcingApplicationsFilterModal__subtitle">
                                Виды работ
                            </p>
                        }
                    >
                        <Select
                            mode="multiple"
                            maxTagCount="responsive"
                            placeholder="Укажите виды работ"
                            optionFilterProp="children"
                            allowClear
                            filterOption={(input: string, option: DefaultOptionType | undefined) =>
                                inputContainOption(input, option)
                            }
                            onChange={(value: string[]) => {
                                const isAllSelected = value.includes('all');
                                const typeWorkIds = (listOfTypesWork || []).map(
                                    (typeWork) => typeWork.guid,
                                );
                                const typeWork = isAllSelected ? typeWorkIds : value;

                                setFilteredData((prevState) => ({ ...prevState, typeWork }));
                                form.setFieldsValue({ typeWork });
                            }}
                        >
                            <Option key="all" value="all">
                                Выбрать всех
                            </Option>
                            {(listOfTypesWork || []).map((param) => (
                                <Option key={param.guid} value={param.guid}>
                                    {param.name}
                                </Option>
                            ))}
                        </Select>
                    </Form.Item>
                    <Form.Item
                        className="OutsourcingApplicationsFilterModal__item"
                        name="employeeGuid"
                        label={
                            <p className="OutsourcingApplicationsFilterModal__subtitle">
                                Сотрудники
                            </p>
                        }
                    >
                        <Select
                            mode="multiple"
                            maxTagCount="responsive"
                            placeholder="Укажите сотрудников"
                            optionFilterProp="children"
                            allowClear
                            filterOption={(input: string, option: DefaultOptionType | undefined) =>
                                inputContainOption(input, option)
                            }
                            onChange={(value: string[]) => {
                                const isAllSelected = value.includes('all');
                                const employeeIds = (listOfEmployees?.data?.tableContent || []).map(
                                    (employee) => employee.employeeGuid,
                                );
                                const employeeGuid = isAllSelected ? employeeIds : value;

                                setFilteredData((prevState) => ({ ...prevState, employeeGuid }));
                                form.setFieldsValue({ employeeGuid });
                            }}
                        >
                            <Option key="all" value="all">
                                Выбрать всех
                            </Option>
                            {(listOfEmployees?.data?.tableContent || []).map((param) => (
                                <Option key={param.employeeGuid} value={param.employeeGuid}>
                                    {param.employee}
                                </Option>
                            ))}
                        </Select>
                    </Form.Item>
                </Spin>
            </Form>
        </Modal>
    );
};

export default OutsourcingApplicationsFilterModal;
