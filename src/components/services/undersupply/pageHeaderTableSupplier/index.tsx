/* eslint-disable */

import React from "react"
import "./style.css"
import { Dropdown, Upload } from "antd"
import { PageHeader } from "@ant-design/pro-layout"
import { ReactComponent as FilterIcon } from "icons/btn-filter-icon.svg"
import { ReactComponent as ExcelIcon } from "icons/btn-excel-icon.svg"
import { ReactComponent as RefreshIcon } from "icons/btn-refresh-icon.svg"
import { ReactComponent as ManualIcon } from "icons/btn-instruction-icon.svg"
import { authorizedServices, Services } from "base/router"
import { PageHeaderTableSupplierFormPropsType } from "types"
import { DownloadOutlined, UploadOutlined } from "@ant-design/icons"
import type { MenuProps } from "antd"
import { TitlePage } from "components/ui/titlePage/titlePage"
import { ButtonIcon } from "components/ui/buttonIcon/buttonIcon"
import { BaseButton } from "components/ui/BaseButton/BaseButton"

export const PageHeaderTableSupplierForm: React.FC<
    PageHeaderTableSupplierFormPropsType
> = (props) => {
    const onClick: MenuProps["onClick"] = (e: any) => {
        props.handleClickExcel(e)
    }

    const items: MenuProps["items"] = [
        {
            label: "Выгрузить",
            key: "excelDownload",
            icon: <DownloadOutlined rev={undefined} />,
        },
        {
            label: (
                <Upload
                    accept={props.excelMimeTypes.toString()}
                    customRequest={props.uploadExcel}
                    beforeUpload={props.beforeUpload}
                    onChange={props.onChangeUpload}
                    showUploadList={false}
                >
                    Загрузить
                </Upload>
            ),
            key: "excelUpload",
            icon: <UploadOutlined rev={undefined} />,
        },
    ]

    let authServices = authorizedServices(props.user.roles)

    return (
        <PageHeader
            className="supplier-page-header PageHeaderTableSupplierForm"
            backIcon={false}
            title={<TitlePage title="Недопоставки" />}
            extra={
                <div
                    key="supplier-header-subtitle"
                    className="PageHeaderTableSupplierForm__container"
                >
                    <div className="PageHeaderTableSupplierForm__btns">
                        <ButtonIcon
                            title="Фильтры"
                            className="button-filter"
                            icon={<FilterIcon />}
                            onClick={() => {
                                props.setParametersVisible(true)
                            }}
                        />
                        <Dropdown menu={{ items, onClick }} trigger={["click"]}>
                            <ButtonIcon
                                title="Excel"
                                className="button-excel"
                                icon={<ExcelIcon />}
                            />
                        </Dropdown>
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
                                    key="manual"
                                    title="Инструкция"
                                    icon={<ManualIcon />}
                                    //   onClick={() => {
                                    //       props.refreshTableContent()
                                    //   }}
                                />
                            </a>
                        ) : null}
                    </div>
                    {authServices.has(Services.penaltyregistry) && (
                        <div className="PageHeaderTableSupplierForm__links">
                            <BaseButton
                                width={133}
                                key="penalty-info-href"
                                className="undersupply-penalty-info-href"
                                type="link"
                                to={
                                    authServices.get(Services.penaltyregistry)
                                        .path
                                }
                                text={
                                    authServices.get(Services.penaltyregistry)
                                        ?.title
                                }
                            />
                            <BaseButton
                                width={133}
                                key="undersupply-report-href"
                                className="undersupply-penalty-info-href"
                                type="link"
                                to={
                                    authServices.get(Services.undersupplyReport)
                                        .path
                                }
                                text={
                                    authServices.get(
                                        Services.outsourcingSheetCompletedReport
                                    )?.title
                                }
                            />
                        </div>
                    )}
                </div>
            }
        />
    )
}
