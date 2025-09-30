/* eslint-disable */
import { FC, useEffect, useMemo, useState } from 'react';

import { Button, Table } from 'antd';
import { IOutsourcingApplicationsTableRow } from 'api/outsourcing/types';

import './styles.css';

interface IOutsourcingApplicationsComponentProps {
    tableContent: IOutsourcingApplicationsTableRow[];
    columnsAdd: any;
    clickApplicationAddRow: (record: IOutsourcingApplicationsTableRow) => void;
    getAddressShop: (shop: string) => string;
}

export const OutsourcingApplicationsComponent: FC<IOutsourcingApplicationsComponentProps> = (
    props,
) => {
    const [columns, setColumns] = useState<any[]>();
    const [key, setKey] = useState(0);
    const getColumns = useMemo(() => {
        return [
            {
                title: <p className="OutsourcingApplicationsComponent__headerTitle">Магазины</p>,
                dataIndex: 'shop',
                className: 'OutsourcingApplicationsComponent__shop',
                align: 'left',
                ellipsis: true,
                fixed: 'left',
                width: 110,
                sorter: (
                    a: IOutsourcingApplicationsTableRow,
                    b: IOutsourcingApplicationsTableRow,
                ) => a.shop.localeCompare(b.shop),
                render: (shop: string, record: IOutsourcingApplicationsTableRow) => {
                    const addressName = props.getAddressShop(shop);
                    return (
                        <div className="shop-table__position" title={addressName || ''}>
                            <p className="shop-table__text">{shop}</p>
                        </div>
                    );
                },
            },
            {
                title: <p className="OutsourcingApplicationsComponent__headerTitle">Направление</p>,
                dataIndex: 'direction',
                className: 'OutsourcingApplicationsComponent__direction',
                align: 'left',
                ellipsis: true,
                width: 130,
                fixed: 'left',
                sorter: (
                    a: IOutsourcingApplicationsTableRow,
                    b: IOutsourcingApplicationsTableRow,
                ) => a.direction.localeCompare(b.direction),
            },
            {
                title: <p className="OutsourcingApplicationsComponent__headerTitle">Вид работы</p>,
                dataIndex: 'typeWork',
                align: 'left',
                ellipsis: true,
                className: 'OutsourcingApplicationsComponent__typeWork',
                width: 120,
                fixed: 'left',
                sorter: (
                    a: IOutsourcingApplicationsTableRow,
                    b: IOutsourcingApplicationsTableRow,
                ) => a.typeWork.localeCompare(b.typeWork),
                render: (typeWork: string, record: IOutsourcingApplicationsTableRow) => {
                    return (
                        <Button
                            type="link"
                            size="small"
                            className="OutsourcingApplicationsComponent__typeWorkBtn"
                            onClick={(event) => {
                                event.stopPropagation();
                                props.clickApplicationAddRow(record);
                            }}
                        >
                            {typeWork}
                        </Button>
                    );
                },
            },
            {
                title: (
                    <p className="OutsourcingApplicationsComponent__headerTitle">
                        Пол <br />
                        (м/ж)
                    </p>
                ),
                width: 63,
                dataIndex: 'gender',
                className: 'OutsourcingApplicationsComponent__gender',
                align: 'left',
                ellipsis: true,
                fixed: 'left',
            },
            ...props.columnsAdd,
        ];
    }, [[props.columnsAdd]]);

    useEffect(() => {
        setColumns(getColumns);
        setKey((prev) => prev + 1);
    }, [props.tableContent, props.columnsAdd]);

    return (
        <Table
            id="outsourcing-table"
            rowKey={key}
            className="OutsourcingApplicationsComponent"
            columns={columns}
            dataSource={props.tableContent}
            pagination={false}
            size="small"
            scroll={{ x: 'max-content' }}
            rowClassName="OutsourcingApplicationsComponent__tableRow"
            sticky
        />
    );
};
