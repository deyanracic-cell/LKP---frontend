import {
  Modal,
  Button,
  Tooltip,
  Select,
  Form,
  FormInstance,
  DatePicker,
} from "antd";
import { ReactComponent as ButtonOkIcon } from "icons/button_ok.svg";
import { ICommon, IPeriodString } from "types";
import { inputContainOption } from "modules/antd/utils";
import locale from "antd/es/date-picker/locale/ru_RU";
import { Spin } from "antd/lib";
import "./style.css";
import { IOutsourcingEmployeesTableRow } from "api/outsourcing/types";

const { Option } = Select;

interface Props {
    form: FormInstance<any>
    parametersVisible: boolean
    isLoadingEmployees: boolean
    listEmployees: IOutsourcingEmployeesTableRow[]
    setEmployeesValues: React.Dispatch<React.SetStateAction<string[]>>
    periodVisible: boolean
    setParametersVisible: (visible: boolean) => void
    applyParameters: () => void
    setDefaultParameters: () => void
    period: IPeriodString
    datePickerOnChangeHandler: (date: any, dateString: string[]) => void
    stateCommon: ICommon
    formatsParamsValue: any
    setFormatsParamsValue: (value: any) => void
    citiesParamsValue: any
    setCitiesParamsValue: (value: any) => void
    setCheckStoresValue: (value: any) => void
}

export const ModalParamsShopsComponent: React.FC<Props> = (props) => {
  return (
      <Modal
          forceRender
          className="modal"
          title={
              <div>
                  ФИЛЬТРЫ
                  <Tooltip title="Применить" key="ok">
                      <Button
                          className="button-ok"
                          icon={<ButtonOkIcon />}
                          ghost={true}
                          shape="circle"
                          onClick={() => {
                              props.applyParameters()
                              // props.setParametersVisible(false)
                          }}
                      />
                  </Tooltip>
              </div>
          }
          open={props.parametersVisible}
          onCancel={() => {
              // props.setParametersVisible(false)
              props.setDefaultParameters()
          }}
          footer={null}
      >
          <Form
              labelCol={{ span: 5 }}
              form={props.form}
              layout="horizontal"
              size="small"
              requiredMark
              // initialValues={{
              //   period: [dayjs(props.period.startDate, DateFormat.toStringDD), dayjs(props.period.endDate, DateFormat.toStringDD)],
              //   formats: props.formatsParamsValue
              //     ? props.formatsParamsValue
              //     : props.stateCommon.availableFormats.map((param) => param.id),
              //   cities: props.citiesParamsValue
              //     ? props.citiesParamsValue
              //     : props.stateCommon.availableCities.map((param) => param.id),
              // }}
          >
              <Spin
                  size={'small'}
                  spinning={
                      props.stateCommon.loadingAvailableStores ||
                      props.isLoadingEmployees
                  }
              >
                  {props.periodVisible ? (
                      <Form.Item name="period" label="Период">
                          <DatePicker.RangePicker
                              className="range-picker"
                              format="DD.MM.YYYY"
                              locale={locale}
                              // @ts-ignore
                              getPopupContainer={(trigger) =>
                                  trigger.parentElement
                              }
                              onChange={props.datePickerOnChangeHandler}
                          />
                      </Form.Item>
                  ) : (
                      ''
                  )}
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
                                  {param.id
                                      ? param.value
                                      : 'Формат не настроен'}
                              </Option>
                          ))}
                      </Select>
                  </Form.Item>
                  <Form.Item
                      name="cities"
                      label="Города"
                      rules={[{ required: true, message: '' }]}
                  >
                      <Select
                          mode="multiple"
                          maxTagCount="responsive"
                          placeholder="Укажите города"
                          optionFilterProp="children"
                          filterOption={(input: string, option: any) =>
                              inputContainOption(input, option)
                          }
                          onChange={(value: any) => {
                              props.setCitiesParamsValue(value)
                          }}
                          allowClear={true}
                      >
                          {props.stateCommon.availableCities.map((param) => (
                              <Option key={param.id} value={param.id}>
                                  {param.id ? param.value : 'Город неопределен'}
                              </Option>
                          ))}
                      </Select>
                  </Form.Item>
                  <Form.Item
                      name="stores"
                      label="Магазины"
                      rules={[{ required: true, message: '' }]}
                  >
                      <Select
                          mode="multiple"
                          maxTagCount="responsive"
                          placeholder="Укажите магазины"
                          optionFilterProp="children"
                          allowClear={true}
                          filterOption={(input: string, option: any) =>
                              inputContainOption(input, option)
                          }
                          onChange={(value: string | string[]) => {
                              if (value.includes('all')) {
                                  let fr = props.stateCommon.filterStores.map(
                                      (param) => param.id
                                  )
                                  props.setCheckStoresValue(fr)
                                  props.form.setFieldsValue({
                                      stores: fr,
                                  })
                              } else {
                                  props.setCheckStoresValue(value)
                              }
                          }}
                      >
                          <Option key="all" value="all">
                              Выбрать все
                          </Option>
                          {props.stateCommon.filterStores.map((param) => (
                              <Option key={param.id} value={param.id}>
                                  {param.value}
                              </Option>
                          ))}
                      </Select>
                  </Form.Item>
                  <Form.Item
                      name="employees"
                      label="Сотрудники"
                      // rules={[{ required: true, message: '' }]}
                  >
                      <Select
                          mode="multiple"
                          maxTagCount={0}
                          placeholder="Укажите сотрудников"
                          optionFilterProp="children"
                          allowClear={true}
                        //   value={props.listEmployees.map(
                        //       (employee) => employee.employeeGuid
                        //   )}
                          filterOption={(input: string, option: any) =>
                              inputContainOption(input, option)
                          }
                          onChange={(value: string[]) => {
                              if (value.includes('all')) {
                                  let fr = props.listEmployees.map(
                                      (employee) => employee.employeeGuid
                                  )
                                  props.setEmployeesValues(fr)
                                  props.form.setFieldsValue({
                                      employees: fr,
                                  })
                              } else {
                                  props.setEmployeesValues(value)
                              }
                          }}
                      >
                          <Option key="all" value="all">
                              Выбрать всех
                          </Option>
                          {props.listEmployees.map((param) => (
                              <Option
                                  key={param.employeeGuid}
                                  value={param.employeeGuid}
                              >
                                  {param.employee}
                              </Option>
                          ))}
                      </Select>
                  </Form.Item>
              </Spin>
          </Form>
      </Modal>
  )
};
