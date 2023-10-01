import "./style.css";
import { Button, Tooltip, DatePicker, Space } from "antd";
import { PageHeader } from "@ant-design/pro-layout";
import { DateFormat, PageHeaderReportSupplierFormPropsType } from "types";
import { SearchOutlined } from "@ant-design/icons";
import "dayjs/locale/ru";
import { ReactComponent as FilterIcon } from "icons/filter.svg";
import { ReactComponent as ManualIcon } from "icons/manual.svg";

export const PageHeaderReportSupplierForm: React.FC<
  PageHeaderReportSupplierFormPropsType
> = (props) => {
  const { RangePicker } = DatePicker;
  return (
    <PageHeader
      className="undersupplyrep-page-header"
      backIcon={false}
      title="УРОВЕНЬ СЕРВИСА"
      subTitle={
        <Space size={"small"} key="undersupplyrep-header-subtitle">
          <Tooltip title="Фильтры" key="filter">
            <Button
              icon={<FilterIcon />}
              ghost={true}
              shape="circle"
              onClick={() => {
                props.setParametersVisible(true);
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
          ) : null}
          <Tooltip title="Период" key="period">
            <RangePicker
              {...(props.startDate.dayjs && props.endDate.dayjs
                ? { defaultValue: [props.startDate.dayjs, props.endDate.dayjs] }
                : {})}
              format={DateFormat.toStringDDDot}
              onChange={props.datePickerOnChangeHandler}
            />
          </Tooltip>
          <Tooltip title="Поиск" key="search">
            <Button
              type="primary"
              icon={<SearchOutlined rev={undefined} />}
              onClick={() => {
                props.refreshTableContent();
              }}
            >
              Поиск
            </Button>
          </Tooltip>
        </Space>
      }
    />
  );
};
