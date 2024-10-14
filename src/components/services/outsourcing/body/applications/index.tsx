import './styles.css'
import { Button, Spin, Table } from 'antd'
import { IOutsourcingApplicationsComponentProps } from 'types'
import { filterList, filterSearch } from 'modules/utils'
import { IOutsourcingApplicationsTableRow } from 'api/outsourcing/types'
import { useEffect, useState } from 'react'

export const OutsourcingApplicationsComponent: React.FC<
    IOutsourcingApplicationsComponentProps
> = (props) => {
    const [dataSource, setDataSource] = useState<any[]>([])

    function getColumns() {
        const commonColumns = [
            //т.к. у ячеек с датой строго задана ширина, то для фиксированных столбцов тоже нужно задать, иначе при изменении столбцов, будет каша
            {
                title: 'Магазины',
                dataIndex: 'shop',
                align: 'left',
                ellipsis: true,
                className: 'min-width',
                fixed: 'left',
                width: 150,
                sorter: (
                    a: IOutsourcingApplicationsTableRow,
                    b: IOutsourcingApplicationsTableRow
                ) => a.shop.localeCompare(b.shop),
                filters: filterList(props.filterListShop),
                filterSearch: (input: any, record: any) =>
                    filterSearch(input, record),
                onFilter: (
                    value: string,
                    record: IOutsourcingApplicationsTableRow
                ) => record.shop === value,
                render: (
                    shop: string,
                    record: IOutsourcingApplicationsTableRow
                ) => {
                    const addressName = props.getAddressShop(shop)
                    return (
                        <div
                            className="shop-table__position"
                            title={addressName || ''}
                        >
                            <p className="shop-table__text">{shop}</p>
                        </div>
                    )
                },
            },
            {
                title: 'Направление',
                dataIndex: 'direction',
                align: 'left',
                ellipsis: true,
                className: 'min-width',
                width: 200,
                fixed: 'left',
                sorter: (
                    a: IOutsourcingApplicationsTableRow,
                    b: IOutsourcingApplicationsTableRow
                ) => a.direction.localeCompare(b.direction),
                filters: filterList(props.filterListDirection),
                filterSearch: (input: any, record: any) =>
                    filterSearch(input, record),
                onFilter: (
                    value: string,
                    record: IOutsourcingApplicationsTableRow
                ) => record.direction === value,
            },
            {
                title: 'Вид работы',
                dataIndex: 'typeWork',
                align: 'left',
                ellipsis: true,
                className: 'min-width',
                width: 280,
                fixed: 'left',
                sorter: (
                    a: IOutsourcingApplicationsTableRow,
                    b: IOutsourcingApplicationsTableRow
                ) => a.typeWork.localeCompare(b.typeWork),
                filters: filterList(props.filterListTypeWork),
                filterSearch: (input: any, record: any) =>
                    filterSearch(input, record),
                onFilter: (
                    value: string,
                    record: IOutsourcingApplicationsTableRow
                ) => record.typeWork === value,
                render: (
                    typeWork: string,
                    record: IOutsourcingApplicationsTableRow,
                    rowIndex: Number
                ) => {
                    return (
                        <Button
                            type="link"
                            size="small"
                            style={{
                                padding: 0,
                                whiteSpace: 'break-spaces',
                                // width: "80%",
                                textAlign: 'left',
                            }}
                            onClick={(event) => {
                                event.stopPropagation()
                                props.clickApplicationAddRow(record)
                            }}
                        >
                            {typeWork}
                        </Button>
                    )
                },
            },
            {
                title: 'Пол (м/ж)',
                dataIndex: 'gender',
                align: 'left',
                ellipsis: true,
                fixed: 'left',

                filters: filterList(props.filterListDirection),
                filterSearch: (input: any, record: any) =>
                    filterSearch(input, record),
                onFilter: (
                    value: string,
                    record: IOutsourcingApplicationsTableRow
                ) => record.gender === value,
            },
            ...props.columnsAdd,
        ]

        return commonColumns
    }
    // const columns = getColumns()
    useEffect(() => {
        setDataSource(getColumns())
    }, [props.tableContent, props.columnsAdd])
    if(props.columnsAdd.length === 0) {
        return (
            <Spin size="large" /> 
        )
    }

    return (
        
        <Table
            className="outsourcing-table"
            id="outsourcing-table"
            loading={props.loading}
            columns={dataSource}
            dataSource={props.tableContent}
            bordered
            pagination={false}
            size={'small'}
            scroll={{ x: 'max-content' }}
            rowClassName={(record, index) =>
                'outsourcing-tr ' +
                (index % 2 === 0 ? 'table-row-light' : 'table-row-dark')
            }
            sticky={true}
        />
    )
}
