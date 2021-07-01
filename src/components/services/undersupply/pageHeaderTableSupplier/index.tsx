import { NavLink } from 'react-router-dom'
import React from 'react'
import './style.css'
import { Button, PageHeader, Tooltip } from 'antd'
import { ReactComponent as FilterIcon } from 'icons/filter.svg'
import { ReactComponent as RefreshIcon } from 'icons/refresh.svg'
import { ReactComponent as ExcelIcon } from 'icons/excel.svg'
import { ReactComponent as ManualIcon } from 'icons/manual.svg'
import { PageHeaderTableSupplierContainerPropsType } from 'types'

function PageHeaderTableSupplierForm(
    props: PageHeaderTableSupplierContainerPropsType
) {
    return (
        <PageHeader
            className="site-page-header"
            backIcon={false}
            title="НЕДОПОСТАВКИ"
            subTitle={[
                <Tooltip title="Отборы" key="filter">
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
                <Tooltip title="Excel" key="excel">
                    <Button
                        className="button-excel"
                        icon={<ExcelIcon />}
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
                        onClick={() => {
                            props.refreshTableContent()
                        }}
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
                    key="penalty-info-href"
                    className="undersupply-penalty-info-href"
                    to="/services/undersupply/penaltyregistry"
                >
                    Реестр штрафов
                </NavLink>,
            ]}
        />
    )
}

export default PageHeaderTableSupplierForm
