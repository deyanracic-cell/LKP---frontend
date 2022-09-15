import React from "react";
import {
  Button,
  Form,
  Radio,
  Space,
  Spin,
  Table,
  Input,
  DatePicker,
  Switch,
  Tooltip,
  Upload,
  Row,
  Col,
  Popconfirm,
  Tabs,
} from "antd";
import { getColumnSearchProps, noWrapTitle } from "modules/utils";
import {
  actionStatus,
  IApplicationProps,
  IWaresLists,
  StatusApplication,
} from "types";
import { ReactComponent as ExcelIcon } from "icons/excel.svg";
import { ReactComponent as ButtonDeleteIcon } from "icons/delete.svg";
import locale from "antd/es/date-picker/locale/ru_RU";
import moment, { Moment } from "moment";
import {
  SendOutlined,
  InfoCircleOutlined,
  ReloadOutlined,
  CloseOutlined,
  CheckCircleOutlined,
  CopyOutlined,
  CheckOutlined,
} from "@ant-design/icons";
import "./styles.css";
import {
  beforeUploadExcel,
  excelMimeTypes,
  onChangeUpload,
} from "containers/main/excel";
import { ModalDraggable } from "containers/main/draggableModal";
import { AttachmentsContainer } from "containers/services/priceChange/application/attachments";

const { TabPane } = Tabs;

