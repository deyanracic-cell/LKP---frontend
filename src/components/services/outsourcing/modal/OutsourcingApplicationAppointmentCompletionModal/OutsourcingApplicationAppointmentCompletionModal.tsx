import { FC, useEffect, useState } from 'react';
import { useSelector } from 'react-redux';

import { Form, Modal, Select } from 'antd';
import { DefaultOptionType } from 'antd/lib/select';
import { outsourcingApi } from 'api/outsourcing/api';
import { REQUIRED_FIELD_MESSAGE } from 'const/constants';
import dayjs from 'dayjs';
import { inputContainOption } from 'modules/antd/utils';
import { openNotification } from 'modules/common';
import { outsourcingActions } from 'redux/actions';
import { IRootState } from 'redux/reducers/state';
import { useAppDispatch } from 'redux/store';
import { IAvailableStores } from 'types';

import { BaseButton } from '../../../../ui/BaseButton/BaseButton';
import { ButtonDashed } from '../../../../ui/buttonDashed/buttonDashed';

import './styles.css';

const { Option } = Select;

interface IOutsourcingApplicationAppointmentCompletionModalProps {
    isOpen: boolean;
    onCancel?: () => void;
}

const OutsourcingApplicationAppointmentCompletionModal: FC<
    IOutsourcingApplicationAppointmentCompletionModalProps
> = ({ isOpen, onCancel }) => {
    const dispatch = useAppDispatch();
    const [form] = Form.useForm();
    const { filtersForApplications, applicationsData } = useSelector(
        (state: IRootState) => state.outsourcing,
    );
    const user = useSelector((state: IRootState) => state.user);
    const { filterStores } = useSelector((state: IRootState) => state.common);
    const [currFilteredStores, setCurrFilteredStores] = useState<IAvailableStores[]>([]);
    const [filteredStoresIds, setFilteredStoresIds] = useState<string[]>([]);
    const [stores, setStores] = useState<string[]>([]);

    useEffect(() => {
        const storesToUse =
            applicationsData?.shop?.ids && applicationsData.shop.ids.length > 0
                ? filterStores.filter((store) => applicationsData.shop.ids.includes(store.id))
                : filterStores;

        const storesIds = storesToUse.map((store) => store.id);

        setCurrFilteredStores(storesToUse);
        setFilteredStoresIds(storesIds);
    }, [applicationsData?.shop.ids, filterStores]);

    const [sendCompletedWorkFetch] = outsourcingApi.endpoints.sendCompletedWork.useMutation();

    const handleCancelModal = () => {
        dispatch(outsourcingActions.setViewAppointmentCompletion(false));
        onCancel?.();
    };

    const handleApplyParameters = async () => {
        const { startDate, endDate } = filtersForApplications.period;

        if (stores.length === 0) {
            openNotification('error', 'Ошибка', 'Не выбраны магазины!');
            return;
        }

        const requestData = {
            supplierCode: user.currentSupplier.id,
            email: user.email,
            stores: stores.join(','),
            dateFrom: dayjs(startDate.split('.').reverse().join('-')).format(),
            dateTo: dayjs(endDate.split('.').reverse().join('-')).format(),
        };
        try {
            await sendCompletedWorkFetch(requestData).unwrap();
            openNotification(
                'success',
                'Готово',
                `Работа с заявкой за период c ${startDate} по ${endDate} по указанным магазинам завершена`,
            );
            handleCancelModal();
        } catch {
            openNotification('error', 'Ошибка', 'Ошибка при отправке заявки!');
        }
    };

    return (
        <Modal
            className="modal"
            title={
                <div className="CompletingApplicationComponent__title">
                    Оповещение о завершении назначения
                </div>
            }
            open={isOpen}
            footer={null}
            closable={false}
            maskClosable={false}
            centered
        >
            <div className="CompletingApplicationComponent__subtitle">
                <p>Хотите завершить назначение по работе с заявками?</p>
                <p>Необходимо выбрать магазины из списка</p>
            </div>
            <Form form={form}>
                <Form.Item
                    name="stores"
                    className="CompletingApplicationComponent__select"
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
                            const currStores = isAllSelected ? filteredStoresIds : value;

                            setStores(currStores);
                            form.setFieldsValue({ stores: currStores });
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
            </Form>

            <div className="CompletingApplicationComponent__button_wrapper">
                <ButtonDashed
                    text="Нет"
                    onClick={handleCancelModal}
                    key="cancel"
                    className="invoice"
                />
                <BaseButton
                    text="Да"
                    onClick={handleApplyParameters}
                    type="button"
                    className="CompletingApplicationComponent__button"
                    key="save"
                />
            </div>
        </Modal>
    );
};

export default OutsourcingApplicationAppointmentCompletionModal;
