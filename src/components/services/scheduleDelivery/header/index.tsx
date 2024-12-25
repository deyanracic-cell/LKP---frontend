import { Button, Dropdown, Space, Tooltip } from "antd";
import { PageHeader } from "@ant-design/pro-layout";
import "./style.css";
import { ReactComponent as FilterIcon } from "icons/filter.svg";
import { ReactComponent as RefreshIcon } from "icons/refresh.svg";
import { IPageHeaderScheduleDeliveryForm } from "types";
import { ReactComponent as ExcelIcon } from "icons/excel.svg";
import { ReactComponent as ManualIcon } from "icons/manual.svg";
import {
  SettingOutlined,
  MinusOutlined,
  PlusOutlined,
  PlusCircleOutlined,
} from "@ant-design/icons";
import type { MenuProps } from "antd";
import { TitlePage } from "components/ui/titlePage/titlePage";

export const PageHeaderScheduleDeliveryForm: React.FC<
  IPageHeaderScheduleDeliveryForm
> = (props) => {
  const onClick: MenuProps["onClick"] = ({ key }: { key: string }) => {
    props.handleClickAddConditions(key);
  };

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
  ];
  return (
      <PageHeader
          className="schedule-page-header"
          backIcon={false}
          // title="ПОСТАВКА"
          title={<TitlePage title="Поставка" />}
          subTitle={
              <Space size={'small'} key="schedule-header-subtitle">
                  {['conditions', 'applications'].includes(props.activeTab) ? (
                      <Dropdown
                          key="dropdown"
                          menu={{ items, onClick }}
                          trigger={['click']}
                      >
                          <Button
                              icon={
                                  <PlusCircleOutlined
                                      style={{
                                          color: 'var(--COLOR_GREEN_BUTTON)',
                                          fontSize: 15,
                                          verticalAlign: 'middle',
                                      }}
                                      rev={undefined}
                                  />
                              }
                          >
                              СОЗДАТЬ
                          </Button>
                      </Dropdown>
                  ) : null}
                  <Tooltip title="Фильтры" key="filter">
                      <Button
                          className={
                              props.stateCommon.checkStores.length !==
                              props.stateCommon.availableStores.length
                                  ? 'button-active'
                                  : ''
                          }
                          icon={<FilterIcon />}
                          ghost={true}
                          shape="circle"
                          onClick={() => {
                              props.setParametersVisible(true)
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
                              props.refreshTbls()
                          }}
                      />
                  </Tooltip>
                  {['conditions', 'schedule'].includes(props.activeTab) ? (
                      <Tooltip title="Выгрузить" key="excel">
                          <Button
                              className="button-excel"
                              icon={<ExcelIcon />}
                              ghost={true}
                              onClick={(e) => {
                                  props.handleClickExcel(e)
                              }}
                              shape="circle"
                          ></Button>
                      </Tooltip>
                  ) : null}
                  {props.activeTab === 'conditions' ? (
                      <Tooltip title="Настройки" key="settings">
                          <Button
                              icon={
                                  <SettingOutlined
                                      style={{
                                          color: 'var(--COLOR_PRIMARY_BUTTON)',
                                          fontSize: 21,
                                      }}
                                      rev={undefined}
                                  />
                              }
                              ghost={true}
                              shape="circle"
                              onClick={() => {
                                  props.setSettingsVisible(true)
                              }}
                          />
                      </Tooltip>
                  ) : null}
                  {props.instruction ? (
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
                  ) : null}
              </Space>
          }
      />
  )
};
