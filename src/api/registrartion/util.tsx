/* eslint-disable */

import { Button, Tooltip } from 'antd';
import { DataNode } from 'antd/lib/tree';

import { InfoCircleOutlined } from '@ant-design/icons';
import { IWaresGroupsComm } from 'api/common/types';

export const getTreeData = (data: IWaresGroupsComm[]) => {
    let result = data.reduce(
        (
            acc: {
                map: {};
                table: DataNode[];
            },
            wg,
        ) => {
            // @ts-ignore
            if (acc.map[wg.groupTypeId]) {
                const col = acc.table.find((c) => c.key === wg.groupTypeId);
                col?.children?.push({ title: wg.groupName, key: wg.groupId });
                return acc;
            }
            // @ts-ignore
            acc.map[wg.groupTypeId] = true;
            acc.table.push({
                title: wg.groupTypeName,
                key: wg.groupTypeId,
                children: [{ title: wg.groupName, key: wg.groupId }],
            });
            return acc;
        },
        {
            map: {}, // здесь будут отмечаться обработанные
            table: [], // здесь конечный массив
        },
    ).table;

    return result;
};

export const getServiceData = (data: { code: string; title: string; description: string }[]) => {
    return data.map((i) => ({
        value: i.code,
        label: (
            <>
                {i.title}
                <Tooltip title={i.description} key="ok">
                    <Button
                        type="link"
                        className="button-ok"
                        icon={<InfoCircleOutlined rev={undefined} />}
                    />
                </Tooltip>
            </>
        ),
    }));
};
