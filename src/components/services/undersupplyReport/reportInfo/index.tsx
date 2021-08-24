import React from 'react'
import { Spin } from 'antd'
import * as WebDataRocksReact from "webdatarocks/webdatarocks.react"
import { UndersupplyInfoFormPropsType } from 'types'
import './styles.css'

function UndersupplyInfoForm(props: UndersupplyInfoFormPropsType) {
    return (        
        <Spin size="large" spinning={props.loading} delay={300}>           
        <div id = "wdr-component" >
        {!props.loading ? (
            <WebDataRocksReact.Pivot 
            toolbar={true}  
            height= {"100%"}   
            report={{
                dataSource: {data: props.data},
                tableSizes: {
                    columns: [
                        {
                        idx: 0,
                        width: 140
                        },
                        {
                        idx: 1,
                        width: 140
                        },
                        {
                        idx: 2,
                        width: 140
                        },
                        {
                        idx: 3,
                        width: 140
                        }
                    ]
                },
                formats: [{
                    name: "calories",
                    maxDecimalPlaces: 2,
                    maxSymbols: 20,
                    textAlign: "right"
                }],
                slice: {                
                    // reportFilters: [
                    //     {
                    //         uniqueName: "shop",
                    //         caption: "Магазин"
                    //     },
                    // ],
                    rows: [
                        {
                            uniqueName: "shop",
                            caption: "Магазин"
                        },
                        {
                            uniqueName: "segment",
                            caption: "Сегмент"
                        },
                        {
                            uniqueName: "itemCode",
                            caption: "Код"
                        },
                        {
                            uniqueName: "item",
                            caption: "Номенклатура"
                        },
                        {
                            uniqueName: "item",
                            caption: "Номенклатура"
                        }
                    ],
                    columns: [],
                    // columns: [
                    //     {
                    //         uniqueName: "quantityOrdered",
                    //         caption:"Кол-во в заказе"
                    //     },
                    //     {
                    //         uniqueName: "sumOrdered",
                    //         caption:"Сумма в заказе"
                    //     },
                    //     {
                    //         uniqueName: "quantityBrought",
                    //         caption:"Кол-во в Приходе"
                    //     },
                    //     {
                    //         uniqueName: "sumBrought",
                    //         caption:"Сумма в приходе"
                    //     },
                    //     {
                    //         uniqueName: "quantityUnderdelivery",
                    //         caption:"Кол-во недопоставки"
                    //     },
                    //     {
                    //         uniqueName: "sumUnderdelivery",
                    //         caption:"Сумма недопоставки"
                    //     }
                    // ],
                    measures: [ // такая структура, потому что не ртображались caption. но в таком случае не работает фильтрация
                        {
                            uniqueName: "quantityOrdered2",
                            formula: "sum('quantityOrdered')",
                    		caption:"Кол-во в заказе",
                            // aggregation: "sum",
                            active: true
                        },
                        {
                            uniqueName: "sumOrdered",
                    		caption:"Сумма в заказе",
                            aggregation: "sum"
                        },
                        {
                            uniqueName: "quantityBrought",
                    		caption:"Кол-во в Приходе",
                            aggregation: "sum"
                        },
                        {
                            uniqueName: "sumBrought",
                    		caption:"Сумма в приходе",
                            aggregation: "sum"
                        },
                        {
                            uniqueName: "quantityUnderdelivery",
                            caption:"Кол-во недопоставки",
                            aggregation: "sum"
                        },
                        {
                            uniqueName: "sumUnderdelivery",
                            caption:"Сумма недопоставки",
                            aggregation: "sum"
                        }
                    ]
                },
                options: {
                    "grid": {
                    "type":"flat",
                    
                // showGrandTotals: true,
                    showHeaders: false,
                // showHierarchies?: boolean,
                // showHierarchyCaptions?: boolean,
                // showReportFiltersArea?: boolean,
                    showTotals: false,
                // title?: string,
                // type?: string
                    //    showHierarchyCaptions: false //возможность скрыть наименование вложимости 
                    },
                    showAggregationLabels: false
                }
            }}
            global={{
                localization: "https://cdn.webdatarocks.com/loc/ru.json"
            }}  
            beforetoolbarcreated={(toolbar)=> 
                {
                    var tabs = toolbar.getTabs(); // get all tabs from the toolbar
                    toolbar.getTabs = function() {
                        delete tabs[0]; // delete the first tab
                        delete tabs[1]; // delete the first tab
                        return tabs;
                    }
                }
            }         
        />
        ): ''}
        </div>       
        </Spin>    
        )
}

export default UndersupplyInfoForm
