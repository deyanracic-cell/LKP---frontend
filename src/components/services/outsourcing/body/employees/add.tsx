import {
  Modal,
  Button,
  Tooltip,
  Select,
  Form,
  FormInstance,
  DatePicker,
  Spin,
  Space,
  Input,
} from "antd";
import { ICommon, IOutsourcingEmployeeAddComponentProps, IPeriod } from "types";
import { inputContainOption } from "modules/antd/utils";
import locale from "antd/es/date-picker/locale/ru_RU";
import TextArea from "antd/lib/input/TextArea";
import { ReactComponent as ButtonOkWhiteIcon } from "icons/button_ok_white.svg";
import { ReactComponent as ButtonCancelWhiteIcon } from "icons/button_cancel_white.svg";

const { Option } = Select;

export const OutsourcingEmployeeAddComponent: React.FC<
  IOutsourcingEmployeeAddComponentProps
> = (props) => {
  return (
    <Modal
      className="modal add-employee"
      width="700px"
      bodyStyle={{ overflowY: "auto" }}
      centered
      keyboard={false}
      maskClosable={false}
      getContainer={false}
      forceRender
      title={'Добавление сотрудника'}
      open={props.visible}
      onCancel={props.close}
      footer={
        <Space direction="horizontal" size={2}>
          <Button className="red" key={"close"} onClick={props.close}>
            <Space>
              <ButtonCancelWhiteIcon />
              Отмена
            </Space>
          </Button>
          <Button
            className="primary"
            disabled={props.loading}
            key={"save"}
            onClick={() => props.applyParameters()}
          >
            <Space>
              <ButtonOkWhiteIcon />
              Сохранить
            </Space>
          </Button>
        </Space>
      }
    >
      <Form
        labelCol={{ span: 7 }}
        form={props.form}
        layout="horizontal"
        size="small"
      >
        <Spin spinning={props.loading} delay={300}>
          <Form.Item
            name="name"
            label="Сотрудник"
            rules={[{ required: true, message: "" }]}
            // style={{ marginBottom: 0 }}
          >
            <Input />
          </Form.Item>
          <Form.Item
            name="city"
            label="Город"
            rules={[{ required: true, message: "" }]}
          >
            <Select
              placeholder="Укажите город"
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
            >
              {props.listCities.map((param) => (
                <Option key={param.id} value={param.id}>
                  {param.id ? param.value : "Город неопределен"}
                </Option>
              ))}
            </Select>
          </Form.Item>
          <Form.Item name="date" label="Применить график с">
            <DatePicker
              format="DD.MM.YYYY"
              size="small"
              style={{ width: "100%" }}
              locale={locale}
              // disabledDate={(currentDate: Moment) => {
              //   return disabledDate(currentDate, getFieldValue);
              // }}
            />
          </Form.Item>
        </Spin>
      </Form>
    </Modal>
  );
};
