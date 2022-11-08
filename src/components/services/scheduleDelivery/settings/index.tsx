import {
  Modal,
  Button,
  Tooltip,
  Form,
  Space,
  Switch,
  Spin,
  Input,
  Select,
} from "antd";
import { ReactComponent as ButtonOkIcon } from "icons/button_ok.svg";
import "./style.css";
import { ISettingsScheduleDeliveryFormProps } from "types";
const { Option } = Select;
export const SettingsScheduleDeliveryForm: React.FC<
  ISettingsScheduleDeliveryFormProps
> = (props: ISettingsScheduleDeliveryFormProps) => {
  return (
    <Modal
      className="modal"
      forceRender
      width={400}
      title={
        <Space>
          НАСТРОЙКИ
          <Tooltip title="Применить" key="ok">
            <Button
              className="button-ok"
              icon={<ButtonOkIcon />}
              ghost={true}
              shape="circle"
              onClick={() => {
                props.applyParameters();
              }}
            />
          </Tooltip>
        </Space>
      }
      open={props.settingsVisible}
      onCancel={() => {
        props.setDefaultParameters();
        props.setSettingsVisible(false);
      }}
      footer={null}
    >
      <Spin size="large" spinning={props.loading}>
        <Form
          labelCol={{ span: 12 }}
          initialValues={{ temporaryOrRegular: "None" }}
          form={props.form}
          layout="horizontal"
          size="large"
          hideRequiredMark
          labelAlign="left"
          labelWrap
          wrapperCol={{
            flex: 1,
          }}
        >
          <Form.Item
            noStyle
            shouldUpdate={(prevValues, currentValues) =>
              prevValues.crashByCity !== currentValues.crashByCity
            }
          >
            {({ getFieldValue }) => (
              <Form.Item
                name="crashByRegion"
                label="Разбивать условия по регионам"
                rules={[{ required: true, message: "" }]}
                valuePropName="checked"
                colon={false}
              >
                <Switch
                  className="switch-crash"
                  disabled={getFieldValue("crashByCity") ? true : false}
                />
              </Form.Item>
            )}
          </Form.Item>

          <Form.Item
            noStyle
            shouldUpdate={(prevValues, currentValues) =>
              prevValues.crashByRegion !== currentValues.crashByRegion
            }
          >
            {({ getFieldValue }) => (
              <Form.Item
                name="crashByCity"
                label="Разбивать условия по городам"
                rules={[{ required: true, message: "" }]}
                valuePropName="checked"
                colon={false}
              >
                <Switch
                  className="switch-crash"
                  disabled={getFieldValue("crashByRegion") ? true : false}
                />
              </Form.Item>
            )}
          </Form.Item>
          <Form.Item
            name="temporaryOrRegular"
            label="Отображать"
            rules={[{ required: true, message: "" }]}
            // valuePropName="checked"
            colon={false}
          >
            <Select size="small">
              <Option key="None" value="None">
                Все графики
              </Option>
              <Option key="regular" value="R">
                Только постоянные
              </Option>
              <Option key="temporary" value="T">
                Только временные
              </Option>
            </Select>
          </Form.Item>
        </Form>
      </Spin>
    </Modal>
  );
};
