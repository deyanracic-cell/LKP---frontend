/* eslint-disable */

import { Dropdown } from "antd"
import { PageHeader } from "@ant-design/pro-layout"
import React, { useMemo } from "react"
import type { MenuProps } from "antd"
import { IPageHeaderScheduleDeliveryForm } from "types"
import { ReactComponent as FilterIcon } from "icons/btn-filter-icon.svg"
import { ReactComponent as ExcelIcon } from "icons/btn-excel-icon.svg"
import { ReactComponent as RefreshIcon } from "icons/btn-refresh-icon.svg"
import { ReactComponent as ManualIcon } from "icons/btn-instruction-icon.svg"
import { ReactComponent as SettingIcon } from "icons/btn-setting-icon.svg"
import { ReactComponent as PlusIcon } from "icons/plus-icon.svg"
import { ReactComponent as MinusIcon } from "icons/minus-icon.svg"
import { TitlePage } from "components/ui/titlePage/titlePage"
import { ButtonIcon } from "components/ui/buttonIcon/buttonIcon"
import { ButtonDashed } from "components/ui/buttonDashed/buttonDashed"
import { BaseButton } from "components/ui/BaseButton/BaseButton"
import { TAB_KEYS } from "const/constants"
import "./style.css"

export const PageHeaderScheduleDeliveryForm: React.FC<
    IPageHeaderScheduleDeliveryForm
> = ({
    handleClickAddConditions,
    activeTab,
    setActiveTab,
    setParametersVisible,
    refreshTbls,
    handleClickExcel,
    setSettingsVisible,
    instruction,
}) => {
    const onClick: MenuProps["onClick"] = ({ key }: { key: string }) => {
        handleClickAddConditions(key)
    }

    const items: MenuProps["items"] = [
        {
            label: "Заявка на новый график поставки",
            key: "add",
            icon: (
                <PlusIcon className="PageHeaderScheduleDeliveryForm__plusIcon" />
            ),
        },
        {
            label: "Заявка на отключение графиков поставки",
            key: "del",
            icon: <MinusIcon />,
        },
    ]

    const tabs = useMemo(
        () => (
            <div className="PageHeaderScheduleDeliveryForm__tabs">
                <BaseButton
                    className={`border-r20 ${
                        activeTab === TAB_KEYS.SCHEDULE ? "" : "not-active"
                    }`}
                    width={64}
                    text="График"
                    type="button"
                    key={TAB_KEYS.SCHEDULE}
                    onClick={() => setActiveTab(TAB_KEYS.SCHEDULE)}
                />
                <BaseButton
                    className={`border-r20 ${
                        activeTab === TAB_KEYS.CONDITIONS ? "" : "not-active"
                    }`}
                    width={72}
                    text="Условия"
                    type="button"
                    key={TAB_KEYS.CONDITIONS}
                    onClick={() => setActiveTab(TAB_KEYS.CONDITIONS)}
                />
                <BaseButton
                    className={`border-r20 ${
                        activeTab === TAB_KEYS.APPLICATIONS ? "" : "not-active"
                    }`}
                    width={64}
                    text="Заявки"
                    type="button"
                    key={TAB_KEYS.APPLICATIONS}
                    onClick={() => setActiveTab(TAB_KEYS.APPLICATIONS)}
                />
            </div>
        ),
        [activeTab, setActiveTab]
    )
    return (
        <PageHeader
            className="schedule-page-header PageHeaderScheduleDeliveryForm"
            backIcon={false}
            title={
                <div className="PageHeaderScheduleDeliveryForm__titleContainer">
                    <TitlePage title="График поставки" />
                    {tabs}
                </div>
            }
            extra={
                <div
                    className="PageHeaderScheduleDeliveryForm__headerContainer"
                    key="schedule-header-subtitle"
                >
                    {[TAB_KEYS.CONDITIONS, TAB_KEYS.APPLICATIONS].includes(
                        activeTab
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
                                setParametersVisible(true)
                            }}
                        />
                        <ButtonIcon
                            key="refresh"
                            title="Обновить"
                            className="button-refresh"
                            icon={<RefreshIcon />}
                            onClick={() => {
                                refreshTbls()
                            }}
                        />
                        {[TAB_KEYS.SCHEDULE, TAB_KEYS.CONDITIONS].includes(
                            activeTab
                        ) ? (
                            <ButtonIcon
                                key="excel"
                                title="Выгрузить"
                                icon={<ExcelIcon />}
                                onClick={() => {
                                    handleClickExcel()
                                }}
                            />
                        ) : null}
                        {activeTab === TAB_KEYS.CONDITIONS ? (
                            <ButtonIcon
                                key="settings"
                                title="Настройки"
                                icon={<SettingIcon />}
                                onClick={() => {
                                    setSettingsVisible(true)
                                }}
                            />
                        ) : null}
                        {instruction ? (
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
                        ) : null}
                    </div>
                </div>
            }
        />
    )
}
