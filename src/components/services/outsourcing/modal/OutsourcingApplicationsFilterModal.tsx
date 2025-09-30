import { FC, useEffect, useMemo, useState } from 'react';
import { useSelector } from 'react-redux';

import { DatePicker, Form, Modal, Select } from 'antd';
import locale from 'antd/es/date-picker/locale/ru_RU';
import { Spin } from 'antd/lib';
import { DefaultOptionType } from 'antd/lib/select';
import { outsourcingApi } from 'api/outsourcing/api';
import dayjs from 'dayjs';
import { ReactComponent as ModalCloseIcon } from 'icons/cancel.svg';
import { inputContainOption } from 'modules/antd/utils';
import { openNotification } from 'modules/common';
import { commonActions } from 'redux/actions';
import { IRootState } from 'redux/reducers/state';
import { useAppDispatch } from 'redux/store';
import { DateFormat, DatePickerType, IPeriodString } from 'types';
import { checkSelectedStores } from 'utils/checkSelectedStores';

import { BaseButton } from '../../../ui/BaseButton/BaseButton';
import { TitleModal } from '../../../ui/titleModal/titleModal';
import { buildCommonFormValues } from '../utils';

import './style.css';

const { Option } = Select;

interface IValuesForFilteringStores {
    formats: string[];
    cities: string[];
}

interface IOutsourcingApplicationsFilterModalContainerProps {
    isOpen: boolean;
    onCloseFiltersModal: () => void;
    applyParameters: (period: IPeriodString) => void;
}

const OutsourcingApplicationsFilterModal: FC<IOutsourcingApplicationsFilterModalContainerProps> = (
    props,
) => {
    const dispatch = useAppDispatch();
    const [form] = Form.useForm();
    const periods = useSelector((state: IRootState) => state.outsourcing.period);
    const {
        availableCities,
        availableFormats,
        availableStores,
        checkStores,
        filterStores,
        loadingAvailableStores,
    } = useSelector((state: IRootState) => state.common);

    const [valuesForFilteringStores, setValuesForFilteringStores] =
        useState<IValuesForFilteringStores>({
            formats: [],
            cities: [],
        });
    const [date, setDate] = useState({
        start: periods.startDate,
        end: periods.endDate,
    });
    const [selectedStores, setSelectedStores] = useState<string[]>([]);
    const [filteredStoresIds, setFilteredStoresIds] = useState<string[]>([]);

    const { data: listOfTypesWork, isLoading: isLoadingTypesWork } =
        outsourcingApi.endpoints.getWorkTypes.useQuery(undefined, {
            skip: !props.isOpen,
            refetchOnMountOrArgChange: false,
        });

    const { formatsIds, citiesIds, formValues } = useMemo(
        () => buildCommonFormValues(availableFormats, availableCities, availableStores),
        [availableFormats, availableCities, availableStores],
    );

    // TODO добавить запрос на получение заявок
    // const [createApplication] = outsourcingApi.endpoints.getOutsourcingApplications2.useMutation({
    //     fixedCacheKey: 'outsourcing-applications',
    // });

    useEffect(() => {
        dispatch(
            commonActions.getFilterStores({
                formats: valuesForFilteringStores.formats,
                cities: valuesForFilteringStores.cities,
            }),
        );
    }, [dispatch, valuesForFilteringStores.cities, valuesForFilteringStores.formats]);

    useEffect(() => {
        form.setFieldsValue(formValues);
    }, [form, formValues]);

    useEffect(() => {
        const stores = filterStores.map((param) => param.id);
        form.setFieldsValue({ stores });
        setSelectedStores(stores);
        setFilteredStoresIds(stores);
    }, [filterStores, form]);

    useEffect(() => {
        if (checkStores?.length > 0) {
            const stores = checkStores.map((param) => param.id);
            form.setFieldsValue({ stores });
            setSelectedStores(stores);
        }
    }, [checkStores, form]);

    useEffect(() => {
        form.setFieldsValue({
            period: [
                dayjs(periods.startDate, DateFormat.toStringDD),
                dayjs(periods.endDate, DateFormat.toStringDD),
            ],
        });
        setDate({ start: periods.startDate, end: periods.endDate });
    }, [form, periods]);

    const handleDateRangeChange = (newDate: DatePickerType, dateString: string[]) => {
        const startDate = !newDate ? periods.startDate : dateString[0];
        const endDate = !newDate ? periods.endDate : dateString[1];

        setDate({ start: startDate, end: endDate });
    };

    const handleApplyFilters = async () => {
        const stores = checkSelectedStores(filterStores, selectedStores);

        if (stores.length === 0) {
            openNotification('error', 'Ошибка', 'Не выбраны магазины!');
            return;
        }

        try {
            // await createApplication();
            dispatch(commonActions.loadCheckStores(stores));

            props.onCloseFiltersModal();
            props.applyParameters({
                startDate: date.start,
                endDate: date.end,
            });
        } catch (e) {
            /* empty */
        }
    };

    const handleCloseModal = () => {
        props.onCloseFiltersModal();

        // TODO удалить после, при закрытии модального окна фильтры не сбрасываются
        // form.setFieldsValue({
        //     ...formValues,
        //     period: [
        //         dayjs(periods.startDate, DateFormat.toStringDD),
        //         dayjs(periods.endDate, DateFormat.toStringDD),
        //     ],
        // });
        // setSelectedStores(storesIds);
        // dispatch(commonActions.loadFilterStores(availableStores));
    };

    return (
        <Modal
            className="modal OutsourcingApplicationsFilterModal"
            forceRender
            title={<TitleModal text="Фильтры" />}
            open={props.isOpen}
            onCancel={handleCloseModal}
            closeIcon={<ModalCloseIcon />}
            footer={
                <div className="ModalParamsShopsComponent__footer">
                    <BaseButton text="Применить" onClick={handleApplyFilters} type="button" />
                </div>
            }
        >
            <Form form={form} labelCol={{ span: 6 }} size="small" requiredMark>
                <Spin size="small" spinning={isLoadingTypesWork || loadingAvailableStores}>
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
                        className="ModalParamsShopsComponent__item"
                        name="formats"
                        label={
                            <p className="OutsourcingApplicationsFilterModal__subtitle">Форматы</p>
                        }
                        rules={[{ required: true, message: '' }]}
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
                        className="ModalParamsShopsComponent__item"
                        name="cities"
                        label={
                            <p className="OutsourcingApplicationsFilterModal__subtitle">Города</p>
                        }
                        rules={[{ required: true, message: '' }]}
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
                        className="ModalParamsShopsComponent__item"
                        name="stores"
                        label={
                            <p className="OutsourcingApplicationsFilterModal__subtitle">Магазины</p>
                        }
                        rules={[{ required: true, message: '' }]}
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

                                setSelectedStores(stores);
                                form.setFieldsValue({ stores });
                            }}
                        >
                            <Option key="all" value="all">
                                Выбрать все
                            </Option>
                            {filterStores.map((param) => (
                                <Option key={param.id} value={param.id}>
                                    {param.value}
                                </Option>
                            ))}
                        </Select>
                    </Form.Item>
                    <Form.Item
                        className="ModalParamsShopsComponent__item"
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
                        className="ModalParamsShopsComponent__item"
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
                            {(listOfTypesWork || []).map((param) => (
                                <Option key={param.guid} value={param.guid}>
                                    {param.name}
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
