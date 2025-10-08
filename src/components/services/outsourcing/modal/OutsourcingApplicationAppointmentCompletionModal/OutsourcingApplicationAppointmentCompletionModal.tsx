import { FC } from 'react';
import { useSelector } from 'react-redux';

import { Modal } from 'antd';
import { outsourcingApi } from 'api/outsourcing/api';
import dayjs from 'dayjs';
import { openNotification } from 'modules/common';
import { outsourcingActions } from 'redux/actions';
import { IRootState } from 'redux/reducers/state';
import { useAppDispatch } from 'redux/store';

import { BaseButton } from '../../../../ui/BaseButton/BaseButton';
import { ButtonDashed } from '../../../../ui/buttonDashed/buttonDashed';

import './styles.css';

interface IOutsourcingApplicationAppointmentCompletionModalProps {
    isOpen: boolean;
    onCancel?: () => void;
    onSuccess?: () => void;
}

const OutsourcingApplicationAppointmentCompletionModal: FC<
    IOutsourcingApplicationAppointmentCompletionModalProps
> = ({ isOpen, onCancel, onSuccess }) => {
    const dispatch = useAppDispatch();
    const { filtersForApplications } = useSelector((state: IRootState) => state.outsourcing);
    const user = useSelector((state: IRootState) => state.user);

    const [sendCompletedWorkFetch] = outsourcingApi.endpoints.sendCompletedWork.useMutation();

    const handleCloseModal = () => {
        dispatch(outsourcingActions.setViewAppointmentCompletion(false));
    };

    const handleCancelModal = () => {
        handleCloseModal();
        onCancel?.();
    };

    const handleApplyParameters = async () => {
        const { startDate, endDate } = filtersForApplications.period;

        if (filtersForApplications.stores.length === 0) {
            openNotification('error', 'Ошибка', 'Не выбраны магазины!');
            return;
        }

        const requestData = {
            supplierCode: user.currentSupplier.id,
            email: user.email,
            stores: filtersForApplications.stores.join(','),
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
            handleCloseModal();
            onSuccess?.();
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
            <p className="CompletingApplicationComponent__subtitle">
                Хотите завершить назначение по работе с заявками?
            </p>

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
