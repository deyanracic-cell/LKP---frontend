import React from "react";
import { Button, Modal, Space, Table } from "antd";
import { IGroupCopyProps } from "types";
import { ReactComponent as ButtonOkWhiteIcon } from "icons/button_ok_white.svg";
import { ReactComponent as ButtonCancelWhiteIcon } from "icons/button_cancel_white.svg";
import "./styles.css";

export const GroupCopyComponent: React.FC<IGroupCopyProps> = (
  props: IGroupCopyProps
) => {
  function getColumns() {
    const commonColumns = [
      {
        title: "Номенклатура",
        dataIndex: "name",
        align: "left",
      },
    ];

    return commonColumns;
  }

  const columns = getColumns();

  return (
    <Modal
      className="modal"
      width="400px"
      centered
      keyboard={false}
      maskClosable={false}
      getContainer={false}
      title={
        "Копирование " +
        (props.copyParams.field === "comment" ? "комментария" : "цены") +
        ": '" +
        props.copyParams.value +
        "'"
      }
      visible={props.visible}
      onCancel={props.closeModal}
      footer={
        <Space>
          <Button className="red" onClick={props.closeModal} key="cancel">
            <Space>
              <ButtonCancelWhiteIcon />
              Отмена
            </Space>
          </Button>

          <Button
            className="green"
            key="save"
            onClick={() => props.applyParameters()}
          >
            <Space>
              <ButtonOkWhiteIcon />
              Заполнить
            </Space>
          </Button>
        </Space>
      }
    >
      <Table
        id="group-table"
        style={{ width: "100%" }}
        //@ts-ignore
        columns={columns}
        dataSource={props.data}
        rowKey="id"
        bordered
        size={"small"}
        pagination={false}
        scroll={{ x: "max-content" }}
        rowSelection={{
          type: "checkbox",
          selectedRowKeys: props.selectedRowKeys,
          onChange: (selectedRowKeys, selectedRows) => {
            props.setSelectedRowKeys(selectedRowKeys);
          },
          getCheckboxProps: (record) => ({
            name: record.name,
          }),
        }}
      />
    </Modal>
  );
};
