import { UndersupplyInfoFormPropsType } from 'types'
import './styles.css'
import { AgGridReact } from 'ag-grid-react'
import 'ag-grid-enterprise'

import 'ag-grid-community/dist/styles/ag-grid.css'
import 'ag-grid-community/dist/styles/ag-theme-balham.css'
// import MyLoadingOverlay from './customLoadingCellRenderer.jsx';
import { AG_GRID_LOCALE_RU } from 'assets/locale/localeAG'

export const UndersupplyInfoForm: React.FC<UndersupplyInfoFormPropsType> = (
    props
) => {

    const formatNumber = (number: any) => {
      return number.value ? number.value.toFixed(2) : '0.00'
    };
    const columnDefs = [
        {
            field: 'store',
            headerName: 'Магазин',
            enableRowGroup: true,
            enableValue: true,
        },
        {
            headerName: 'Номенклатура',
            children: [
                {
                    field: 'segment',
                    headerName: 'Сегмент',
                    enableRowGroup: true,
                    enableValue: true,
                    // columnGroupShow: 'open',
                },
                {
                    field: 'category',
                    headerName: 'Категория',
                    enableRowGroup: true,
                    enableValue: true,
                    columnGroupShow: 'open',
                },
                {
                    field: 'family',
                    headerName: 'Семья',
                    enableRowGroup: true,
                    enableValue: true,
                    columnGroupShow: 'open',
                },
                {
                    field: 'itemCode',
                    headerName: 'Код',
                    enableRowGroup: true,
                    enableValue: true,
                },
                {
                    field: 'vendoreCode',
                    headerName: 'Артикул',
                    enableRowGroup: true,
                    enableValue: true,
                    columnGroupShow: 'open',
                },
                {
                    field: 'item',
                    headerName: 'Номенклатура',
                    enableRowGroup: true,
                    enableValue: true,
                },
                {
                    field: 'producer',
                    headerName: 'Производитель',
                    enableRowGroup: true,
                    enableValue: true,
                    columnGroupShow: 'open',
                },
            ],
        },
        {
            headerName: 'Заказ',
            children: [
                {
                    field: 'orderNumber',
                    headerName: 'Номер',
                    enableRowGroup: true,
                    enableValue: true,
                },
                {
                    field: 'orderDate',
                    headerName: 'Дата',
                    enableRowGroup: true,
                    enableValue: true,
                },
                {
                    headerName: 'Дата поступления',
                    children: [
                        {
                            field: 'receiptDate',
                            headerName: 'План',
                            enableRowGroup: true,
                            enableValue: true,
                        },
                        {
                            field: 'documentDate',
                            headerName: 'Факт',
                            enableRowGroup: true,
                            enableValue: true,
                        },

                    ]
                },
                {
                    field: 'numberTtn',
                    headerName: '№ ТТН',
                    enableRowGroup: true,
                    enableValue: true,
                },
            ],
        },
        {
            headerName: 'Промо',
            children: [
                {
                    field: 'promoType',
                    headerName: 'Вид',
                    enableRowGroup: true,
                    enableValue: true,
                },
                {
                    field: 'promoPeriodPurchase',
                    headerName: 'Период закупки',
                    enableRowGroup: true,
                    enableValue: true,
                },
                {
                    field: 'promoPeriod',
                    headerName: 'Период проведения',
                    enableRowGroup: true,
                    enableValue: true,
                },
            ],
        },
        {
            headerName: 'Заказано',
            children: [
                {
                    field: 'quantityOrdered',
                    headerName: 'Кол-во',
                    enableRowGroup: true,
                    enableValue: true,
                    type: 'numericColumn' ,
                },
                {
                    field: 'sumOrdered',
                    headerName: 'Руб',
                    enableRowGroup: true,
                    enableValue: true,
                    type: 'numericColumn' ,
                    valueFormatter: formatNumber ,
                },
            ],
        },
        {
            headerName: 'Приход',
            children: [
                {
                    field: 'quantityBrought',
                    headerName: 'Кол-во',
                    enableRowGroup: true,
                    enableValue: true,
                    type: 'numericColumn' ,
                },
                {
                    field: 'sumBrought',
                    headerName: 'Руб',
                    enableRowGroup: true,
                    enableValue: true,
                    type: 'numericColumn' ,
                    valueFormatter: formatNumber ,
                },
            ],
        },
        {
            headerName: 'Недопоставка',
            children: [
                {
                    field: 'quantityUnderdelivery',
                    headerName: 'Кол-во',
                    enableRowGroup: true,
                    enableValue: true,
                    type: 'numericColumn' ,
                },
                {
                    field: 'sumUnderdelivery',
                    headerName: 'Руб',
                    enableRowGroup: true,
                    enableValue: true,
                    type: 'numericColumn' ,
                    valueFormatter: formatNumber ,
                },
                {
                    headerName: 'По вине поставщика',
                    children: [
                        {
                            field: 'providerUnderdeliveryQuantity',
                            headerName: 'Кол-во',
                            enableRowGroup: true,
                            enableValue: true,
                            type: 'numericColumn' ,
                        },
                        {
                            field: 'providerUnderdeliverySum',
                            headerName: 'Руб',
                            enableRowGroup: true,
                            enableValue: true,
                            type: 'numericColumn' ,
                            valueFormatter: formatNumber ,
                        },

                    ]
                },
                {
                    headerName: 'По вине заказчика',
                    children: [
                        {
                            field: 'customerUnderdeliveryQuantity',
                            headerName: 'Кол-во',
                            enableRowGroup: true,
                            enableValue: true,
                            type: 'numericColumn'  ,
                            minWidth: 90
                        },
                        {
                            field: 'customerUnderdeliverySum',
                            headerName: 'Руб',
                            enableRowGroup: true,
                            enableValue: true,
                            type: 'numericColumn' ,
                            valueFormatter: formatNumber ,
                        },

                    ]
                },
                {
                    field: 'reasonUnderdelivery',
                    headerName: 'Причина',
                    enableRowGroup: true,
                    enableValue: true,
                },
            ],
        },
        {
            headerName: 'Уровень сервиса, %',
            children: [
                {
                    field: 'serviceLevelQuantity',
                    headerName: 'Кол-во',
                    enableRowGroup: true,
                    enableValue: true,
                    type: 'numericColumn' ,
                    valueFormatter: formatNumber ,
                    // maxWidth: 90
                },
                {
                    field: 'serviceLevelSum',
                    headerName: 'Сумма',
                    enableRowGroup: true,
                    enableValue: true,
                    type: 'numericColumn' ,
                    valueFormatter: formatNumber ,
                    // maxWidth: 90
                },

            ]
        },
    ]

    return (
        <div
            id="myGrid"
            style={{
                height: 'calc(100% - var(--PAGE_HEAD_HEIGHT))',
                width: '100%',
            }}
            className="ag-theme-balham"
        >
            <div style={{ height: '100%' }}>
                <AgGridReact
                    ref={props.gridRef}
                    localeText={AG_GRID_LOCALE_RU}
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
                    rowGroupPanelShow={'always'}
                    groupIncludeFooter={true}
                    groupIncludeTotalFooter={true}
                    paginationPageSize={500}
                    enableRangeSelection={true}
                    enableCharts={true}
                    columnDefs={columnDefs}
                    rowData={props.data}
                    rowSelection={'single'}
                    onFirstDataRendered={props.onFirstDataRendered}
                    suppressColumnVirtualisation={true}
                ></AgGridReact>
            </div>
        </div>
    )
}
