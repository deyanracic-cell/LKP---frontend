import { FC, useMemo } from "react"
import { NavLink } from "react-router-dom"
import { Dropdown, MenuProps, Tooltip, Upload } from "antd"
import { PageHeader } from "@ant-design/pro-layout"
import {
    DownloadOutlined,
    UploadOutlined,
    SnippetsOutlined,
} from "@ant-design/icons"
import type { UploadRequestOption } from "rc-upload/lib/interface"
import { ReactComponent as FilterIcon } from "icons/btn-filter.svg"
import { ReactComponent as ExcelIcon } from "icons/btn-excel.svg"
import { ReactComponent as RefreshIcon } from "icons/btn-refresh.svg"
import { ReactComponent as ManualIcon } from "icons/btn-instruction.svg"
import { ReactComponent as PlusIcon } from "icons/plus.svg"
import {
    excelMimeTypes,
    beforeUploadExcel,
    onChangeUpload,
} from "containers/main/excel"
import { TitlePage } from "components/ui/titlePage/titlePage"
import { ButtonDashed } from "components/ui/buttonDashed/buttonDashed"
import { ButtonIcon } from "components/ui/buttonIcon/buttonIcon"
import { BaseButton } from "components/ui/BaseButton/BaseButton"
import { TAB_KEYS_OUTSORSING } from "const/constants"
import { SERVER } from "modules/api"
import "./style.css"

interface IPageHeaderOutsourcingComponentProps {
    setParametersVisible: (visible: boolean) => void
    refreshTables: () => void
    activeTab: string
    setActiveTab: (activeTab: string) => void
    instruction: string | null
    handleClickAddEmployee: () => void
    uploadFileEmployees: (options: UploadRequestOption<object>) => void
    handleClickAddPretension: () => void
}

export const PageHeaderOutsourcingForm: FC<
    IPageHeaderOutsourcingComponentProps
> = ({
    activeTab,
    setActiveTab,
    uploadFileEmployees,
    handleClickAddEmployee,
    handleClickAddPretension,
    setParametersVisible,
    refreshTables,
    instruction,
}) => {
    const excelMenuItems: MenuProps["items"] = [
        {
            label: (
                <a
                    key="excelDownload"
                    download
                    target="_blank"
                    rel="noreferrer"
                    href={`${SERVER}/docs/Сотрудники.xlsx`}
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
                    customRequest={uploadFileEmployees}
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
                <NavLink to="/services/outsourcing/reports/applications">
                    Заявки
                </NavLink>
            ),
            key: "applicationsReport",
        },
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

    const tabs = useMemo(() => {
        return (
            <div className="PageHeaderOutsourcingForm__tabs">
                <BaseButton
                    className={`border-r20 ${
                        activeTab === TAB_KEYS_OUTSORSING.APPLICATIONS
                            ? ""
                            : "not-active"
                    }`}
                    width={75}
                    text="Заявки"
                    type="button"
                    key={TAB_KEYS_OUTSORSING.APPLICATIONS}
                    onClick={() =>
                        setActiveTab(TAB_KEYS_OUTSORSING.APPLICATIONS)
                    }
                />
                <BaseButton
                    className={`border-r20 ${
                        activeTab === TAB_KEYS_OUTSORSING.EMPLOYEES
                            ? ""
                            : "not-active"
                    }`}
                    width={108}
                    text="Сотрудники"
                    type="button"
                    key={TAB_KEYS_OUTSORSING.EMPLOYEES}
                    onClick={() => setActiveTab(TAB_KEYS_OUTSORSING.EMPLOYEES)}
                />
                {/* закоммичен пока нет реализации
                <BaseButton
                    className={`border-r20 ${
                        activeTab === TAB_KEYS_OUTSORSING.PRETENSIONS
                            ? ""
                            : "not-active"
                    }`}
                    width={100}
                    text={TAB_KEYS_OUTSORSING.PRETENSIONS}
                    type="button"
                    key={TAB_KEYS_OUTSORSING.PRETENSIONS}
                    onClick={() =>
                        setActiveTab(TAB_KEYS_OUTSORSING.PRETENSIONS)
                    }
                /> */}
            </div>
        )
    }, [activeTab, setActiveTab])

    return (
        <PageHeader
            className="outsourcing-page-header PageHeaderOutsourcingForm"
            backIcon={false}
            title={
                <div className="PageHeaderOutsourcingForm__titleContainer">
                    <TitlePage title="Аутсорс" />
                    {tabs}
                </div>
            }
            extra={[
                <div
                    key="outsourcing-header-subtitle"
                    className="PageHeaderOutsourcingForm__headerContainer"
                >
                    <div className="PageHeaderOutsourcingForm__tabs">
                        {TAB_KEYS_OUTSORSING.EMPLOYEES === activeTab && (
                            <ButtonDashed
                                text="Создать"
                                onClick={handleClickAddEmployee}
                                icon={<PlusIcon />}
                            />
                        )}
                        {TAB_KEYS_OUTSORSING.PRETENSIONS === activeTab && (
                            <ButtonDashed
                                text="Создать"
                                onClick={handleClickAddPretension}
                                icon={<PlusIcon />}
                            />
                        )}
                    </div>
                    <div className="PageHeaderOutsourcingForm__btns">
                        {activeTab === "employees" && (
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
                        )}
                        {activeTab === "applications" && (
                            <ButtonIcon
                                key="filter"
                                title="Фильтры"
                                icon={<FilterIcon />}
                                onClick={() => setParametersVisible(true)}
                            />
                        )}

                        <ButtonIcon
                            key="refresh"
                            title="Обновить"
                            className="button-refresh"
                            icon={<RefreshIcon />}
                            onClick={refreshTables}
                        />
                        {activeTab === "applications" && (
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
                        )}
                        {instruction && (
                            <Tooltip title="Инструкция" key="manual">
                                <a
                                    key="instruction"
                                    download
                                    target="_blank"
                                    rel="noreferrer"
                                    href={instruction}
                                >
                                    <ButtonIcon
                                        key="manual"
                                        title="Инструкция"
                                        icon={<ManualIcon />}
                                    />
                                </a>
                            </Tooltip>
                        )}
                    </div>
                </div>,
            ]}
        />
    )
}
