import { Dropdown } from "antd";
import { PageHeader } from "@ant-design/pro-layout";
import "./style.css";
import { IPageHeaderScheduleDeliveryForm } from "types";
import { ReactComponent as FilterIcon } from 'icons/btn-filter-icon.svg'
import { ReactComponent as ExcelIcon } from 'icons/btn-excel-icon.svg'
import { ReactComponent as RefreshIcon } from 'icons/btn-refresh-icon.svg'
import { ReactComponent as ManualIcon } from 'icons/btn-instruction-icon.svg'
import { ReactComponent as SettingIcon } from 'icons/btn-setting-icon.svg'
import { ReactComponent as PlusIcon } from 'icons/plus-icon.svg'
import {
  MinusOutlined,
  PlusOutlined,
} from "@ant-design/icons";
import type { MenuProps } from "antd";
import { TitlePage } from "components/ui/titlePage/titlePage";
import { ButtonIcon } from "components/ui/buttonIcon/buttonIcon";
import { ButtonDashed } from "components/ui/buttonDashed/buttonDashed";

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
          title={<TitlePage title="Поставка" />}
          subTitle={
              <div
                  className="PageHeaderScheduleDeliveryForm__headerContainer"
                  key="schedule-header-subtitle"
              >
                  {['conditions', 'applications'].includes(props.activeTab) ? (
                      <Dropdown
                          key="dropdown"
                          menu={{ items, onClick }}
                          trigger={['click']}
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
                              props.setParametersVisible(true)
                          }}
                      />
                      <ButtonIcon
                          key="refresh"
                          title="Обновить"
                          className="button-refresh"
                          icon={<RefreshIcon />}
                          onClick={() => {
                              props.refreshTbls()
                          }}
                      />
                      {['conditions', 'schedule'].includes(props.activeTab) ? (
                          <ButtonIcon
                              key="excel"
                              title="Выгрузить"
                              icon={<ExcelIcon />}
                              onClick={(e) => {
                                  props.handleClickExcel(e)
                              }}
                          />
                      ) : null}
                      {props.activeTab === 'conditions' ? (
                          <ButtonIcon
                              key="settings"
                              title="Настройки"
                              icon={<SettingIcon />}
                              onClick={() => {
                                  props.setSettingsVisible(true)
                              }}
                          />
                      ) : null}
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
                              />
                          </a>
                      ) : null}
                  </div>
              </div>
          }
      />
  )
};
