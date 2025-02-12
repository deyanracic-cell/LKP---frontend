/* eslint-disable */

import React from "react"
import { Space, Table } from "antd"
import { IHistoryProps } from "types"
import "./styles.css"
import { ModalDraggable } from "containers/main/draggableModal"
import { priceChangeApi } from "api/priceChange/api"
import { IHistoryWaresResponse } from "api/priceChange/types"
import { ReactComponent as ExcelIcon } from "icons/btn-excel-icon.svg"
import { ButtonIcon } from "components/ui/buttonIcon/buttonIcon"
import { ReactComponent as ModalCloseIcon } from "icons/cancel-icon.svg"
import { TitleModal } from "components/ui/titleModal/titleModal"

export const HistoryComponent: React.FC<IHistoryProps> = (
    props: IHistoryProps
) => {
    const { data, isFetching: loading } =
        priceChangeApi.endpoints.getWaresPriceHistory.useQuery(
            props.historyParams,
            { skip: !props.visible }
        )

    function getColumns() {
        const commonColumns = [
            {
                title: "Период",
                dataIndex: "period",
                align: "left",
                sorter: (a: IHistoryWaresResponse, b: IHistoryWaresResponse) =>
                    a.period.localeCompare(b.period),
            },
            {
                title: "Прайс-лист",
                dataIndex: "waresgroupName",
                align: "left",
            },
            {
                title: "Номенклатура",
                dataIndex: "wares",
                align: "left",
            },
            {
                title: "Регион",
                dataIndex: "region",
                align: "left",
                className: "min-width",
                sorter: (a: IHistoryWaresResponse, b: IHistoryWaresResponse) =>
                    a.region.localeCompare(b.region),
            },
            {
                title: "Цена",
                width: 80,
                dataIndex: "price",
                align: "right",
                sorter: (a: IHistoryWaresResponse, b: IHistoryWaresResponse) =>
                    a.price - b.price,
            },
            {
                title: "% изменения",
                width: 130,
                dataIndex: "percent",
                align: "right",
                sorter: (a: IHistoryWaresResponse, b: IHistoryWaresResponse) =>
                    a.percent - b.percent,
            },
        ]

        return commonColumns
    }

    const columns = getColumns()

    return (
        <ModalDraggable
            className="modal HistoryComponent"
            width="calc(60vw)"
            centered
            keyboard={false}
            maskClosable={false}
            getContainer={false}
            title={
                <Space>
                    <TitleModal text="История изменения цены прайс-листа" />
                    <ButtonIcon
                        key="download"
                        disabled={props.loading}
                        title="Выгрузить"
                        icon={<ExcelIcon />}
                        onClick={(e) => {
                            props.handleClickDownloadHistoryExcel()
                        }}
                    />
                </Space>
            }
            open={props.visible}
            closeIcon={<ModalCloseIcon />}
            onCancel={props.closeModal}
            footer={null}
        >
            <Table
                id="history-wares-table HistoryComponent__table"
                className="HistoryComponent__table"
                loading={loading || props.loading}
                //@ts-ignore
                columns={columns}
                dataSource={data}
                rowKey="id"
                bordered={false}
                size={"small"}
                pagination={false}
                sticky={true}
                scroll={{ x: "max-content" }}
            />
        </ModalDraggable>
    )
}
