import React, { useCallback } from 'react';

import { Flex } from 'antd';
import { ReactComponent as RefreshIcon } from 'icons/btn-refresh.svg';

import { ButtonIcon } from '../../../../../ui/buttonIcon/buttonIcon';

interface MerchandisingScheduleToolbarProps {
    className?: string;
    getSchedule: () => void;
}

const MerchandisingScheduleToolbar = ({
    className,
    getSchedule,
}: MerchandisingScheduleToolbarProps) => {
    const refresh = useCallback(() => {
        getSchedule();
    }, [getSchedule]);

    return (
        <Flex gap={10} className={className}>
            <ButtonIcon
                key="refresh"
                title="Обновить"
                className="button-refresh"
                icon={<RefreshIcon />}
                onClick={refresh}
            />
        </Flex>
    );
};

export default MerchandisingScheduleToolbar;
