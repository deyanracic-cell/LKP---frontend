/* eslint-disable */

import { Button, Space, Switch, Tooltip } from "antd"
import { PageHeader } from "@ant-design/pro-layout"
import "./style.css"
import { ReactComponent as ExcelIcon } from "icons/excel.svg"
import { ReactComponent as ManualIcon } from "icons/manual.svg"
import { ReactComponent as RefreshIcon } from "icons/refresh.svg"
import { IHeaderPriceChangeComponent } from "types"
import { PlusCircleOutlined } from "@ant-design/icons"

export const HeaderPriceChangeComponent: React.FC<
    IHeaderPriceChangeComponent
> = (props: IHeaderPriceChangeComponent) => {
    return (
        <PageHeader
            className="price-change-page-header"
            backIcon={false}
            title="ПЕРЕОЦЕНКА"
            subTitle={
                <Space size={"small"} key="price-change-header-subtitle">
                    <Tooltip
                        title="Создать заявку на изменение цен прайса"
                        key="add"
                    >
                        <Button
                            onClick={(e) => {
                                props.handleClickAddApplication(e)
                            }}
                            icon={
                                <PlusCircleOutlined
                                    style={{
                                        color: "var(--COLOR_GREEN_BUTTON)",
                                        fontSize: 15,
                                        verticalAlign: "middle",
                                    }}
                                    rev={undefined}
                                />
                            }
                        >
                            СОЗДАТЬ
                        </Button>
                    </Tooltip>
                    <Tooltip title="Обновить" key="refresh">
                        <Button
                            className="button-refresh"
                            icon={<RefreshIcon />}
                            ghost={true}
                            shape="circle"
                            onClick={() => {
                                props.reLoad()
                            }}
                        />
                    </Tooltip>
                    <Tooltip title="Выгрузить" key="excel">
                        <Button
                            className="button-excel"
                            icon={<ExcelIcon />}
                            ghost={true}
                            onClick={(e) => {
                                props.handleClickExcel(e)
                            }}
                            shape="circle"
                        ></Button>
                    </Tooltip>
                    {props.instruction ? (
                        <Tooltip title="Инструкция" key="manual">
                            <a
                                key="instruction"
                                download
                                target="_blank"
                                rel="noreferrer"
                                href={props.instruction}
                            >
                                <Button
                                    icon={<ManualIcon />}
                                    ghost={true}
                                    shape="circle"
                                />
                            </a>
                        </Tooltip>
                    ) : null}
                </Space>
            }
            extra={
                <Tooltip
                    title="Показывать неактивные прайс-листы"
                    key="disabled"
                >
                    <Space>
                        <Switch
                            defaultChecked={props.waresGroupDisabled}
                            onChange={props.disabledClick}
                        />
                        Неактивные
                    </Space>
                </Tooltip>
            }
        />
    )
}
