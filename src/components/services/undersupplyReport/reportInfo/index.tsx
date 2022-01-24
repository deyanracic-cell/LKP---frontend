import React from 'react'
import { Spin } from 'antd'
// import * as WebDataRocksReact from "webdatarocks/webdatarocks.react"
import * as FlexmonsterReact from 'react-flexmonster'
import { UndersupplyInfoFormPropsType } from 'types'
import 'flexmonster/flexmonster.css'
import 'flexmonster'
import './styles.css'
import locales from 'assets/localesFlex/ru.json'

function UndersupplyInfoForm(props: UndersupplyInfoFormPropsType) {
    return (
        <Spin size="large" spinning={props.loading} delay={300}>
            <div id="wdr-component">
                {!props.loading ? (
                    <FlexmonsterReact.Pivot
                        toolbar={true}
                        height={'100%'}
                        report={{
                            dataSource: {
                                data: props.data,
                                mapping: {
                                    //для группировки, но выглядит неочень
                                    category: {
                                        caption: 'категория',
                                        parent: 'segment',
                                        hierarchy: 'Wares',
                                    },
                                    shop: {
                                        caption: 'Магазин',
                                    },
                                    segment: {
                                        caption: 'Сегмент',
                                        hierarchy: 'Wares',
                                    },
                                    itemCode: {
                                        caption: 'Код',
                                        parent: 'family',
                                        hierarchy: 'Wares',
                                    },
                                    item: {
                                        caption: 'Номенклатура',
                                        parent: 'itemCode',
                                        hierarchy: 'Wares',
                                    },
                                    quantityOrdered: {
                                        caption: 'Заказано \n(Кол-во)',
                                        type: 'number',
                                    },
                                    sumOrdered: {
                                        caption: 'Заказ (Руб)',
                                        type: 'number',
                                    },
                                    quantityBrought: {
                                        caption: 'Приход \n(Кол-во)',
                                        type: 'number',
                                    },
                                    sumBrought: {
                                        caption: 'Приход (Руб)',
                                        type: 'number',
                                    },
                                    quantityUnderdelivery: {
                                        caption: 'Недопоставка \n(Кол-во)',
                                        type: 'number',
                                    },
                                    sumUnderdelivery: {
                                        caption: 'Недопоставка \n(Руб)',
                                        type: 'number',
                                    },
                                    family: {
                                        caption: 'Семья',
                                        parent: 'category',
                                        hierarchy: 'Wares',
                                    },
                                    vendoreCode: {
                                        caption: '',
                                    },
                                    manufacturer: {
                                        caption: 'Производитель',
                                    },
                                    orderNumber: {
                                        caption: '№ заказа',
                                    },
                                    orderDate: {
                                        caption: 'Дата заказа',
                                        // type: "date"
                                    },
                                    receiptDate: {
                                        caption: 'Дата',
                                        // type: "date"
                                    },
                                    documentDate: {
                                        caption: 'Дата документа',
                                        // type: "date string",
                                        // format: "dd/MM/yyyy"
                                    },
                                    numberTTN: {
                                        caption: '№ ТТН',
                                    },
                                },
                            },
                            tableSizes: {
                                columns: [
                                    {
                                        idx: 0,
                                        width: 140,
                                    },
                                    {
                                        idx: 1,
                                        width: 140,
                                    },
                                    {
                                        idx: 3,
                                        width: 160,
                                    },
                                ],
                            },
                            formats: [
                                {
                                    name: 'fnumber',
                                    // maxDecimalPlaces: 2,
                                    decimalPlaces: 2,
                                    textAlign: 'right',
                                },
                            ],
                            slice: {
                                rows: [
                                    // {
                                    //     uniqueName: "documentDate"
                                    // },
                                    {
                                        uniqueName: 'shop',
                                    },
                                    {
                                        uniqueName: '[Wares]',
                                        caption: 'Номенклатура',
                                    },
                                    // {
                                    //     uniqueName: "segment"
                                    // },
                                    // {
                                    //     uniqueName: "itemCode"
                                    // },
                                    // {
                                    //     uniqueName: "item"
                                    // }
                                ],
                                columns: [
                                    {
                                        uniqueName: '[Measures]',
                                    },
                                ],
                                measures: [
                                    {
                                        uniqueName: 'quantityOrdered',
                                        // caption:"Заказано \n(Кол-во)",
                                        aggregation: 'sum',
                                        active: true,
                                        format: 'fnumber',
                                    },
                                    {
                                        uniqueName: 'sumOrdered',
                                        // caption:"Заказ (Руб)",
                                        aggregation: 'sum',
                                        format: 'fnumber',
                                    },
                                    {
                                        uniqueName: 'quantityBrought',
                                        // caption:"Приход (ЕИ)",
                                        aggregation: 'sum',
                                        format: 'fnumber',
                                    },
                                    {
                                        uniqueName: 'sumBrought',
                                        // caption:"Приход (Руб)",
                                        aggregation: 'sum',
                                        format: 'fnumber',
                                    },
                                    {
                                        uniqueName: 'quantityUnderdelivery',
                                        // caption:"Недопоставка (ЕИ)",
                                        aggregation: 'sum',
                                        format: 'fnumber',
                                    },
                                    {
                                        uniqueName: 'sumUnderdelivery',
                                        // caption:"Недопоставка (Руб)",
                                        aggregation: 'sum',
                                        format: 'fnumber',
                                    },
                                ],
                            },
                            options: {
                                grid: {
                                    type: 'flat',

                                    // showGrandTotals: true,
                                    showHeaders: false,
                                    // showHierarchies?: boolean,
                                    // showHierarchyCaptions?: boolean,
                                    // showReportFiltersArea?: boolean,
                                    //    showTotals: false,
                                    // title?: string,
                                    // type?: string
                                    //    showHierarchyCaptions: false //возможность скрыть наименование вложимости
                                },
                                showAggregationLabels: false,
                            },
                        }}
                        global={{
                            localization: locales,
                            // localization: "https://cdn.webdatarocks.com/loc/ru.json"
                        }}
                        beforetoolbarcreated={(
                            toolbar: Flexmonster.Toolbar
                        ) => {
                            var tabs = toolbar.getTabs() // get all tabs from the toolbar
                            toolbar.getTabs = function () {
                                delete tabs[0] // delete the first tab
                                delete tabs[1] // delete the first tab
                                return tabs
                            }
                        }}
                    />
                ) : (
                    ''
                )}
            </div>
        </Spin>
    )
}

export default UndersupplyInfoForm
