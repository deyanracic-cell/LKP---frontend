/* eslint-disable */

import { UndersupplyInfoFormPropsType } from "types"
import "./styles.css"
import { AgGridReact } from "ag-grid-react"
import "ag-grid-enterprise"

import "ag-grid-community/dist/styles/ag-grid.css"
import "ag-grid-community/dist/styles/ag-theme-balham.css"
// import MyLoadingOverlay from './customLoadingCellRenderer.jsx';
import { AG_GRID_LOCALE_RU } from "assets/locale/localeAG"
import { Spin } from "antd"

export const UndersupplyInfoForm: React.FC<UndersupplyInfoFormPropsType> = (
    props
) => {
    const formatNumber = (number: any) => {
        return number.value ? Number(number.value).toFixed(2) : "0.00"
    }
    const columnDefs = [
        {
            field: "store",
            headerName: "Магазин",
            enableRowGroup: true,
            enableValue: true,
            tooltipField: "store",
        },
        {
            headerName: "Номенклатура",
            children: [
                {
                    field: "segment",
                    headerName: "Сегмент",
                    enableRowGroup: true,
                    enableValue: true,
                    tooltipField: "segment",
                    // columnGroupShow: 'open',
                },
                {
                    field: "category",
                    headerName: "Категория",
                    enableRowGroup: true,
                    enableValue: true,
                    columnGroupShow: "open",
                    tooltipField: "category",
                },
                {
                    field: "family",
                    headerName: "Семья",
                    enableRowGroup: true,
                    enableValue: true,
                    columnGroupShow: "open",
                    tooltipField: "family",
                },
                {
                    field: "itemCode",
                    headerName: "Код",
                    enableRowGroup: true,
                    enableValue: true,
                },
                {
                    field: "vendoreCode",
                    headerName: "Артикул",
                    enableRowGroup: true,
                    enableValue: true,
                    columnGroupShow: "open",
                    tooltipField: "vendoreCode",
                },
                {
                    field: "item",
                    headerName: "Номенклатура",
                    enableRowGroup: true,
                    enableValue: true,
                    tooltipField: "item",
                },
                {
                    field: "producer",
                    headerName: "Производитель",
                    enableRowGroup: true,
                    enableValue: true,
                    columnGroupShow: "open",
                    tooltipField: "producer",
                },
            ],
        },
        {
            headerName: "Заказ",
            children: [
                {
                    field: "orderNumber",
                    headerName: "Номер",
                    enableRowGroup: true,
                    enableValue: true,
                },
                {
                    field: "orderDate",
                    headerName: "Дата",
                    enableRowGroup: true,
                    enableValue: true,
                },
                {
                    headerName: "Дата поступления",
                    children: [
                        {
                            field: "receiptDate",
                            headerName: "План",
                            enableRowGroup: true,
                            enableValue: true,
                        },
                        {
                            field: "documentDate",
                            headerName: "Факт",
                            enableRowGroup: true,
                            enableValue: true,
                        },
                    ],
                },
                {
                    field: "numberTtn",
                    headerName: "№ ТТН",
                    enableRowGroup: true,
                    enableValue: true,
                },
            ],
        },
        {
            headerName: "Промо",
            children: [
                {
                    field: "promoType",
                    headerName: "Вид",
                    enableRowGroup: true,
                    enableValue: true,
                    tooltipField: "promoType",
                },
                {
                    field: "promoPeriodPurchase",
                    headerName: "Период закупки",
                    enableRowGroup: true,
                    enableValue: true,
                },
                // {
                //     field: 'promoPeriod',
                //     headerName: 'Период проведения',
                //     enableRowGroup: true,
                //     enableValue: true,
                // },
            ],
        },
        {
            headerName: "Заказано",
            children: [
                {
                    field: "quantityOrdered",
                    headerName: "Кол-во",
                    enableRowGroup: true,
                    enableValue: true,
                    type: "numericColumn",
                    aggFunc: "sum",
                },
                {
                    field: "sumOrdered",
                    headerName: "Руб",
                    enableRowGroup: true,
                    enableValue: true,
                    type: "numericColumn",
                    valueFormatter: formatNumber,
                    aggFunc: "sum",
                },
            ],
        },
        {
            headerName: "Приход",
            children: [
                {
                    field: "quantityBrought",
                    headerName: "Кол-во",
                    enableRowGroup: true,
                    enableValue: true,
                    type: "numericColumn",
                    aggFunc: "sum",
                },
                {
                    field: "sumBrought",
                    headerName: "Руб",
                    enableRowGroup: true,
                    enableValue: true,
                    type: "numericColumn",
                    valueFormatter: formatNumber,
                    aggFunc: "sum",
                },
            ],
        },
        {
            headerName: "Недопоставка",
            children: [
                {
                    field: "quantityUnderdelivery",
                    headerName: "Кол-во",
                    enableRowGroup: true,
                    enableValue: true,
                    type: "numericColumn",
                    aggFunc: "sum",
                },
                {
                    field: "sumUnderdelivery",
                    headerName: "Руб",
                    enableRowGroup: true,
                    enableValue: true,
                    type: "numericColumn",
                    valueFormatter: formatNumber,
                    aggFunc: "sum",
                },
                {
                    headerName: "По вине поставщика",
                    children: [
                        {
                            field: "providerUnderdeliveryQuantity",
                            headerName: "Кол-во",
                            enableRowGroup: true,
                            enableValue: true,
                            type: "numericColumn",
                            aggFunc: "sum",
                        },
                        {
                            field: "providerUnderdeliverySum",
                            headerName: "Руб",
                            enableRowGroup: true,
                            enableValue: true,
                            type: "numericColumn",
                            valueFormatter: formatNumber,
                            aggFunc: "sum",
                        },
                    ],
                },
                {
                    headerName: "По вине заказчика",
                    children: [
                        {
                            field: "customerUnderdeliveryQuantity",
                            headerName: "Кол-во",
                            enableRowGroup: true,
                            enableValue: true,
                            type: "numericColumn",
                            aggFunc: "sum",
                            minWidth: 90,
                        },
                        {
                            field: "customerUnderdeliverySum",
                            headerName: "Руб",
                            enableRowGroup: true,
                            enableValue: true,
                            type: "numericColumn",
                            valueFormatter: formatNumber,
                            aggFunc: "sum",
                        },
                    ],
                },
                {
                    headerName: "Поставщик",
                    children: [
                        {
                            field: "supplierSolution",
                            headerName: "Решение",
                            enableRowGroup: true,
                            enableValue: true,
                            tooltipField: "supplierSolution",
                        },
                        {
                            field: "supplierReasonUnderdelivery",
                            headerName: "Причина",
                            enableRowGroup: true,
                            enableValue: true,
                            tooltipField: "supplierReasonUnderdelivery",
                        },
                        {
                            field: "supplierComment",
                            headerName: "Комментарий",
                            enableRowGroup: true,
                            enableValue: true,
                            tooltipField: "supplierComment",
                        },
                    ],
                },
                {
                    headerName: "Менеджер",
                    children: [
                        {
                            field: "managerSolution",
                            headerName: "Решение",
                            enableRowGroup: true,
                            enableValue: true,
                            tooltipField: "managerSolution",
                        },
                        {
                            field: "managerReasonUnderdelivery",
                            headerName: "Причина",
                            enableRowGroup: true,
                            enableValue: true,
                            tooltipField: "managerReasonUnderdelivery",
                        },
                        {
                            field: "managerComment",
                            headerName: "Комментарий",
                            enableRowGroup: true,
                            enableValue: true,
                            tooltipField: "managerComment",
                        },
                    ],
                },
            ],
        },
        {
            headerName: "Уровень сервиса, %",
            children: [
                {
                    field: "serviceLevelQuantity",
                    headerName: "Кол-во",
                    enableRowGroup: true,
                    enableValue: true,
                    type: "numericColumn",
                    valueFormatter: formatNumber,
                    aggFunc: (params: any) => {
                        let quantityOrdered = 0
                        let providerUnderdeliveryQuantity = 0
                        params.rowNode.allLeafChildren.forEach((value: any) => {
                            quantityOrdered += value.data.quantityOrdered
                            providerUnderdeliveryQuantity +=
                                value.data.providerUnderdeliveryQuantity
                        })
                        return (
                            ((quantityOrdered - providerUnderdeliveryQuantity) /
                                quantityOrdered) *
                            100
                        )
                    },
                    // maxWidth: 90
                },
                {
                    field: "serviceLevelSum",
                    headerName: "Сумма",
                    enableRowGroup: true,
                    enableValue: true,
                    type: "numericColumn",
                    valueFormatter: formatNumber,
                    // aggFunc: 'avg'
                    aggFunc: (params: any) => {
                        let sumOrdered = 0
                        let providerUnderdeliverySum = 0
                        params.rowNode.allLeafChildren.forEach((value: any) => {
                            sumOrdered += value.data.sumOrdered
                            providerUnderdeliverySum +=
                                value.data.providerUnderdeliverySum
                        })
                        return sumOrdered
                            ? ((sumOrdered - providerUnderdeliverySum) /
                                  sumOrdered) *
                                  100
                            : ""
                    },
                    // maxWidth: 90
                },
            ],
        },
    ]
    const autoGroupColumnDef = {
        cellRendererParams: {
            footerValueGetter: (params: any) => {
                return `Итого`
            },
        },
    }

    return (
        <Spin size="large" spinning={props.loading}>
            <div
                id="myGrid"
                style={{
                    height: "calc(var(--CONTENT_WITHOUT_HEAD_HEIGHT))",
                    width: "100%",
                }}
                className="ag-theme-balham"
            >
                <div style={{ height: "100%" }}>
                    <AgGridReact
                        ref={props.gridRef}
                        localeText={AG_GRID_LOCALE_RU}
                        autoGroupColumnDef={autoGroupColumnDef}
                        tooltipShowDelay={0}
                        defaultColDef={{
                            sortable: true,
                            // flex: 1,
                            // minWidth: 50,
                            maxWidth: 200,
                            filter: true,
                            resizable: true,
                        }}
                        sideBar={true}
                        pagination={true}
                        rowGroupPanelShow={"always"}
                        groupIncludeFooter={true}
                        groupIncludeTotalFooter={true}
                        paginationPageSize={500}
                        enableRangeSelection={true}
                        enableCharts={true}
                        columnDefs={columnDefs}
                        enableCellTextSelection={true}
                        rowData={props.data}
                        rowSelection={"single"}
                        onFirstDataRendered={props.onFirstDataRendered}
                        suppressColumnVirtualisation={true}
                    ></AgGridReact>
                </div>
            </div>
        </Spin>
    )
}
