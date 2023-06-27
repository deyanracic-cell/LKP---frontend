import { NavLink } from 'react-router-dom'
import React from 'react'
import './style.css'
import { Button, Tooltip } from 'antd'
import { PageHeader } from '@ant-design/pro-layout'
import { ReactComponent as FilterIcon } from 'icons/filter.svg'
import { ReactComponent as RefreshIcon } from 'icons/refresh.svg'
import { ReactComponent as ManualIcon } from 'icons/manual.svg'
import { PageHeaderPenaltyRegistryPropsType } from 'types'
import { authorizedServices, Services } from 'base/router'

export const PageHeaderPenaltyRegistryForm: React.FC<
    PageHeaderPenaltyRegistryPropsType
> = (props) => {
    let authServices = authorizedServices(props.user.roles)
    return (
        <PageHeader
            className="site-page-header"
            backIcon={false}
            title="РЕЕСТР ШТРАФОВ"
            subTitle={[
                <Tooltip title="Фильтры" key="filter">
                    <Button
                        className="button-filter"
                        icon={<FilterIcon />}
                        ghost={true}
                        shape="circle"
                        onClick={() => {
                            props.setParametersVisible(true)
                        }}
                    />
                </Tooltip>,
                <Tooltip title="Обновить" key="refresh">
                    <Button
                        className="button-refresh"
                        icon={<RefreshIcon />}
                        ghost={true}
                        shape="circle"
                        onClick={() => {
                            props.refreshTableContent()
                        }}
                    />
                </Tooltip>,
                props.instruction ? (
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
                    ''
                ),
            ]}
            extra={
                authServices.has(Services.supplierUndersupply)
                    ? [
                          <NavLink
                              key="undersupply-href"
                              className="undersupply-href"
                              to={
                                  authServices.get(Services.supplierUndersupply)
                                      .path
                              }
                          >
                              {
                                  authServices.get(Services.supplierUndersupply)
                                      .title
                              }
                          </NavLink>,
                      ]
                    : []
            }
        />
    )
}
