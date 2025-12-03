import React, { memo, useCallback, useState } from 'react';

import { Button, Flex, Modal, Tooltip } from 'antd';
import { ReactComponent as BasketIcon } from 'icons/button-cancel-black.svg';
import { ReactComponent as ModalCloseIcon } from 'icons/cancel.svg';
import { useMerchandisingScheduleDetailPageActions } from 'redux/slices/merchandising/merchandisingScheduleDetailPageSlice';
import { IWorkingHour } from 'types/merchandisingScheduleDetail';
import { classNames } from 'utils/classNames/classNames';

import cls from './ScheduleMerchandiserCell.module.scss';

interface ScheduleMerchandiserCellProps {
    workingHour: IWorkingHour;
}

export const ScheduleMerchandiserCell = memo(({ workingHour }: ScheduleMerchandiserCellProps) => {
    const { removeWorkingHour } = useMerchandisingScheduleDetailPageActions();
    const deleteWorkingHour = () => {
        removeWorkingHour(workingHour.guid);
    };

    const [visible, setVisible] = useState(false);

    const onClick = useCallback(() => {
        setVisible(true);
    }, []);

    const close = useCallback(() => {
        setVisible(false);
    }, []);

    return (
        <div className={classNames(cls.ScheduleMerchandiserCell)}>
            <Tooltip placement="topLeft" title={workingHour.merchandiserName}>
                <span className={cls.merchandiserNameStr}>{workingHour.merchandiserName}</span>
            </Tooltip>

            {/* eslint-disable-next-line jsx-a11y/click-events-have-key-events,jsx-a11y/no-static-element-interactions */}
            <div className={cls.deleteIconWrapper}>
                <Tooltip placement="topLeft" title="Удалить сотрудника из графика">
                    <BasketIcon className={cls.deleteIcon} onClick={onClick} />
                </Tooltip>
            </div>

            <Modal
                className={classNames('modal', {}, [])}
                width="700px"
                centered
                keyboard={false}
                maskClosable={false}
                onCancel={close}
                open={visible}
                footer={null}
                closeIcon={<ModalCloseIcon />}
            >
                <Flex vertical gap={20}>
                    <h2 style={{ marginTop: 0 }}>
                        Удалить сотрудника{' '}
                        <span className={cls.merchName}>{workingHour.merchandiserName}</span> из
                        графика?
                    </h2>
                    <Flex justify="space-between">
                        <Button onClick={close}>Отмена</Button>
                        <Button
                            style={{ backgroundColor: 'var(--COLOR_GREEN_BUTTON)', color: '#fff' }}
                            onClick={deleteWorkingHour}
                        >
                            Удалить
                        </Button>
                    </Flex>
                </Flex>
            </Modal>
        </div>
    );
});
