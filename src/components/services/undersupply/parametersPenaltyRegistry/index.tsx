import React from "react";
import { Modal, Button, Tooltip, DatePicker, Form, Select } from "antd";
import { ReactComponent as ButtonOkIcon } from "icons/button_ok.svg";
import "./style.css";
import locale from "antd/es/date-picker/locale/ru_RU";
import { DateFormat, IOptions, ParametersPenaltyRegistryFormPropsType } from "types";
import { inputContainOption } from 'modules/antd/utils'
const { Option } = Select


export const ParametersPenaltyRegistryForm: React.FC<
  ParametersPenaltyRegistryFormPropsType
> = (props) => {
  return (
      <Modal
          className="modal"
          title={
              <div>
                  ОТБОРЫ
                  <Tooltip title="Применить" key="ok">
                      <Button
                          className="button-ok"
                          icon={<ButtonOkIcon />}
                          ghost={true}
                          shape="circle"
                          onClick={() => {
                              props.applyParameters()
                              props.setParametersVisible(false)
                          }}
                      />
                  </Tooltip>
              </div>
          }
          open={props.parametersVisible}
          onCancel={() => {
              props.setParametersVisible(false)
              props.setDefaultParameters()
          }}
          footer={null}
      >
          <Form
              form={props.form}
              layout="horizontal"
              size="small"
              hideRequiredMark
              initialValues={{
                  period: [
                      props.period.startDate.dayjs,
                      props.period.endDate.dayjs,
                  ],
              }}
          >
              <Form.Item name="period" label="Период">
                  <DatePicker.RangePicker
                      className="range-picker"
                      format={DateFormat.toStringDDDot}
                      locale={locale}
                      // @ts-ignore
                      getPopupContainer={(trigger) => trigger.parentElement}
                      onChange={props.datePickerOnChangeHandler}
                  />
              </Form.Item>
              <Form.Item name="producers" label="Производители">
                  <Select
                      mode="multiple"
                      maxTagCount="responsive"
                      placeholder="Укажите производителей"
                      optionFilterProp="children"
                      filterOption={(input: string, option: any) =>
                          inputContainOption(input, option)
                      }
                      onChange={(value: any) => {
                          // props.setCitiesParamsValue(value)
                      }}
                      allowClear={true}
                  >
                      {props.stateCommon.availableProducers.map(
                          (param: IOptions) => (
                              <Option key={param.id} value={param.id}>
                                  {param.value}
                              </Option>
                          )
                      )}
                  </Select>
              </Form.Item>
              <Form.Item name="segments" label="Сегменты">
                  <Select
                      mode="multiple"
                      maxTagCount="responsive"
                      placeholder="Укажите сегменты"
                      optionFilterProp="children"
                      filterOption={(input: string, option: any) =>
                          inputContainOption(input, option)
                      }
                      onChange={(value: any) => {
                          // props.setCitiesParamsValue(value)
                      }}
                      allowClear={true}
                  >
                      {props.stateCommon.availableWaresGroups.map((param) => (
                          <Option key={param.id} value={param.id}>
                              {param.value}
                          </Option>
                      ))}
                  </Select>
              </Form.Item>
              <Form.Item
                  name="formats"
                  label="Форматы"
                  rules={[{ required: true, message: '' }]}
              >
                  <Select
                      mode="multiple"
                      maxTagCount="responsive"
                      placeholder="Укажите форматы"
                      optionFilterProp="children"
                      filterOption={(input: string, option: any) =>
                          inputContainOption(input, option)
                      }
                      onChange={(value: any) => {
                          props.setFormatsParamsValue(value)
                      }}
                      allowClear={true}
                  >
                      {props.stateCommon.availableFormats.map((param) => (
                          <Option key={param.id} value={param.id}>
                              {param.id ? param.value : 'Формат не настроен'}
                          </Option>
                      ))}
                  </Select>
              </Form.Item>

              <Form.Item
                  name="promo"
                  label="Промо"
                  rules={[
                      {
                          required: true,
                          message: 'Укажите промо',
                      },
                  ]}
              >
                  <Select
                      placeholder="Укажите промо"
                      onChange={(
                          value: string,
                          optionData: any
                          // {
                          //     key: string
                          //     value: string
                          //     children: string
                          // }
                      ) => {
                          // if ('children' in optionData) {
                          //     props.setNewStatus({
                          //         id: value,
                          //         value: optionData.children,
                          //     })
                          // }
                      }}
                  >
                      {/* {props.statusList.map((param) => (
                          <Option key={param.id} value={param.id}>
                              {param.value}
                          </Option>
                      ))} */}
                  </Select>
              </Form.Item>
              <Form.Item
                  name="status"
                  label="Статус"
                  rules={[
                      {
                          required: true,
                          message: 'Укажите статус',
                      },
                  ]}
              >
                  <Select
                      placeholder="Укажите статус"
                      onChange={(
                          value: string,
                          optionData: any
                          // {
                          //     key: string
                          //     value: string
                          //     children: string
                          // }
                      ) => {
                          // if ('children' in optionData) {
                          //     props.setNewStatus({
                          //         id: value,
                          //         value: optionData.children,
                          //     })
                          // }
                      }}
                  >
                      {/* {props.statusList.map((param) => (
                          <Option key={param.id} value={param.id}>
                              {param.value}
                          </Option>
                      ))} */}
                  </Select>
              </Form.Item>
          </Form>
      </Modal>
  )
};
