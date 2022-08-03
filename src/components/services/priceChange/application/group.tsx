import React from "react";
import {
  Button,
  Col,
  Form,
  InputNumber,
  Modal,
  Row,
  Select,
  Space,
  Spin,
  Table,
} from "antd";
import { IGroupProps, IValue, IGroupData } from "types";
import { ReactComponent as ButtonOkWhiteIcon } from "icons/button_ok_white.svg";
import { ReactComponent as ButtonCancelWhiteIcon } from "icons/button_cancel_white.svg";
import { CopyOutlined } from "@ant-design/icons";
import "./styles.css";

const { Option } = Select;
export const GroupComponent: React.FC<IGroupProps> = (props: IGroupProps) => {
  function getColumns() {
    const commonColumns = [
      {
        title: "Номенклатура",
        dataIndex: "name",
        align: "left",
      },
      {
        title: "Новая цена",
        // dataIndex: "name",
        align: "right",
        width: 120,
        render: (column: IGroupData, record: IGroupData, index: number) => {
          return (
            <Space size={1}>
              <Form.Item
                name={props.nameNewPrice(record.id)}
                style={{ marginRight: 0 }}
              >
                <InputNumber
                  min="0"
                  style={{ width: "100%" }}
                  onChange={(value: string) =>
                    props.onInputChange("price", [{index: index, value: value}])
                  }
                />
              </Form.Item>
              <Button
                title="Копировать значение"
                type="link"
                size="small"
                onClick={()=>props.copyPriceClick(record.id)}
                icon={<CopyOutlined />}
              />
            </Space>
          );
        },
      },
      {
        title: "Комментарий",
        dataIndex: "comment",
        className: "comment",
        align: "right",
        render: (comment: string, record: IGroupData, index: number) => {
          return (
            <Space size={1}>
              <span data-comment>{comment}</span>
              <Button
                title="Копировать комментарий"
                type="link"
                size="small"
                onClick={()=>props.copyCommentClick(record.id, comment)}
                icon={<CopyOutlined />}
              />
            </Space>
          );
        },
      },
    ];

    return commonColumns;
  }

  const columns = getColumns();

  return (
    <Modal
      className="modal"
      width="calc(50vw)"
      centered
      //   confirmLoading={true}
      keyboard={false}
      maskClosable={false}
      getContainer={false}
      title="Групповое заполнение заявки"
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
      <Spin size="large" spinning={props.loading}>
        <Form
          form={props.form}
          layout="inline"
          size="small"
          initialValues={{
            field: ["price", "comment"],
          }}
        >
          <Row style={{ width: "100%" }}>
            <Col flex={1}>
              <Form.Item
                name="field"
                label="Поле"
                rules={[{ required: true, message: "" }]}
              >
                <Select
                  mode="multiple"
                  maxTagCount="responsive"
                  placeholder="Выберите поля для заполнения"
                  optionFilterProp="children"
                  allowClear={true}
                >
                  <Option value="price">Новая цена</Option>
                  <Option value="comment">Комментарий</Option>
                </Select>
              </Form.Item>
            </Col>
            <Col flex={2}>
              <Form.Item
                name="region"
                labelCol={{ span: 5 }}
                style={{ marginRight: 0 }}
                label="Регион"
                rules={[{ required: true, message: "" }]}
              >
                <Select
                  mode="multiple"
                  maxTagCount="responsive"
                  placeholder="Выберите регионы для заполнения"
                  optionFilterProp="children"
                  allowClear={true}
                  filterOption={(
                    input: string,
                    option: { children: string } | undefined
                  ) =>
                    option
                      ? option.children
                          .toLowerCase()
                          .indexOf(input.toLowerCase()) >= 0
                      : false
                  }
                  onChange={(value: string | string[]) => {
                    //@ts-ignore
                    if (value.includes("all")) {
                      props.form.setFieldsValue({
                        region: props.regions.map((param: IValue) => param.id),
                      });
                    }
                  }}
                >
                  <Option value="all">Выбрать всё</Option>
                  {props.regions.map((param: IValue) => (
                    <Option key={param.id} value={param.id}>
                      {param.value}
                    </Option>
                  ))}
                </Select>
              </Form.Item>
            </Col>
          </Row>

          <Table
            id="group-table"
            style={{ width: "100%" }}
            // loading={props.loading}
            //@ts-ignore
            columns={columns}
            dataSource={props.data}
            rowKey="id"
            bordered
            size={"small"}
            pagination={false}
            // sticky={true}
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
            onRow={(record, rowIndex) => {
              return {
                onDoubleClick: (event) => {
                  if (
                    //@ts-ignore
                    !event.target.classList.contains("comment") ||
                    rowIndex === undefined
                  )
                    return false;
                  //@ts-ignore
                  const td = event.target.querySelector("[data-comment]");
                  props.openCommentModal(rowIndex, td.innerText);
                },
              };
            }}
          />
        </Form>
      </Spin>
    </Modal>
  );
};
