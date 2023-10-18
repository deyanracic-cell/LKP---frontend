import { Form, Input, Button, Checkbox, Space, Spin } from "antd";
import "./styles.css";

import type { ProFormInstance } from "@ant-design/pro-components";
import {
  ProFormDateRangePicker,
  ProFormDependency,
  ProFormDigit,
  ProFormSelect,
  ProFormText,
  StepsForm,
} from "@ant-design/pro-components";
import {
  UserOutlined,
  LockOutlined,
  EyeInvisibleOutlined,
  EyeTwoTone,
} from "@ant-design/icons";
import { CheckLogin, ILogin } from "types/handlers/ILogin";
import { IUser } from "types";
import { openNotification } from "modules/common";
import { NavLink } from "react-router-dom";
import { useRef } from "react";
import { registrationApi } from "api/registrartion/api";
import { IPartnerInfoByInnResponse } from "api/registrartion/types";

interface SignUpFormProps {
  checkLogin(values: CheckLogin): void;
  signIn(values: ILogin): void;
  searchInfoByInn(inn: string): void;
  user: IUser;
  formMapRef: React.MutableRefObject<React.MutableRefObject<any>[]>
  loading: boolean
  infoByInn:IPartnerInfoByInnResponse| undefined
}

export const SignUpForm: React.FC<SignUpFormProps> = (props) => {
  const onFinish = (values: any) => {
    if ("password" in values) {
      props.signIn(values);
    } else {
      props.checkLogin(values);
    }
  };

  const onFinishFailed = (errorInfo: any) => {
    openNotification(
      "error",
      "Авторизация",
      "Ошибка при авторизации: " + errorInfo
    );
  };
  // const formMapRef = useRef<
  //   React.MutableRefObject<ProFormInstance<any> | undefined>[]
  // >([]);
  const contractValues = [
    {
      value: 0,
      label: "Не заключен договор с Самбери/Раз-Два",
    },
    {
      value: 1,
      label: "Заключен договор с Самбери/Раз-Два",
    },
  ];
  const { data: typeValues, isFetching: loading } =
    registrationApi.endpoints.getPartnerTypes.useQuery();

  return (
    <div className="sign-up-form">
      <h3 className="main-label">Регистрация контрагента</h3>

      <StepsForm
        formMapRef={props.formMapRef}
        onFinish={(values) => {
          console.log(values);
          return Promise.resolve(true);
        }}
      >
        <Spin spinning={props.loading || loading}>
        <StepsForm.StepForm name="step1" title="Данные о компании">
          <ProFormSelect
            label="Тип компании"
            name={["jobInfo", "type"]}
            rules={[{ required: true }]}
            options={typeValues}
            params={undefined}
            debounceTime={undefined}
            request={undefined}
            valueEnum={undefined}
          />
          <ProFormSelect
            label="У вас уже есть действующий договор поставки с торговой сетью Самбери/Раз-Два?"
            name={["jobInfo", "contract"]}
            options={contractValues}
            rules={[{ required: true }]}
            params={undefined}
            debounceTime={undefined}
            request={undefined}
            valueEnum={undefined}
          />
          <ProFormDigit
            label="ИНН"
            name={"inn"}
            // width="md"
            rules={[
              {
                required: true,
                validator: (_, value: number | string) => {
                  // const [name, name1, name2] = value || [];
              // console.log(formMapRef.current.values())
                  value = value.toString();
                  if (/[^0-9]/.test(value)) {
                    return Promise.reject(
                      new Error("ИНН может состоять только из цифр")
                    );
                  }
                  if (value.length !== 10) {
                    // throw new Error("ИНН может состоять только из 10 цифр");
                    return Promise.reject(
                      new Error("ИНН может состоять только из 10 цифр")
                    );
                  }
                  var checkDigit = function (inn: any, coefficients: number[]) {
                    var n = 0;
                    for (var i in coefficients) {
                      n += coefficients[i] * inn[i];
                    }
                    return (n % 11) % 10;
                  };
                  var n10 = checkDigit(value, [2, 4, 10, 3, 5, 9, 4, 6, 8]);
                  if (n10 !== parseInt(value[9])) {
                    return Promise.reject(
                      new Error("Неправильное контрольное число")
                    );
                  }
                  props.searchInfoByInn(value)
                  return Promise.resolve();
                },
              },
            ]}
          />
          <ProFormText label="Наименование компании" name={'name'} />
          {/* <ProFormDependency name={["inn"]}>
            {({ inn }) => {
              console.log(formMapRef.current.values())
              return (
                <ProFormSelect
                  options={[
                    {
                      value: "chapter",
                      label: "It will take effect after stamping",
                    },
                  ]}
                  width="md"
                  name="useMode"
                  label={`The contract with "${inn}" agreed on the effective method`}
                  params={undefined}
                  request={undefined}
                  debounceTime={undefined}
                  valueEnum={undefined}
                />
              );
            }}
          </ProFormDependency> */}
        </StepsForm.StepForm>
        <StepsForm.StepForm name="step2" title={"Данные о пользователе"}>
          <ProFormText label="标题" name={["syncTableInfo", "title"]} />
        </StepsForm.StepForm>
        <StepsForm.StepForm name="step3" title={"Дополнительно"}>
          <ProFormText label="标题" name={["syncTableInfo", "title"]} />
        </StepsForm.StepForm>
        </Spin>
      </StepsForm>

      {/* <Form.Item>
        <Space>
          или
          <NavLink to={"/login"}>Авторизация</NavLink>
        </Space>
      </Form.Item> */}
    </div>
  );
};
