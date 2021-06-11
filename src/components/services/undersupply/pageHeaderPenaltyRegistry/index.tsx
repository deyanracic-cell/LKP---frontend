import { NavLink } from 'react-router-dom'
import React from 'react'
import './style.css'
import { Button, PageHeader, Tooltip } from 'antd'
import { ReactComponent as FilterIcon } from 'icons/filter.svg'
import { ReactComponent as RefreshIcon } from 'icons/refresh.svg'
import { ReactComponent as ManualIcon } from 'icons/manual.svg'

function PageHeaderPenaltyRegistryForm(props: any) {
    return (
        <PageHeader
            className="site-page-header"
            backIcon={false}
            title="РЕЕСТР ШТРАФОВ"
            subTitle={[
                <Tooltip title="Отборы" key="filter">
                    <Button
                        className="button-filter"
                        icon={<FilterIcon />}
                        ghost={true}
                        shape="circle"
                        onClick={() => {}}
                    />
                </Tooltip>,
                <Tooltip title="Обновить" key="refresh">
                    <Button
                        className="button-refresh"
                        icon={<RefreshIcon />}
                        ghost={true}
                        shape="circle"
                        onClick={() => {}}
                    />
                </Tooltip>,
                <Tooltip title="Инструкция" key="manual">
                    <Button
                        className="button-manual"
                        icon={<ManualIcon />}
                        ghost={true}
                        shape="circle"
                        onClick={() => {}}
                    />
                </Tooltip>,
            ]}
            extra={[
                <NavLink
                    key="undersupply-href"
                    className="undersupply-href"
                    to="/services/undersupply"
                >
                    Недопоставки
                </NavLink>,
            ]}
        />
    )
}

export default PageHeaderPenaltyRegistryForm
