import { Button, Space, Tooltip, Upload } from "antd";
import "./style.css";
import { ReactComponent as FilterIcon } from "icons/filter.svg";
import { ReactComponent as RefreshIcon } from "icons/refresh.svg";
import { IPageHeaderOutsourcingComponentProps } from "types";
import { ReactComponent as ExcelIcon } from "icons/excel.svg";
import { ReactComponent as ManualIcon } from "icons/manual.svg";
import { PlusCircleOutlined } from "@ant-design/icons";
import {
  excelMimeTypes,
  beforeUploadExcel,
  onChangeUpload,
} from "containers/main/excel";
import { PageHeader } from "@ant-design/pro-layout";

export const PageHeaderOutsourcingForm: React.FC<
  IPageHeaderOutsourcingComponentProps
> = (props) => {
  return (
    <PageHeader
      className="outsourcing-page-header"
      backIcon={false}
      title="АУТСОРС"
      subTitle={[
        <Space key="outsourcing-header-subtitle">
          {"employees" === props.activeTab ? (
            <>
              <Button
                onClick={(e) => {
                  props.handleClickAddEmployee(e);
                }}
                icon={
                  <PlusCircleOutlined
                    style={{
                      color: "var(--COLOR_GREEN_BUTTON)",
                      fontSize: 15,
                      verticalAlign: "middle",
                    }}
                    rev={undefined}
                  />
                }
              >
                СОЗДАТЬ
              </Button>
              {/*  В 1с не готов метод */}
              {/* <Upload
                accept={excelMimeTypes.toString()}
                customRequest={props.uploadFileEmployees}
                beforeUpload={beforeUploadExcel}
                onChange={onChangeUpload}
                showUploadList={false}
              >
                <Button
                  key="upload"
                  title="Загрузить сотрудников из файла"
                  ghost={true}
                  shape="circle"
                  icon={<ExcelIcon />}
                />
              </Upload> */}
            </>
          ) : (
            ""
          )}
          {"pretensions" === props.activeTab ? (
            <>
              <Button
                onClick={(e) => {
                  props.handleClickAddPretension(e);
                }}
                icon={
                  <PlusCircleOutlined
                    rev={undefined}
                    style={{
                      color: "var(--COLOR_GREEN_BUTTON)",
                      fontSize: 15,
                      verticalAlign: "middle",
                    }}
                  />
                }
              >
                СОЗДАТЬ
              </Button>
            </>
          ) : (
            ""
          )}
          <Tooltip title="Фильтры" key="filter">
            <Button
              className={
                props.stateCommon.checkStores.length !==
                props.stateCommon.availableStores.length
                  ? "button-active"
                  : ""
              }
              icon={<FilterIcon />}
              ghost={true}
              shape="circle"
              onClick={() => {
                props.setParametersVisible(true);
              }}
            />
          </Tooltip>
          <Tooltip title="Обновить" key="refresh">
            <Button
              className="button-refresh"
              icon={<RefreshIcon />}
              ghost={true}
              shape="circle"
              onClick={() => {
                props.refreshTbls();
              }}
            />
          </Tooltip>
          {props.instruction ? (
            <Tooltip title="Инструкция" key="manual">
              <a
                key="instruction"
                download
                target="_blank"
                rel="noreferrer"
                href={props.instruction}
              >
                <Button icon={<ManualIcon />} ghost={true} shape="circle" />
              </a>
            </Tooltip>
          ) : (
            ""
          )}
        </Space>,
      ]}
    />
  );
};
