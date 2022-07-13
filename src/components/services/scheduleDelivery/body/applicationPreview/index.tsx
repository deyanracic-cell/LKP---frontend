import { Modal } from "antd";
import { ITableScheduleConditionsPreviewFormProps } from "types";
import { TableScheduleConditions } from "../conditions";
import { useCallback, useState } from "react";

export const TableScheduleConditionsPreview: React.FC<
  ITableScheduleConditionsPreviewFormProps
> = (props) => {
  const [collapsed, setCollapsed] = useState(true);

  const collapsedClick = useCallback(() => {
    setCollapsed(!collapsed);
  }, [collapsed]);

  return (
    <Modal
      className="modal preview-application"
      width="80%"
      bodyStyle={{ overflowY: "auto" }}
      centered
      keyboard={false}
      maskClosable={false}
      getContainer={false}
      title="Предварительный просмотр графиков"
      visible={props.visible}
      onCancel={props.closeModal}
      footer={null}
    >
      <TableScheduleConditions
        id="schedule-conditions-preview-table"
        loading={props.loading}
        tableContent={props.tableContent}
        scroll={"calc(50vh)"}
        tableConditionsFilters={props.tableConditionsFilters}
        onTableChange={props.onTableChange}
        tableConditionsFiltersValue={props.tableConditionsFiltersValue}
        columnsAdd={[]}
        isPreview={true}
        collapsedClick={collapsedClick}
        collapsed={collapsed}
      />
    </Modal>
  );
};
