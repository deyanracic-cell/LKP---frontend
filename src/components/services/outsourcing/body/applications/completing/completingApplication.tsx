import { FC } from 'react';

import { Modal } from 'antd';

import { BaseButton } from '../../../../../ui/BaseButton/BaseButton';
import { ButtonDashed } from '../../../../../ui/buttonDashed/buttonDashed';

import './styles.css';

interface ICompletingApplicationComponentProps {
    isOpen: boolean;
    onCloseFiltersModal: () => void;
}

export const CompletingApplicationComponent: FC<ICompletingApplicationComponentProps> = ({
    isOpen,
    onCloseFiltersModal,
}) => {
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
                    onClick={onCloseFiltersModal}
                    key="cancel"
                    className="invoice"
                />
                <BaseButton
                    text="Да"
                    onClick={() => {}}
                    type="button"
                    className="CompletingApplicationComponent__button"
                    key="save"
                />
            </div>
        </Modal>
    );
};
