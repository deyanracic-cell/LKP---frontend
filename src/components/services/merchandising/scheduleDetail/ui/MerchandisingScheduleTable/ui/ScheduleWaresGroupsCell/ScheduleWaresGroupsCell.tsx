import { memo, useCallback, useMemo, useState } from 'react';
import { useSelector } from 'react-redux';

import { Tooltip } from 'antd';
import { wareGroupsSelectorByWh } from 'selectors/merchandising/merchandisingScheduleDetailPageSelectors';

import { WaresGroupsCellModal } from '../WaresGroupsCellModal/WaresGroupsCellModal';

import cls from './ScheduleWaresGroupsCell.module.scss';

export const ScheduleWaresGroupsCell = memo(({ workingHourGUID }: { workingHourGUID: string }) => {
    const [isModalVisible, setIsModalVisible] = useState(false);

    const selectGroups = useMemo(() => wareGroupsSelectorByWh(workingHourGUID), [workingHourGUID]);
    const groups = useSelector(selectGroups);

    const openModal = useCallback(() => setIsModalVisible(true), []);
    const closeModal = useCallback(() => setIsModalVisible(false), []);

    const groupsIds = useMemo(() => groups.map((g) => g.id), [groups]);

    const groupsLabel = useMemo(
        () => (groups.length ? groups.map((g) => g.value).join('; ') : '—'),
        [groups],
    );
    return (
        <div>
            {/* eslint-disable-next-line jsx-a11y/click-events-have-key-events,jsx-a11y/no-static-element-interactions */}
            <div className={cls.waresGroups} onClick={openModal}>
                <Tooltip title={groupsLabel}>
                    <div className={cls.waresGroupsStr}>{groupsLabel}</div>
                </Tooltip>
            </div>

            <WaresGroupsCellModal
                open={isModalVisible}
                closeModal={closeModal}
                groups={groupsIds}
                workingHourGUID={workingHourGUID}
            />
        </div>
    );
});
