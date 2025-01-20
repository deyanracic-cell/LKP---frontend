import { Dropdown } from "antd"
import { PageHeader } from "@ant-design/pro-layout"
import "./style.css"
import { IPageHeaderScheduleDeliveryForm } from "types"
import { ReactComponent as FilterIcon } from "icons/btn-filter-icon.svg"
import { ReactComponent as ExcelIcon } from "icons/btn-excel-icon.svg"
import { ReactComponent as RefreshIcon } from "icons/btn-refresh-icon.svg"
import { ReactComponent as ManualIcon } from "icons/btn-instruction-icon.svg"
import { ReactComponent as SettingIcon } from "icons/btn-setting-icon.svg"
import { ReactComponent as PlusIcon } from "icons/plus-icon.svg"
import { MinusOutlined, PlusOutlined } from "@ant-design/icons"
import type { MenuProps } from "antd"
import { TitlePage } from "components/ui/titlePage/titlePage"
import { ButtonIcon } from "components/ui/buttonIcon/buttonIcon"
import { ButtonDashed } from "components/ui/buttonDashed/buttonDashed"
import { useMemo } from "react"
import { BaseButton } from "components/ui/BaseButton/BaseButton"
import { TAB_KEYS } from "const/constants"

export const PageHeaderScheduleDeliveryForm: React.FC<
    IPageHeaderScheduleDeliveryForm
> = (props) => {
    const onClick: MenuProps["onClick"] = ({ key }: { key: string }) => {
        props.handleClickAddConditions(key)
    }

    const items: MenuProps["items"] = [
        {
            label: "Заявка на новый график поставки",
            key: "add",
            icon: <PlusOutlined rev={undefined} />,
        },
        {
            label: "Заявка на отключение графиков поставки",
            key: "del",
            icon: <MinusOutlined rev={undefined} />,
        },
    ]

    const tabs = useMemo(() => {
        return (
            <div className="PageHeaderScheduleDeliveryForm__tabs">
                <BaseButton
                    className={`border-r20 ${
                        props.activeTab === TAB_KEYS.SCHEDULE
                            ? ""
                            : "not-active"
                    }`}
                    width={64}
                    text="График"
                    type="button"
                    key={TAB_KEYS.SCHEDULE}
                    onClick={() => props.setActiveTab(TAB_KEYS.SCHEDULE)}
                />
                <BaseButton
                    className={`border-r20 ${
                        props.activeTab === TAB_KEYS.CONDITIONS
                            ? ""
                            : "not-active"
                    }`}
                    width={72}
                    text="Условия"
                    type="button"
                    key={TAB_KEYS.CONDITIONS}
                    onClick={() => props.setActiveTab(TAB_KEYS.CONDITIONS)}
                />
                <BaseButton
                    className={`border-r20 ${
                        props.activeTab === TAB_KEYS.APPLICATIONS
                            ? ""
                            : "not-active"
                    }`}
                    width={64}
                    text="Заявки"
                    type="button"
                    key={TAB_KEYS.APPLICATIONS}
                    onClick={() => props.setActiveTab(TAB_KEYS.APPLICATIONS)}
                />
            </div>
        )
    }, [props.activeTab, props.setActiveTab])
    return (
        <PageHeader
            className="schedule-page-header PageHeaderScheduleDeliveryForm"
            backIcon={false}
            title={
                <div className="PageHeaderScheduleDeliveryForm__titleContainer">
                    <TitlePage title="Поставка" />
                    {tabs}
                </div>
            }
            extra={
                <div
                    className="PageHeaderScheduleDeliveryForm__headerContainer"
                    key="schedule-header-subtitle"
                >
                    {[TAB_KEYS.CONDITIONS, TAB_KEYS.APPLICATIONS].includes(
                        props.activeTab
                    ) ? (
                        <Dropdown
                            key="dropdown"
                            menu={{ items, onClick }}
                            trigger={["click"]}
                        >
                            <ButtonDashed text="Создать" icon={<PlusIcon />} />
                        </Dropdown>
                    ) : null}
                    <div className="PageHeaderScheduleDeliveryForm__btns">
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
                        {[TAB_KEYS.SCHEDULE, TAB_KEYS.CONDITIONS].includes(
                            props.activeTab
                        ) ? (
                            <ButtonIcon
                                key="excel"
                                title="Выгрузить"
                                icon={<ExcelIcon />}
                                onClick={(e) => {
                                    props.handleClickExcel(e)
                                }}
                            />
                        ) : null}
                        {props.activeTab === TAB_KEYS.CONDITIONS ? (
                            <ButtonIcon
                                key="settings"
                                title="Настройки"
                                icon={<SettingIcon />}
                                onClick={() => {
                                    props.setSettingsVisible(true)
                                }}
                            />
                        ) : null}
                        {props.instruction ? (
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
                        ) : null}
                    </div>
                </div>
            }
        />
    )
}
