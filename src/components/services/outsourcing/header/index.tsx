/* eslint-disable */

import { Button, Dropdown, MenuProps, Space, Tooltip, Upload } from "antd"
import "./style.css"
// import { ReactComponent as FilterIcon } from "icons/filter.svg"
// import { ReactComponent as RefreshIcon } from "icons/refresh.svg"
import { IPageHeaderOutsourcingComponentProps } from "types"
// import { ReactComponent as ExcelIcon } from "icons/excel.svg"
// import { ReactComponent as ManualIcon } from "icons/manual.svg"
import { ReactComponent as FilterIcon } from "icons/btn-filter-icon.svg"
import { ReactComponent as ExcelIcon } from "icons/btn-excel-icon.svg"
import { ReactComponent as RefreshIcon } from "icons/btn-refresh-icon.svg"
import { ReactComponent as ManualIcon } from "icons/btn-instruction-icon.svg"
import { ReactComponent as SettingIcon } from "icons/btn-setting-icon.svg"
import { ReactComponent as PlusIcon } from "icons/plus-icon.svg"
import { ReactComponent as MinusIcon } from "icons/minus-icon.svg"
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
import { TitlePage } from "components/ui/titlePage/titlePage"
import { ButtonDashed } from "components/ui/buttonDashed/buttonDashed"
import { ButtonIcon } from "components/ui/buttonIcon/buttonIcon"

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
            // key: "sheetCompletedReport",
            key: "planFact",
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
            title={<TitlePage title="Аутсорс" />}
            subTitle={[
                <Space key="outsourcing-header-subtitle">
                    {"employees" === props.activeTab ? (
                        <>
                            <ButtonDashed
                                text="Создать"
                                onClick={(e) => {
                                    props.handleClickAddEmployee(e)
                                }}
                                icon={<PlusIcon />}
                            />
                            <Dropdown
                                menu={{ items: excelMenuItems }}
                                trigger={["click"]}
                            >
                                <ButtonIcon
                                    key="excel"
                                    title="Загрузка сотрудников из файла"
                                    icon={<ExcelIcon />}
                                />
                            </Dropdown>
                        </>
                    ) : (
                        ""
                    )}
                    {"pretensions" === props.activeTab ? (
                        <ButtonDashed
                            text="Создать"
                            onClick={(e) => {
                                props.handleClickAddPretension(e)
                            }}
                            icon={<PlusIcon />}
                        />
                    ) : (
                        ""
                    )}
                    <ButtonIcon
                        key="filter"
                        title="Фильтры"
                        icon={<FilterIcon />}
                        onClick={() => {
                            props.setParametersVisible(true)
                        }}
                    />
                    <ButtonIcon
                        key="refresh"
                        title="Обновить"
                        className="button-refresh"
                        icon={<RefreshIcon />}
                        onClick={() => {
                            props.refreshTbls()
                        }}
                    />
                    <Dropdown
                        menu={{ items: reportMenuItems }}
                        trigger={["click"]}
                    >
                        <ButtonIcon
                            key="reports"
                            title="Отчеты"
                            icon={
                                <SnippetsOutlined
                                    style={{
                                        color: "#ACACAC",
                                        fontSize: "19px",
                                    }}
                                />
                            }
                        />
                    </Dropdown>
                    {props.instruction ? (
                        <Tooltip title="Инструкция" key="manual">
                            <a
                                key="instruction"
                                download
                                target="_blank"
                                rel="noreferrer"
                                href={props.instruction}
                            >
                                <ButtonIcon
                                    key="manual"
                                    title="Инструкция"
                                    icon={<ManualIcon />}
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
