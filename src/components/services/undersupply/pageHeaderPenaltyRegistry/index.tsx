/* eslint-disable */

import React from "react"
import "./style.css"
import { PageHeader } from "@ant-design/pro-layout"
import { ReactComponent as FilterIcon } from "icons/btn-filter-icon.svg"
import { ReactComponent as RefreshIcon } from "icons/btn-refresh-icon.svg"
import { ReactComponent as ManualIcon } from "icons/btn-instruction-icon.svg"
import { PageHeaderPenaltyRegistryPropsType } from "types"
import { authorizedServices, Services } from "base/router"
import { TitlePage } from "components/ui/titlePage/titlePage"
import { ButtonIcon } from "components/ui/buttonIcon/buttonIcon"
import { BaseButton } from "components/ui/BaseButton/BaseButton"
import { ButtonDashed } from "components/ui/buttonDashed/buttonDashed"
import { ReactComponent as DowloadIcon } from "../../../../../src/icons/dowload-black-icon.svg"

export const PageHeaderPenaltyRegistryForm: React.FC<
    PageHeaderPenaltyRegistryPropsType
> = (props) => {
    let authServices = authorizedServices(props.user.roles)
    return (
        <PageHeader
            className="site-page-header PageHeaderPenaltyRegistryForm"
            backIcon={false}
            title={
                <div className="PageHeaderPenaltyRegistryForm__header-container">
                    <TitlePage title="Реестр штрафов" />
                    <ButtonDashed text="Скачать" icon={<DowloadIcon />} />
                </div>
            }
            extra={
                <div className="PageHeaderPenaltyRegistryForm__container">
                    <div className="PageHeaderPenaltyRegistryForm__btns">
                        <ButtonIcon
                            title="Фильтры"
                            className="button-filter"
                            icon={<FilterIcon />}
                            onClick={() => {
                                props.setParametersVisible(true)
                            }}
                        />
                        <ButtonIcon
                            title="Обновить"
                            className="button-refresh"
                            icon={<RefreshIcon />}
                            onClick={() => {
                                props.refreshTableContent()
                            }}
                        />
                        {props.instruction ? (
                            <a
                                key="instruction"
                                download
                                target="_blank"
                                rel="noreferrer"
                                href={props.instruction}
                            >
                                <ButtonIcon
                                    title="Инструкция"
                                    icon={<ManualIcon />}
                                    // onClick={() => {
                                    //     props.refreshTableContent()
                                    // }}
                                />
                            </a>
                        ) : null}
                    </div>
                    <div className="PageHeaderPenaltyRegistryForm__links">
                        {authServices.has(Services.supplierUndersupply)
                            ? [
                                  <BaseButton
                                      key="penalty-info-href"
                                      className="undersupply-href"
                                      type="link"
                                      to={
                                          authServices.get(
                                              Services.supplierUndersupply
                                          ).path
                                      }
                                      text={
                                          authServices.get(
                                              Services.supplierUndersupply
                                          ).title
                                      }
                                  />,
                              ]
                            : []}
                    </div>
                </div>
            }
        />
    )
}
