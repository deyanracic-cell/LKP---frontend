import { Button, Space, Tooltip } from "antd"
import { PageHeader } from "@ant-design/pro-layout"
import "./style.css"
import { ReactComponent as FilterIcon } from "icons/filter.svg"
import { ReactComponent as RefreshIcon } from "icons/refresh.svg"
import { ReactComponent as ManualIcon } from "icons/manual.svg"
import { ReactComponent as ExcelIcon } from "icons/excel.svg"
import { IHeaderComponent } from "types"

export const HeaderComponent: React.FC<IHeaderComponent> = (
    props: IHeaderComponent
) => {
    return (
        <PageHeader
            className="invoice-page-header"
            backIcon={false}
            title="ДИСПЕТЧЕР ДОКУМЕНТОВ"
            subTitle={
                <Space size={"small"} key="invoice-header-subtitle">
                    <Tooltip title="Фильтры" key="filter">
                        <Button
                            icon={<FilterIcon />}
                            ghost={true}
                            shape="circle"
                            onClick={() => {
                                props.setParametersVisible(true)
                            }}
                        />
                    </Tooltip>
                    <Tooltip title="Обновить" key="refresh">
                        <Button
                            className="button-refresh"
                            icon={<RefreshIcon />}
                            ghost={true}
                            shape="circle"
                            onClick={() => {
                                props.refreshTbls()
                            }}
                        />
                    </Tooltip>
                    <Tooltip title="Выгрузить" key="excel">
                        <Button
                            className="button-excel"
                            icon={<ExcelIcon />}
                            ghost={true}
                            onClick={(e) => {
                                props.handleClickExcel()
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
        />
    )
}
