import React, { ComponentProps, memo, useCallback, useMemo } from 'react';

import { Modal, Tooltip } from 'antd';
import { useMerchandisingScheduleDetailPageActions } from 'redux/slices/merchandising/merchandisingScheduleDetailPageSlice';
import { IAvailableStores } from 'types';
import { IWorkingHour } from 'types/merchandisingScheduleDetail';

import { ScheduleStoreCellModal } from '../ScheduleStoreCellModal/ScheduleStoreCellModal';

type AntdModalProps = ComponentProps<typeof Modal>;

type ScheduleStoreCellProps = AntdModalProps & {
    className?: string;
    workingHour: IWorkingHour;
};

export const ScheduleStoreCell = memo((props: ScheduleStoreCellProps) => {
    const { className, workingHour } = props;

    const [isModalVisible, setIsModalVisible] = React.useState(false);

    const closeModal = useCallback(() => {
        setIsModalVisible(false);
    }, []);

    const openModal = useCallback(() => {
        setIsModalVisible(true);
    }, []);

    const { setStoreForWorkingHour } = useMerchandisingScheduleDetailPageActions();

    const handleStorageChange = useCallback(
        (value: IAvailableStores) => {
            setStoreForWorkingHour({
                workingHourGUID: workingHour.guid,
                store: value.id,
                storeName: value.value,
            });
            closeModal();
        },
        [closeModal, setStoreForWorkingHour, workingHour.guid],
    );

    const text = useMemo(() => {
        return `${workingHour.storeName} ${workingHour?.storeAddress || ''}`;
    }, [workingHour?.storeAddress, workingHour.storeName]);

    return (
        <>
            <Tooltip title={text}>
                {/* eslint-disable-next-line jsx-a11y/click-events-have-key-events,jsx-a11y/no-static-element-interactions */}
                <div onClick={openModal}>
                    <div
                        style={{
                            whiteSpace: 'nowrap',
                            maxWidth: '100px',
                            overflow: 'hidden',
                            textOverflow: 'ellipsis',
                        }}
                    >
                        {text}
                    </div>
                    <div className={className} />
                </div>
            </Tooltip>
            <ScheduleStoreCellModal
                footer={null}
                open={isModalVisible}
                onCancel={closeModal}
                store={workingHour.store}
                onStoreChange={handleStorageChange}
                merchGuid={workingHour.merchandiser}
                workingHourGuid={workingHour.guid}
                centered
            />
        </>
    );
});