export const ApplicationComponent: React.FC<IApplicationProps> = (
  props: IApplicationProps
) => {
  function getColumns() {
    const commonColumns = [
      {
        title: "Группа прайса",
        dataIndex: "group",
        key: "group",
        align: "left",
        className: "min-width",
      },
      {
        title: "Номенклатура",
        children: [
          {
            title: (
              <Tooltip
                title="Показывать только активную номенклатуру"
                key="disabled"
              >
                <Space>
                  <Switch
                    defaultChecked={props.activeWares}
                    onChange={props.setActiveWares}
                  />
                  Активные
                </Space>
              </Tooltip>
            ),
            dataIndex: "activity",
            key: "activity",
            align: "center",
            width: 120,
            render: (activity: boolean) => {
              return activity ? (
                <CheckOutlined style={{ color: "green" }} />
              ) : (
                <ButtonDeleteIcon />
              );
            },
          },
          {
            title: noWrapTitle("Код"),
            dataIndex: "code",
            key: "code",
            align: "left",
            width: 100,
          },
          {
            title: noWrapTitle("Наименование"),
            dataIndex: "name",
            key: "name",
            align: "left",
            width: 120,
            render: (name: string, record: IWaresLists) => {
              return (
                <Button
                  type="link"
                  size="small"
                  title="История изменения цены"
                  style={{ padding: 0 }}
                  onClick={(event) => {
                    // If you don't want click extra trigger collapse, you can prevent this:
                    event.stopPropagation();
                    props.historyClick(record);
                  }}
                >
                  <Space>
                    {name}
                    {<InfoCircleOutlined />}
                  </Space>
                </Button>
              );
            },
          },
          {
            title: noWrapTitle("Производитель"),
            dataIndex: "producer",
            key: "producer",
            align: "left",
            width: 150,
          },
        ],

        ...getColumnSearchProps("", "по ШК/Артикулу", props.confirmSearch),
      },

      ...props.getColumnsAdd(props.regions, props.approvalPositions),
    ];

    return commonColumns;
  }

  const columns = getColumns();

  return (
    <ModalDraggable
      className="modal application-price-change"
      width="calc(90vw)"
      centered
      keyboard={false}
      maskClosable={false}
      getContainer={false}
      title={
        <Row
          gutter={24}
          align="middle"
          style={{ marginRight: 0, marginLeft: 0, width: "100%" }}
        >
          <Col style={{ paddingLeft: 0 }}>{props.titleApplication}</Col>

          {actionStatus
            .get(props.statusApplication.id as StatusApplication)
            ?.includes("upload") ? (
            <Col>
              <Upload
                accept={excelMimeTypes.toString()}
                customRequest={props.uploadExcel}
                beforeUpload={beforeUploadExcel}
                onChange={onChangeUpload}
                showUploadList={false}
              >
                <Button
                  disabled={props.loading}
                  key="upload"
                  title="Загрузить"
                  ghost={true}
                  shape="circle"
                  icon={<ExcelIcon />}
                />
              </Upload>
            </Col>
          ) : (
            ""
          )}
          {actionStatus
            .get(props.statusApplication.id as StatusApplication)
            ?.includes("download") ? (
            <Col>
              <Button
                disabled={props.loading}
                key="download"
                title="Выгрузить"
                ghost={true}
                shape="circle"
                icon={<ExcelIcon />}
                onClick={(e) => {
                  props.handleClickDownloadExcel();
                }}
              ></Button>
            </Col>
          ) : (
            ""
          )}
        </Row>
      }
      visible={props.visible}
      onCancel={props.closeModal}
      footer={
        <Row
          gutter={12}
          justify="end"
          style={{ marginRight: 0, marginLeft: 0, width: "100%" }}
        >
          <Col>
            <Button
              disabled={props.loading}
              className="red"
              onClick={props.closeModal}
              key="cancel"
              icon={<CloseOutlined />}
            >
              Отмена{" "}
            </Button>
          </Col>
          {actionStatus
            .get(props.statusApplication.id as StatusApplication)
            ?.includes("save") ? (
            <Col>
              <Button
                disabled={props.loading}
                className="green"
                key="save"
                icon={<CheckCircleOutlined />}
                onClick={() =>
                  props.applyParameters(StatusApplication.formation)
                }
              >
                Записать и закрыть
              </Button>
            </Col>
          ) : (
            ""
          )}
          {actionStatus
            .get(props.statusApplication.id as StatusApplication)
            ?.includes("formation") ? (
            <Col>
              <Button
                disabled={props.loading}
                className="primary"
                key="formation"
                icon={<CheckCircleOutlined />}
                onClick={() => props.applyParameters(StatusApplication.formed)}
              >
                Сформировать заявку
              </Button>
            </Col>
          ) : (
            ""
          )}
          {actionStatus
            .get(props.statusApplication.id as StatusApplication)
            ?.includes("cancelFormation") ? (
            <Col>
              <Button
                disabled={props.loading}
                key="cancelFormation"
                className="primary"
                icon={<CloseOutlined />}
                onClick={(e) => {
                  props.cancelFormationClick();
                }}
              >
                Отменить формирование заявки
              </Button>
            </Col>
          ) : (
            ""
          )}
          {actionStatus
            .get(props.statusApplication.id as StatusApplication)
            ?.includes("sendToApprove") ? (
            <Col>
              <Popconfirm
                title="Дальнейшее изменение заявки будет невозможно. Продолжить?"
                onConfirm={() => props.sendToApproveClick()}
                // okText="Yes"
              >
                <Button
                  disabled={props.loading}
                  key="sendToApprove"
                  className="primary"
                  icon={<SendOutlined />}
                >
                  Отправить на согласование
                </Button>
              </Popconfirm>
            </Col>
          ) : (
            ""
          )}
          {actionStatus
            .get(props.statusApplication.id as StatusApplication)
            ?.includes("reApprove") ? (
            <Col>
              <Popconfirm
                title="Отправить заявку на пересогласование?"
                onConfirm={() => props.reApproveClick()}
                // okText="Yes"
              >
                <Button
                  disabled={props.loading}
                  key="reApprove"
                  className="primary"
                  icon={<ReloadOutlined />}
                >
                  Пересогласовать
                </Button>
              </Popconfirm>
            </Col>
          ) : (
            ""
          )}
        </Row>
      }
    >
      <Spin spinning={props.loading} delay={300}>
        <Tabs defaultActiveKey="main">
          <TabPane tab="Основное" key="main">
            <Form
              // labelCol={{ span: 7 }}
              form={props.form}
              layout="inline"
              size="small"
              initialValues={{
                direction: props.directions[0]?.value,
              }}
            >
              <Row style={{ width: "100%" }}>
                <Col>
                  <Form.Item
                    name="direction"
                    label="Заявка в"
                    // labelCol={{ span: 7 }}
                    rules={[{ required: true, message: "" }]}
                  >
                    <Radio.Group
                      options={props.directions}
                      optionType="button"
                    />
                  </Form.Item>
                </Col>
                <Col>
                  <Form.Item
                    name="dateFrom"
                    label="Применить с"
                    // labelCol={{ span: 10 }}
                    // rules={[{ required: true, message: "" }]}
                    rules={[
                      { required: true, message: "" },
                      ({ getFieldValue }) => ({
                        validator(_, value) {
                          if (value < moment().startOf("day")) {
                            return Promise.reject(
                              new Error(
                                "Выберите дату применения больше текущей"
                              )
                            );
                          }
                        },
                      }),
                    ]}
                  >
                    <DatePicker
                      format="DD.MM.YYYY"
                      size="small"
                      locale={locale}
                      disabledDate={(currentDate: Moment) => {
                        return currentDate < moment().startOf("day");
                      }}
                    />
                  </Form.Item>
                </Col>
                <Col flex={"auto"}></Col>
                <Col>
                  <Form.Item
                    // name="status"
                    label="Статус заявки"
                    // labelCol={{ span: 13 }}
                  >
                    {props.statusApplication.value}
                  </Form.Item>
                </Col>
                {actionStatus
                  .get(props.statusApplication.id as StatusApplication)
                  ?.includes("group") ? (
                  <Col>
                    <Button
                      // className="green"
                      key="group"
                      icon={<CopyOutlined />}
                      onClick={() => props.groupClick()}
                    >
                      Групповое заполнение
                    </Button>
                  </Col>
                ) : (
                  ""
                )}
                {/* <Col>
                  <Button
                    // className="green"
                    key="search"
                    icon={<SearchOutlined />}
                    // onClick={() =>
                    //   props.groupClick()
                    // }
                  >
                    Поиск
                  </Button>
                </Col> */}
              </Row>
              {props.baseDocument?.id ? (
                <Row style={{ width: "100%", marginTop: 10 }}>
                  <Col>
                    <Form.Item
                      label="Основание"
                      // labelCol={{ span: 7 }}
                    >
                      {props.baseDocument.value}
                    </Form.Item>
                  </Col>
                </Row>
              ) : (
                ""
              )}
              <Table
                id="application-wares-table"
                // loading={props.loading}
                //@ts-ignore
                columns={columns}
                dataSource={props.data}
                rowKey="id"
                bordered
                size={"small"}
                pagination={false}
                sticky={true}
                scroll={{ x: "max-content", y: "calc(30vh)" }}
                rowClassName={() => "editable-row"}
                onRow={(record, rowIndex) => {
                  return {
                    onDoubleClick: (event) => {
                      if (
                        //@ts-ignore
                        !event.target.classList.contains("comment") ||
                        rowIndex === undefined ||
                        !actionStatus
                          .get(props.statusApplication.id as StatusApplication)
                          ?.includes("edit")
                      )
                        return false;
                      //@ts-ignore
                      const td = event.target.querySelector("[data-region]");
                      const regId = td.getAttribute("data-region");
                      props.openCommentModal(rowIndex, regId, td.innerText);
                    },
                  };
                }}
              />
              <Form.Item
                name="comment"
                label="Комментарий"
                // labelCol={{ span: 1 }}
                style={{ width: "100%" }}
                rules={[{ required: true, message: "" }]}
              >
                <Input />
              </Form.Item>
            </Form>
          </TabPane>
          {props.editApplicationId ? (
            <TabPane tab="Вложения" key="attachments">
              <AttachmentsContainer />
            </TabPane>
          ) : (
            ""
          )}
        </Tabs>
      </Spin>
    </ModalDraggable>
  );
};
