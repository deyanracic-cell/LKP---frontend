import { NavLink } from "react-router-dom";
import React from "react";
import "./style.css";
import { Button, Tooltip, Dropdown, Upload, Space } from "antd";
import { PageHeader } from "@ant-design/pro-layout";
// import { ReactComponent as FilterIcon } from "icons/filter.svg";
import { ReactComponent as FilterIcon } from 'icons/btn-filter-icon.svg'
import { ReactComponent as ExcelIcon } from 'icons/btn-excel-icon.svg'
import { ReactComponent as RefreshIcon } from 'icons/btn-refresh-icon.svg'

// import { ReactComponent as RefreshIcon } from "icons/refresh.svg";
// import { ReactComponent as ExcelIcon } from "icons/excel.svg";
import { ReactComponent as ManualIcon } from 'icons/btn-instruction-icon.svg'

// import { ReactComponent as ManualIcon } from "icons/manual.svg";
import { authorizedServices, Services } from "base/router";
import { PageHeaderTableSupplierFormPropsType } from "types";
import { DownloadOutlined, UploadOutlined } from "@ant-design/icons";
import type { MenuProps } from "antd";
import { TitlePage } from "components/ui/titlePage/titlePage";
import { ButtonIcon } from "components/ui/buttonIcon/buttonIcon";

export const PageHeaderTableSupplierForm: React.FC<
  PageHeaderTableSupplierFormPropsType
> = (props) => {
  const onClick: MenuProps["onClick"] = (e: any) => {
    props.handleClickExcel(e);
  };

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
  ];

  let authServices = authorizedServices(props.user.roles);

  return (
      <PageHeader
          className="supplier-page-header"
          backIcon={false}
          title={<TitlePage title="Недопоставки" />}
          subTitle={
              <Space size={'small'} key="supplier-header-subtitle">
                  {/* <Tooltip title="Фильтры" key="filter">
                      <Button
                          className="button-filter"
                          icon={<FilterIcon />}
                          ghost={true}
                          shape="circle"
                          onClick={() => {
                              props.setParametersVisible(true)
                          }}
                      />
                  </Tooltip> */}
                  <ButtonIcon
                      title="Фильтры"
                      key="filter"
                      className="button-filter"
                      icon={<FilterIcon />}
                      onClick={() => {
                          props.setParametersVisible(true)
                      }}
                  />
                  {/* <Tooltip title="Excel" key="excel">
                      <Dropdown menu={{ items, onClick }} trigger={['click']}>
                          <Button
                              className="button-excel"
                              icon={<ExcelIcon />}
                              ghost={true}
                              shape="circle"
                          ></Button>
                      </Dropdown>
                  </Tooltip> */}
                  <Dropdown menu={{ items, onClick }} trigger={['click']}>
                      <ButtonIcon
                          title="Excel"
                          key="excel"
                          className="button-excel"
                          icon={<ExcelIcon />}
                      />
                  </Dropdown>

                  {/* <Tooltip title="Обновить" key="refresh">
                      <Button
                          className="button-refresh"
                          icon={<RefreshIcon />}
                          ghost={true}
                          shape="circle"
                          onClick={() => {
                              props.refreshTableContent()
                          }}
                      />
                  </Tooltip> */}
                  <ButtonIcon
                      title="Обновить"
                      key="refresh"
                      className="button-refresh"
                      icon={<RefreshIcon />}
                      onClick={() => {
                          props.refreshTableContent()
                      }}
                  />
                  {props.instruction ? (
                      // <Tooltip title="Инструкция" key="manual">
                      //     <a
                      //         key="instruction"
                      //         download
                      //         target="_blank"
                      //         rel="noreferrer"
                      //         href={props.instruction}
                      //     >
                      //         <Button
                      //             icon={<ManualIcon />}
                      //             ghost={true}
                      //             shape="circle"
                      //         />
                      //     </a>
                      // </Tooltip>
                      <a
                          key="instruction"
                          download
                          target="_blank"
                          rel="noreferrer"
                          href={props.instruction}
                      >
                          <ButtonIcon
                              title="Инструкция"
                              key="manual"
                              icon={<ManualIcon />}
                              onClick={() => {
                                  props.refreshTableContent()
                              }}
                          />
                      </a>
                  ) : null}
              </Space>
          }
          extra={
              authServices.has(Services.penaltyregistry) ? (
                  [
                      <NavLink
                          key="penalty-info-href"
                          className="undersupply-penalty-info-href"
                          to={authServices.get(Services.penaltyregistry).path}
                      >
                          {authServices.get(Services.penaltyregistry).title}
                      </NavLink>,
                      <NavLink
                          key="undersupply-report-href"
                          className="undersupply-penalty-info-href"
                          to={authServices.get(Services.undersupplyReport).path}
                      >
                          Уровень сервиса
                      </NavLink>,
                  ]
              ) : (
                  <NavLink
                      key="undersupply-report-href"
                      className="undersupply-penalty-info-href"
                      to={authServices.get(Services.undersupplyReport).path}
                  >
                      Уровень сервиса
                  </NavLink>
              )
          }
      />
  )
};
