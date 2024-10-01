import "./styles.css";
import { Button, Table, Tooltip } from "antd";
import { ICommon, IOutsourcingApplicationsComponentProps } from "types";
import { filterList, filterSearch } from "modules/utils";
import { IOutsourcingApplicationsTableRow } from "api/outsourcing/types";
import { useSelector } from "react-redux";
import { IRootState } from "redux/reducers/state";
import { useCallback } from "react";

export const OutsourcingApplicationsComponent: React.FC<
  IOutsourcingApplicationsComponentProps
> = (props) => {
    const stateCommon = useSelector((state: IRootState) => state.common)
    // захоркоженный поиск адреса магазина, работает с таким форматом "Самбери 01 (ул.Шкотова, 15А, г. Хабаровск)"
    const getAddressShop = useCallback(
        (stateCommon: ICommon, shop: string) => {
            let addressName = ''
            const regex = /\(([^)]+)\)$/ // ищем последнюю группу в круглых скобках
            stateCommon.availableStores.forEach((store) => {
                if (store.value.trim().startsWith(shop.trim())) {
                    const match = store.value.match(regex)
                    if (match && match[1]) {
                        addressName = match[1].trim()
                    }
                }
            })
            return addressName
        },
        [props.filterListShop, stateCommon]
    )
    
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
                    const addressName = getAddressShop(stateCommon, shop)
                    return (
                        <div
                            className="shop-table__position"
                            title={addressName}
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

    const columns = getColumns()

    return (
        <Table
            className="outsourcing-table"
            id="outsourcing-table"
            loading={props.loading}
            columns={columns}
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
};
