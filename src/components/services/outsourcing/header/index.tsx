/* eslint-disable */

import { Button, Dropdown, MenuProps, Space, Tooltip, Upload } from "antd"
import "./style.css"
import { ReactComponent as FilterIcon } from "icons/filter.svg"
import { ReactComponent as RefreshIcon } from "icons/refresh.svg"
import { IPageHeaderOutsourcingComponentProps } from "types"
import { ReactComponent as ExcelIcon } from "icons/excel.svg"
import { ReactComponent as ManualIcon } from "icons/manual.svg"
import {
    PlusCircleOutlined,
    DownloadOutlined,
    UploadOutlined,
    SnippetsOutlined,
} from "@ant-design/icons"
import {
    excelMimeTypes,
    beforeUploadExcel,
    onChangeUpload,
} from "containers/main/excel"
import { PageHeader } from "@ant-design/pro-layout"
import { NavLink } from "react-router-dom"

export const PageHeaderOutsourcingForm: React.FC<
    IPageHeaderOutsourcingComponentProps
> = (props) => {
    const excelMenuItems: MenuProps["items"] = [
        {
            label: (
                <a
                    key="excelDownload"
                    download
                    target="_blank"
                    rel="noreferrer"
                    href={props.employeesTemplateLink}
                >
                    Скачать шаблон
                </a>
            ),
            key: "excelDownload",
            icon: <DownloadOutlined rev={undefined} />,
        },
        {
            label: (
                <Upload
                    accept={excelMimeTypes.toString()}
                    customRequest={props.uploadFileEmployees}
                    beforeUpload={beforeUploadExcel}
                    onChange={onChangeUpload}
                    showUploadList={false}
                >
                    Загрузить сотрудников
                </Upload>
            ),
            key: "excelUpload",
            icon: <UploadOutlined rev={undefined} />,
        },
    ]

    const reportMenuItems: MenuProps["items"] = [
        {
            label: (
                <NavLink to="/services/outsourcing/reports/sheetcompleted">
                    Лист учета оказанных услуг
                </NavLink>
            ),
            key: "sheetCompletedReport",
        },
        {
            label: (
                <NavLink to="/services/outsourcing/reports/pf">
                    План-факт (расхождения)
                </NavLink>
            ),
            key: "sheetCompletedReport",
        },
        {
            label: (
                <NavLink to="/services/outsourcing/reports/workraiting">
                    Отчет оценки качества работ
                </NavLink>
            ),
            key: "sheetWorkRaitingReport",
        },
    ]

    return (
        <PageHeader
            className="outsourcing-page-header"
            backIcon={false}
            title="АУТСОРС"
            subTitle={[
                <Space key="outsourcing-header-subtitle">
                    {"employees" === props.activeTab ? (
                        <>
                            <Button
                                onClick={(e) => {
                                    props.handleClickAddEmployee(e)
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
                            <Tooltip
                                title="Загрузка сотрудников из файла"
                                key="excel"
                            >
                                <Dropdown
                                    menu={{ items: excelMenuItems }}
                                    trigger={["click"]}
                                >
                                    <Button
                                        className="button-excel"
                                        icon={<ExcelIcon />}
                                        ghost={true}
                                        shape="circle"
                                    ></Button>
                                </Dropdown>
                            </Tooltip>
                        </>
                    ) : (
                        ""
                    )}
                    {"pretensions" === props.activeTab ? (
                        <>
                            <Button
                                onClick={(e) => {
                                    props.handleClickAddPretension(e)
                                }}
                                icon={
                                    <PlusCircleOutlined
                                        rev={undefined}
                                        style={{
                                            color: "var(--COLOR_GREEN_BUTTON)",
                                            fontSize: 15,
                                            verticalAlign: "middle",
                                        }}
                                    />
                                }
                            >
                                СОЗДАТЬ
                            </Button>
                        </>
                    ) : (
                        ""
                    )}
                    <Tooltip title="Фильтры" key="filter">
                        <Button
                            className={
                                props.stateCommon.checkStores.length !==
                                props.stateCommon.availableStores.length
                                    ? "button-active"
                                    : ""
                            }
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
                    <Tooltip title="Отчеты" key="reports">
                        <Dropdown
                            menu={{ items: reportMenuItems }}
                            trigger={["click"]}
                        >
                            <Button
                                icon={
                                    <SnippetsOutlined
                                        style={{
                                            color: "hotpink",
                                            fontSize: "24px",
                                        }}
                                    />
                                }
                                ghost={true}
                                shape="circle"
                            ></Button>
                        </Dropdown>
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
                    ) : (
                        ""
                    )}
                </Space>,
            ]}
        />
    )
}
