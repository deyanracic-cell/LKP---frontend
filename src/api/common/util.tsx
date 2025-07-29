/* eslint-disable */

import { IValueLabel } from 'types';
import { IWaresGroupsComm } from './types';

export const getWaresGroupData = (result: IWaresGroupsComm[]) => {
    return {
        waresType: getWaresGroupUniqueData(result, 'waresType', 'waresType'),
        data: result,
    };
};

export const getWaresGroupUniqueData = (
    data: IWaresGroupsComm[] | undefined,
    valueIndex: keyof IWaresGroupsComm,
    labelIndex: keyof IWaresGroupsComm,
) => {
    let dataReduce = data?.reduce(
        (
            acc: {
                map: {};
                uniqueData: IValueLabel[];
            },
            wg,
        ) => {
            // @ts-ignore
            if (!acc.map[wg[valueIndex]]) {
                // @ts-ignore
                acc.map[wg[valueIndex]] = true;
                acc.uniqueData.push({
                    label: wg[labelIndex],
                    value: wg[valueIndex],
                });
            }
            return acc;
        },
        {
            map: {}, // здесь будут отмечаться обработанные
            uniqueData: [], // здесь конечный массив
        },
    );
    return dataReduce?.uniqueData ? dataReduce?.uniqueData : [];
};
