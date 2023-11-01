import { IWaresGroupsComm } from "./types";
import { DataNode } from "antd/lib/tree";

export const getTreeData = (data: IWaresGroupsComm[]) => {
  let result = data.reduce(
    (
      acc: {
        map: {};
        table: DataNode[];
      },
      wg
    ) => {
      //@ts-ignore
      if (acc.map[wg.groupTypeId]) {
        const col = acc.table.find((c) => c.key === wg.groupTypeId);
        col?.children?.push({ title: wg.groupName, key: wg.groupId });
        return acc;
      }
      //@ts-ignore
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
    }
  ).table;

  return result;
};
