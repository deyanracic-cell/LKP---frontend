import React from 'react';

import { IScheduleDeliveryComm } from 'api/scheduleDelivery/types';

interface MerchandisingScheduleDeliveryListProps {
    className?: string;
    scheduleDelivery: IScheduleDeliveryComm[];
}

export const MerchandisingScheduleDeliveryList = ({
    className,
    scheduleDelivery,
}: MerchandisingScheduleDeliveryListProps) => {
    const [schedule] = scheduleDelivery;

    return (
        <div className={className}>
            {schedule.scheduleData.map((el) => {
                return (
                    <div>
                        <div>
                            {el.waresGroups.map((waresGroup) => {
                                return <div>{waresGroup.value}</div>;
                            })}
                        </div>
                    </div>
                );
            })}
        </div>
    );
};
