import { Dropdown, MenuProps, Tooltip, Upload } from "antd"
import "./style.css"
import { IPageHeaderOutsourcingComponentProps } from "types"
import { ReactComponent as FilterIcon } from "icons/btn-filter-icon.svg"
import { ReactComponent as ExcelIcon } from "icons/btn-excel-icon.svg"
import { ReactComponent as RefreshIcon } from "icons/btn-refresh-icon.svg"
import { ReactComponent as ManualIcon } from "icons/btn-instruction-icon.svg"
import { ReactComponent as PlusIcon } from "icons/plus-icon.svg"
// eslint-disable-next-line import/no-extraneous-dependencies
import {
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
import { useMemo } from "react"
import { BaseButton } from "components/ui/BaseButton/BaseButton"
import { TAB_KEYS_OUTSORSING } from "const/constants"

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

    const tabs = useMemo(() => {
        return (
            <div className="PageHeaderOutsourcingForm__tabs">
                <BaseButton
                    className={`border-r20 ${
                        props.activeTab === TAB_KEYS_OUTSORSING.APPLICATIONS
                            ? ""
                            : "not-active"
                    }`}
                    width={75}
                    text="Заявки"
                    type="button"
                    key={TAB_KEYS_OUTSORSING.APPLICATIONS}
                    onClick={() => {
                        props.setActiveTab(TAB_KEYS_OUTSORSING.APPLICATIONS)
                    }}
                />
                <BaseButton
                    className={`border-r20 ${
                        props.activeTab === TAB_KEYS_OUTSORSING.EMPLOYEES
                            ? ""
                            : "not-active"
                    }`}
                    width={108}
                    text="Сотрудники"
                    type="button"
                    key={TAB_KEYS_OUTSORSING.EMPLOYEES}
                    onClick={() => {
                        props.setActiveTab(TAB_KEYS_OUTSORSING.EMPLOYEES)
                    }}
                />
                {/* закоммичен пока нет реализации
                <BaseButton
                    className={`border-r20 ${
                        props.activeTab === TAB_KEYS_OUTSORSING.PRETENSIONS
                            ? ""
                            : "not-active"
                    }`}
                    width={100}
                    text={TAB_KEYS_OUTSORSING.PRETENSIONS}
                    type="button"
                    key={TAB_KEYS_OUTSORSING.PRETENSIONS}
                    onClick={() =>
                        props.setActiveTab(TAB_KEYS_OUTSORSING.PRETENSIONS)
                    }
                /> */}
            </div>
        )
    }, [props.activeTab, props.setActiveTab])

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
                        {TAB_KEYS_OUTSORSING.EMPLOYEES === props.activeTab ? (
                            <ButtonDashed
                                text="Создать"
                                onClick={(e) => {
                                    props.handleClickAddEmployee(e)
                                }}
                                icon={<PlusIcon />}
                            />
                        ) : (
                            ""
                        )}
                        {TAB_KEYS_OUTSORSING.PRETENSIONS === props.activeTab ? (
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
                    </div>
                    <div className="PageHeaderOutsourcingForm__btns">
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
                    </div>
                </div>,
            ]}
        />
    )
}
