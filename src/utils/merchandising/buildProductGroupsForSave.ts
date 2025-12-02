import { EntityState } from '@reduxjs/toolkit';

import { IProductGroup } from '../../types/merchandisingScheduleDetail';

// принимать любой тип с полями productGroup и name
type MinimalGroup = { productGroup: number; name: string };

export function buildProductGroupsForSave<T extends MinimalGroup>(
    waresGroupsByWorkingHour: Record<string, EntityState<T>>,
): IProductGroup[] {
    const groupedByProductGroup: Record<string, IProductGroup> = {};

    Object.entries(waresGroupsByWorkingHour).forEach(([workingHourGuid, entityState]) => {
        if (!entityState) return;

        const ids = entityState.ids as (string | number)[];
        ids.forEach((rawId) => {
            const id = String(rawId);
            const group = entityState.entities[id];
            if (!group) return;

            const bucket =
                groupedByProductGroup[group.productGroup] ??
                (groupedByProductGroup[group.productGroup] = {
                    productGroup: Number(group.productGroup),
                    name: group.name,
                    guids: [],
                });

            bucket.guids.push(workingHourGuid);
        });
    });

    return Object.values(groupedByProductGroup);
}
