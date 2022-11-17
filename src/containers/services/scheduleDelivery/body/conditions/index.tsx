import { Fragment, useCallback, useEffect, useState } from "react";
import { IValue, ITableScheduleCondContainerProps } from "types";
import { TableScheduleConditions } from "components/services/scheduleDelivery/body/conditions";
import { getScrollPaginationTable } from "modules/utils";
import { IRootState } from "redux/reducers/state";
import { useSelector } from "react-redux";
import { scheduleDeliveryActions } from "redux/actions";
import Space from "antd/lib/space";
import { Button, Tooltip } from "antd";
import { COLOR_GREEN_BUTTON } from "const/constants";
import { EditOutlined } from "@ant-design/icons";
import { ReactComponent as CanselIcon } from "icons/cancel.svg";
import { scheduleDeliveryApi } from "api/scheduleDelivery/api";
import {
  IScheduleTableConditionsContent,
  ITableScheduleConditionsFilters,
} from "api/scheduleDelivery/types";
import { useAppDispatch } from "redux/store";

export const TableScheduleConditionsContainer: React.FC<
  ITableScheduleCondContainerProps
> = (props) => {
  const dispatch = useAppDispatch();
  const [scroll, setScroll] = useState(0);
  const stateCommon = useSelector((state: IRootState) => state.common);
  const stateSchedule = useSelector((state: IRootState) => state.schedule);
  const user = useSelector((state: IRootState) => state.user);
  const defaultFilters = {
    format: null,
    region: null,
    city: null,
    store: null,
    waresGroup: null,
    producer: null,
    sending: null,
  } as ITableScheduleConditionsFilters;

  const [tableConditionsFiltersValue, setTableConditionsFiltersValue] =
    useState(null as null | ITableScheduleConditionsFilters);
  const [collapsed, setCollapsed] = useState(true);

  const columnsAdd = [
    {
      title: "",
      dataIndex: "key",
      align: "center",
      fixed: "right",
      // width: 90,
      render: (text: string, record: IScheduleTableConditionsContent) => {
        return (
          <Fragment>
            <Space>
              {!record.isTemporarySchedule ? (
                <Tooltip title="Редактировать условия поставки" key={"edit"}>
                  <Button
                    className="button-action"
                    icon={<EditOutlined />}
                    style={{
                      backgroundColor: COLOR_GREEN_BUTTON,
                      color: "white",
                    }}
                    // ghost={true}
                    shape="circle"
                    onClick={() => {
                      props.editScheduleDelivery(record);
                    }}
                  />
                </Tooltip>
              ) : (
                ""
              )}
              <Tooltip title="Отключить график поставки" key={"cancel"}>
                <Button
                  className="button-action"
                  icon={<CanselIcon />}
                  style={{
                    backgroundColor: "#828282",
                    color: "white",
                  }}
                  // ghost={true}
                  shape="circle"
                  onClick={() => {
                    props.cancelScheduleDelivery(record);
                  }}
                />
              </Tooltip>
            </Space>
          </Fragment>
        );
      },
    },
  ];

  const {
    data: tableConditionsContent,
    refetch: refreshTableScheduleConditions,
    isFetching: loadingConditions,
  } = scheduleDeliveryApi.endpoints.getSheduleCondition.useQuery({
    login: user.login,
    supplierCode: user.currentSupplier.id,
    stores:
      stateCommon.checkStores.length !== stateCommon.availableStores.length
        ? stateCommon.checkStores.map((param: IValue) => param.id).join(",")
        : "None",
    temporaryOrRegular: stateSchedule.temporaryOrRegularSchedule,
  });

  useEffect(() => {
    setTableConditionsFiltersValue(null);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [user.currentSupplier.id]);

  useEffect(() => {
    if (stateSchedule.reloadConditions) {
      refreshTableScheduleConditions();
      dispatch(scheduleDeliveryActions.setReloadConditions(false));
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [stateSchedule.reloadConditions]);

  useEffect(() => {
    const scroll = getScrollPaginationTable(
      "conditions-div",
      "schedule-conditions-table"
    ).scroll;
    if (scroll) {
      setScroll(scroll);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [tableConditionsContent]);

  const onTableChange = (pagination: any, filters: any) => {
    setTableConditionsFiltersValue({
      format: filters.arrFormats,
      region: filters.arrRegions,
      city: filters.arrCities,
      store: filters.arrStores,
      waresGroup: filters.waresGroups,
      producer: filters.producers,
      sending: filters.sendingValue,
    });
  };

  const collapsedClick = useCallback(() => {
    setCollapsed(!collapsed);
  }, [collapsed]);

  return (
    <TableScheduleConditions
      id={"schedule-conditions-table"}
      tableContent={tableConditionsContent ? tableConditionsContent.data : []}
      loading={loadingConditions}
      scroll={scroll}
      tableConditionsFilters={
        tableConditionsContent ? tableConditionsContent.filter : defaultFilters
      }
      tableConditionsFiltersValue={tableConditionsFiltersValue}
      onTableChange={onTableChange}
      columnsAdd={columnsAdd}
      isPreview={false}
      collapsedClick={collapsedClick}
      collapsed={collapsed}
    />
  );
};
