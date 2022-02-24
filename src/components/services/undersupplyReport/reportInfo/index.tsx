import { UndersupplyInfoFormPropsType } from 'types'
import './styles.css'
import { AgGridReact } from 'ag-grid-react';
import 'ag-grid-enterprise';

import 'ag-grid-community/dist/styles/ag-grid.css';
import 'ag-grid-community/dist/styles/ag-theme-balham.css';
// import MyLoadingOverlay from './customLoadingCellRenderer.jsx';
import { AG_GRID_LOCALE_RU } from 'assets/locale/localeAG'

function UndersupplyInfoForm(props: UndersupplyInfoFormPropsType) {
    const columnDefs = [        
            {
              field: 'shop',
              headerName: 'Магазин',
              enableRowGroup: true,
              enableValue: true
            },
            {
                headerName: 'Номенклатура',            
                children: [
                    {
                      field: 'segment',
                      headerName: 'Сегмент',
                      enableRowGroup: true,
                      enableValue: true, 
                      columnGroupShow: 'open'
                    },
                    {
                      field: 'category',
                      headerName: 'Категория',
                      enableRowGroup: true,
                      enableValue: true, 
                      columnGroupShow: 'open'
                    },
                    {
                      field: 'family',
                      headerName: 'Семья',
                      enableRowGroup: true,
                      enableValue: true, 
                      columnGroupShow: 'open'
                    },
                    {
                      field: 'itemCode',
                      headerName: 'Код',
                      enableRowGroup: true,
                      enableValue: true
                    },
                    {
                      field: 'vendoreCode',
                      headerName: 'Артикул',
                      enableRowGroup: true,
                      enableValue: true
                    },
                    {
                      field: 'item',
                      headerName: 'Номенклатура',
                      enableRowGroup: true,
                      enableValue: true
                    },
                    {
                      field: 'manufacturer',
                      headerName: 'Производитель',
                      enableRowGroup: true,
                      enableValue: true, 
                      columnGroupShow: 'open'
                    },

            ]},
            {
                headerName: 'Заказано',            
                children: [
                    {
                      field: 'quantityOrdered',
                      headerName: 'Кол-во',
                      enableRowGroup: true,
                      enableValue: true
                    },
                    {
                      field: 'sumOrdered',
                      headerName: 'Руб',
                      enableRowGroup: true,
                      enableValue: true
                    },
                ]
            },
            {
                headerName: 'Приход',            
                children: [
                    {
                      field: 'quantityBrought',
                      headerName: 'Кол-во',
                      enableRowGroup: true,
                      enableValue: true
                    },
                    {
                      field: 'sumBrought',
                      headerName: 'Руб',
                      enableRowGroup: true,
                      enableValue: true
                    },
                ]
            },
            {
                headerName: 'Недопоставка',            
                children: [
                    {
                      field: 'quantityUnderdelivery',
                      headerName: 'Кол-во',
                      enableRowGroup: true,
                      enableValue: true
                    },
                    {
                      field: 'sumUnderdelivery',
                      headerName: 'Руб',
                      enableRowGroup: true,
                      enableValue: true
                    },
                ]
            },
            {
                headerName: 'Документ',            
                children: [
                    {
                      field: 'orderNumber',
                      headerName: '№ заказа',
                      enableRowGroup: true,
                      enableValue: true
                    },
                    {
                      field: 'orderDate',
                      headerName: 'Дата заказа',
                      enableRowGroup: true,
                      enableValue: true
                    },
                    {
                      field: 'documentDate',
                      headerName: 'Дата документа',
                      enableRowGroup: true,
                      enableValue: true
                    },
                    {
                      field: 'numberTTN',
                      headerName: '№ ТТН',
                      enableRowGroup: true,
                      enableValue: true
                    },
                ]
            }
      ];
    
    return (    
                <div
                id="myGrid"
                style={{
                height: 'calc(100% - var(--PAGE_HEAD_HEIGHT))',
                width: '100%',
                }}
                className="ag-theme-balham"
            >
                <div style={{height: '100%'}}>
                <AgGridReact
                    ref={props.gridRef}                    
                    localeText={AG_GRID_LOCALE_RU}
                    defaultColDef={{
                        sortable: true,
                        // flex: 1,
                        minWidth: 100,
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
                    //@ts-ignore
                    // loadingOverlayComponent={MyLoadingOverlay}
                    rowData={props.data}>
                </AgGridReact>
                </div>            
            </div>
    )
}

export default UndersupplyInfoForm
