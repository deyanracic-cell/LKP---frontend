import React from "react"
import "./styles.css"
import { IRegistersProps } from "types/invoice"
import { Table, Collapse } from "antd"
import { ReactComponent as RefreshIcon } from "icons/btn-refresh-icon.svg"
import { filterList, filterSearch, getColumnSearchProps } from "modules/utils"
import { IRegistersTable } from "api/invoice/types"
import { ButtonIcon } from "components/ui/buttonIcon/buttonIcon"
import { TitlePage } from "components/ui/titlePage/titlePage"
import { ButtonDashed } from "components/ui/buttonDashed/buttonDashed"
import { ReactComponent as PlusIcon } from "../../../../icons/plus-icon.svg"

const { Panel } = Collapse

export const Register: React.FC<IRegistersProps> = (props: IRegistersProps) => {
    function getColumns() {
        const commonColumns = [
            {
                title: <p className="Register__headerTitle">№ Реестра</p>,
                dataIndex: "number",
                align: "left",
                // eslint-disable-next-line arrow-body-style, @typescript-eslint/no-explicit-any
                sorter: (a: any, b: any) => a.number.localeCompare(b.number),
                ...getColumnSearchProps("number", "Реестра"),
                render: (value: string) => {
                    return <p className="Register__cellText">{value}</p>
                },
            },
            {
                title: <p className="Register__headerTitle">Дата</p>,
                dataIndex: "date",
                align: "left",
                // eslint-disable-next-line arrow-body-style, @typescript-eslint/no-explicit-any
                sorter: (a: any, b: any) => a.date.localeCompare(b.date),
                render: (value: string) => {
                    return <p className="Register__cellText">{value}</p>
                },
            },
            {
                title: <p className="Register__headerTitle">Статус</p>,
                dataIndex: "status",
                align: "left",
                // eslint-disable-next-line arrow-body-style, @typescript-eslint/no-explicit-any
                sorter: (a: any, b: any) => a.status.localeCompare(b.status),
                filters: filterList(props.statusFilter, props.loading),
                // eslint-disable-next-line @typescript-eslint/no-explicit-any
                filterSearch: (input: any, record: any) => {
                    return filterSearch(input, record)
                },
                onFilter: (value: string, record: IRegistersTable) => {
                    return record.status === value
                },
                render: (value: string) => {
                    return <p className="Register__cellText">{value}</p>
                },
            },
            {
                title: <p className="Register__headerTitle">Отработано</p>,
                dataIndex: "completed",
                align: "left",
                render: (completed: number, record: IRegistersTable) => {
                    return (
                        <p className="Register__cellText">
                            {completed} из {record.numberDocuments}
                        </p>
                    )
                },
            },
            {
                title: <p className="Register__headerTitle">Готовность</p>,
                dataIndex: "percentReady",
                align: "left",
                render: (value: string) => {
                    return <p className="Register__cellText">{value}</p>
                },
            },
            {
                title: <p className="Register__headerTitle">Ошибки</p>,
                dataIndex: "errors",
                align: "left",
                // render: (errors: boolean, record: IRegistersTable) => {
                //     return errors ? <Text type="danger">Да</Text> : ""
                // },
                render: (errors: boolean) => {
                    return errors ? (
                        <p className="Register__cellText Register__cellText_error">
                            Да
                        </p>
                    ) : (
                        ""
                    )
                },
            },
            {
                title: <p className="Register__headerTitle">В работе с</p>,
                dataIndex: "dateStart",
                align: "left",
                // eslint-disable-next-line arrow-body-style, @typescript-eslint/no-explicit-any
                sorter: (a: any, b: any) => {
                    return a.dateStart.localeCompare(b.dateStart)
                },
                render: (value: string) => {
                    return <p className="Register__cellText">{value}</p>
                },
            },
        ]

        return commonColumns
    }

    const columns = getColumns()

    return (
        <Collapse
            defaultActiveKey={["1"]}
            ghost
            // сворачивает не корректно
            // onChange={props.chgCollapse}
            className="Register"
        >
            <Panel
                className="Register__panel"
                header={
                    <div className="Register__headerContainer">
                        <TitlePage
                            className="font-size-30"
                            title="Список реестров"
                        />
                        <div className="Register__btns">
                            <ButtonDashed
                                width={132}
                                text="Создать реестр"
                                icon={<PlusIcon />}
                                onClick={(event) => {
                                    // If you don't want click extra trigger collapse, you can prevent this:
                                    event.stopPropagation()
                                    props.createRegister()
                                }}
                            />
                            <ButtonIcon
                                title="Обновить список"
                                className="button-refresh"
                                icon={<RefreshIcon />}
                                onClick={(event) => {
                                    // If you don't want click extra trigger collapse, you can prevent this:
                                    event.stopPropagation()
                                    props.refreshTbls()
                                }}
                            />
                        </div>
                    </div>
                }
                key="1"
            >
                <Table
                    // @ts-ignore
                    columns={columns}
                    id="register-list"
                    dataSource={props.registers}
                    loading={props.loading}
                    bordered
                    size="small"
                    pagination={false}
                    scroll={{ y: props.scroll }}
                    onRow={(record, rowIndex) => {
                        return {
                            onClick: () => {
                                props.rowOnClick(record, rowIndex as number)
                            }, // click row
                        }
                    }}
                    rowClassName={(record) => {
                        return record.key === props.selectedRowKey
                            ? "ant-table-row-selected"
                            : ""
                    }}
                />
            </Panel>
        </Collapse>
    )
}
