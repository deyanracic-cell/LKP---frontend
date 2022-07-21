import React from "react";
import {
  Button,
  ConfigProvider,
  Form,
  Modal,
  Radio,
  Space,
  Spin,
  Table,
  Input,
  DatePicker,
  Switch,
  Tooltip,
  Upload,
} from "antd";
import ruRU from "antd/lib/locale-provider/ru_RU";
import { noWrapTitle } from "modules/utils";
import {
  IApplicationProps,
  IWaresLists,
  StatusApplication,
  StatusApplicationText,
} from "types";
import { ReactComponent as ButtonOkWhiteIcon } from "icons/button_ok_white.svg";
import { ReactComponent as ButtonCancelWhiteIcon } from "icons/button_cancel_white.svg";
import { ReactComponent as ExcelIcon } from "icons/excel.svg";
import { ReactComponent as ButtonDeleteIcon } from "icons/delete.svg";
import { CheckOutlined } from "@ant-design/icons";
import locale from "antd/es/date-picker/locale/ru_RU";
import moment, { Moment } from "moment";
import { HistoryOutlined, SendOutlined, InfoCircleOutlined } from "@ant-design/icons";
import "./styles.css";
import { excelMimeTypes } from "containers/main/excel";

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
             return <Button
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
      },

      ...props.getColumnsAdd(props.regions, props.approvalPositions),
    ];

    return commonColumns;
  }

  const columns = getColumns();

  return (
    <Modal
      className="modal application-price-change"
      width="calc(90vw)"
      centered
      keyboard={false}
      maskClosable={false}
      getContainer={false}
      title={props.titleApplication}
      visible={props.visible}
      onCancel={props.closeModal}
      footer={
        <div>
          <Button className="red" onClick={props.closeModal} key="cancel">
            <Space>
              <ButtonCancelWhiteIcon />
              Отмена
            </Space>
          </Button>

          <Button
            className="green"
            key="save"
            onClick={() => props.applyParameters(StatusApplication.formation)}
          >
            <Space>
              <ButtonOkWhiteIcon />
              Записать и закрыть
            </Space>
          </Button>

          <Button
            className="primary"
            key="form"
            onClick={() => props.applyParameters(StatusApplication.formed)}
          >
            <Space>
              <ButtonOkWhiteIcon />
              Сформировать заявку
            </Space>
          </Button>
        </div>
      }
    >
      <Spin spinning={props.loading} delay={300}>
        <Form
          labelCol={{ span: 7 }}
          form={props.form}
          layout="inline"
          size="small"
          initialValues={{
            format: props.formats[0]?.value,
            status: StatusApplicationText.formation,
          }}
        >
          <Form.Item
            name="format"
            label="Заявка в"
            labelCol={{ span: 7 }}
            rules={[{ required: true, message: "" }]}
          >
            <Radio.Group options={props.formats} optionType="button" />
          </Form.Item>
          {/* <Form.Item
                        label="Прайс-лист"
                        labelCol={{ span: 10 }}
                    >
                        <Input value={props.waresGroup} readOnly/>
                    </Form.Item> */}
          <Form.Item
            name="dateFrom"
            label="Применить с"
            labelCol={{ span: 10 }}
            rules={[{ required: true, message: "" }]}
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
          <Form.Item
            name="status"
            label="Статус заявки"
            labelCol={{ span: 13 }}
          >
            <Input readOnly />
          </Form.Item>
          {/* <Form.Item>
            <Button
              // className="primary"
              key="history"
              onClick={() => props.historyClick()}
            >
              <Space>
                <HistoryOutlined />
                История изменения цены
              </Space>
            </Button>
          </Form.Item> */}
          <Form.Item>
            <Button key="load">
              <Upload
                accept={excelMimeTypes.toString()}
                customRequest={props.uploadExcel}
                beforeUpload={props.beforeUpload}
                onChange={props.onChangeUpload}
                showUploadList={false}
              >
                <Space>
                  <ExcelIcon
                    style={{ verticalAlign: "text-bottom", height: 17 }}
                  />
                  Загрузить
                </Space>
              </Upload>
            </Button>
          </Form.Item>
          <Form.Item>
            <Button
              key="download"
              onClick={(e) => {
                props.handleClickDownloadExcel();
              }}
            >
            <Space>
              <ExcelIcon
                    style={{ verticalAlign: "text-bottom", height: 17 }} />
              Выгрузить
            </Space>
              
            </Button>
            
            <Button
              key="ref"
              hidden={true}
              download
              href="# top"
              id="applicationDownloadExcel"
            ></Button>
          </Form.Item>
          <Form.Item>
            <Button
              key="cancelFormation"
              onClick={(e) => {
                props.cancelFormationClick();
              }}
            >
              Отменить формирование заявки            
            </Button>
          </Form.Item>
          <Form.Item>
            <Button
              key="sendToApprove"
              onClick={(e) => {
                props.sendToApproveClick();
              }}
            >
            <Space>
              <SendOutlined />
              Отправить на согласование
            </Space>              
            </Button>
          </Form.Item>
          <Form.Item>
            <Button
              key="reApprove"
              onClick={(e) => {
                props.reApproveClick();
              }}
            >
              Пересогласовать          
            </Button>
          </Form.Item>
          <ConfigProvider locale={ruRU}>
            <Table
              id="application-wares-table"
              loading={props.loading}
              //@ts-ignore
              columns={columns}
              dataSource={props.data}
              rowKey="id"
              bordered
              size={"small"}
              pagination={false}
              sticky={true}
              scroll={{ x: "max-content" }}
              // rowClassName={(record, index) =>
              //   props.applicationWaresSelected === record.id
              //     ? "ant-table-row-selected"
              //     : ""
              // }
              onRow={(record, rowIndex) => {
                return {
                  // onClick: (event) => {
                  //   props.rowOnClick(record);
                  // },
                  onDoubleClick: (event) => {
                    //@ts-ignore
                    if (!event.target.classList.contains("comment") ||
                      rowIndex === undefined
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
          </ConfigProvider>
          <Form.Item
            name="comment"
            label="Комментарий"
            labelCol={{ span: 10 }}
            style={{ width: "100%" }}
            rules={[{ required: true, message: "" }]}
          >
            <Input />
          </Form.Item>
        </Form>
      </Spin>
    </Modal>
  );
};
