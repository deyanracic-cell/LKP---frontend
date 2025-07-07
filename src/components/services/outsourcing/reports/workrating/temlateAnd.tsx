import React, { useMemo, memo } from "react"
import { Table } from "antd"
import dayjs from "dayjs"
import { IOutsourcingWorkRaitingData } from "api/outsourcing/types"
import { generateColumnsAndDynamicColumns, generateData } from "./utils/utils"
import "./styles.css"

export const WorkRatingCompletedTemplateAntd: React.FC<IOutsourcingWorkRaitingData> =
    memo((props) => {
        const { columns, dynamicColumns } = useMemo(() => {
            return generateColumnsAndDynamicColumns(props)
        }, [props])
        const dataSource = useMemo(() => {
            return generateData(props.rows, dynamicColumns)
        }, [props, dynamicColumns])

        return (
            <div className="print-template WorkRatingCompletedTemplate">
                <h3 className="WorkRatingCompletedTemplate__title">
                    Оценка качества работ
                </h3>
                <div>
                    <span className="WorkRatingCompletedTemplate__subtitle">
                        <span className="print-title WorkRatingCompletedTemplate__subtitle_bold">
                            Отчётный период:
                        </span>
                        &nbsp; с {dayjs(props.dateFrom).format("DD.MM.YYYY")} по{" "}
                        {dayjs(props.dateTo).format("DD.MM.YYYY")}
                    </span>
                </div>
                <div>
                    <span className="WorkRatingCompletedTemplate__subtitle">
                        <span className="print-title WorkRatingCompletedTemplate__subtitle_bold">
                            Контрагент:
                        </span>
                        &nbsp;{props.supplier}
                    </span>
                </div>

                <Table
                    columns={columns}
                    dataSource={dataSource}
                    bordered
                    pagination={false}
                    scroll={{ x: "max-content" }}
                    rowClassName="WorkRatingCompletedTemplate__tableRow"
                />

                <div
                    className="print-title wrapper space-around"
                    style={{ marginTop: 24 }}
                >
                    <span className="WorkRatingCompletedTemplate__footerSignature">
                        утверждаю Исполнитель:
                    </span>
                    <span className="WorkRatingCompletedTemplate__footerSignature">
                        утверждаю Заказчик:
                    </span>
                </div>

                <div
                    className="wrapper space-around"
                    style={{ marginTop: 16, paddingBottom: 20 }}
                >
                    <span
                        style={{ width: 165, borderBottom: "1px solid black" }}
                    />
                    <span
                        style={{ width: 165, borderBottom: "1px solid black" }}
                    />
                </div>
            </div>
        )
    })
