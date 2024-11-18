import { Checkbox, Col, Form, Input, Popover, Row, Spin, Tree, Typography } from "antd";
import "./styles.css";

import {
  ProForm,
  ProFormCheckbox,
  ProFormDependency,
  ProFormDigit,
  ProFormSelect,
  ProFormText,
  StepsForm,
} from "@ant-design/pro-components";
import { IUser } from "types";
import { registrationApi } from "api/registrartion/api";
import { IPartnerInfoByInnResponse } from "api/registrartion/types";
import Reaptcha from "reaptcha";
import environment from "config";
import React, { Key } from "react";
import { Tooltip } from "antd/lib";

interface SignUpFormProps {
  submitRegistration(values: any): Promise<boolean | void>;
  searchInfoByInn(inn: string): void;
  user: IUser;
  formMapRef: React.MutableRefObject<React.MutableRefObject<any>[]>;
  loading: boolean;
  setLoading(loading: boolean): any;
  infoByInn: IPartnerInfoByInnResponse | undefined;
  reCapthca: boolean;
  setReCapthca(reCapthca: boolean): any;
  captchaRef: React.LegacyRef<Reaptcha> | undefined;
}


export const SignUpForm: React.FC<SignUpFormProps> = (props) => {
  const { data: typeValues, isFetching: loadingTypeValues } =
    registrationApi.endpoints.getPartnerTypes.useQuery();
  const { data: waresGroup, isFetching: loadingWaresGroup } =
    registrationApi.endpoints.getWaresGroups.useQuery();
  console.log('waresGroup', waresGroup)
  const { data: services, isFetching: loadingServices } =
    registrationApi.endpoints.getServices.useQuery();

  const contractValues = [
      {
          value: 0,
          label: 'Не заключен договор с Самбери/Раз-Два',
      },
      {
          value: 1,
          label: 'Заключен договор с Самбери/Раз-Два',
      },
  ]

  const providerValues = [
      {
          value: 0,
          label: 'ООО «Тензор»',
      },
      {
          value: 1,
          label: 'АО «ПФ «СКБ Контур»',
      },
      {
          value: 2,
          label: 'АО «Калуга Астрал»',
      },
      {
          value: 3,
          label: 'ООО «Корус Консалтинг СНГ»»',
      },
      {
          value: 4,
          label: 'АО «НТЦ СТЭК»',
      },
      {
          value: 5,
          label: 'ООО «Такском»',
      },
  ]

  const electronicDocumentExchangeValues = [
      {
          value: 'yes',
          label: 'да',
      },
      {
          value: 'no',
          label: 'нет',
      },
  ]

  const renameButton = (key: Key | null, name: string) => {
    switch (key) {
      case "next":
        return "Далее";
      case "pre":
        return "Назад";
      case "submit":
        return "Зарегистрировать";
      default:
        return name;
    }
  };

  return (
      <div className="sign-up-form">
          <h3 className="main-label">Регистрация контрагента</h3>

          <Spin
              spinning={
                  props.loading ||
                  loadingTypeValues ||
                  loadingServices ||
                  loadingWaresGroup
              }
          >
              <StepsForm
                  formMapRef={props.formMapRef}
                  onFinish={(values) => {
                      return props.submitRegistration(values)
                      // return Promise.resolve(true);
                  }}
                  submitter={{
                      render: (_, dom) => {
                          // return <Flex style={{width: '100%'}} justify={'flex-end'}>{React.Children.map(dom, (child, i) =>
                          //   React.cloneElement(child, {
                          //     children: renameButton(child.key, child.props.children),
                          //   })
                          // )}</Flex>
                          return React.Children.map(dom, (child, i) =>
                              React.cloneElement(child, {
                                  children: renameButton(
                                      child.key,
                                      child.props.children
                                  ),
                              })
                          )
                      },
                  }}
              >
                  <StepsForm.StepForm name="step1" title="Данные о компании">
                      <ProFormSelect
                          label="Тип компании"
                          name={'type'}
                          rules={[{ required: true }]}
                          options={typeValues}
                          params={undefined}
                          debounceTime={undefined}
                          request={undefined}
                          valueEnum={undefined}
                      />
                      <ProFormSelect
                          label="У вас уже есть действующий договор поставки с торговой сетью Самбери/Раз-Два?"
                          name={'contract'}
                          options={contractValues}
                          rules={[{ required: true }]}
                          params={undefined}
                          debounceTime={undefined}
                          request={undefined}
                          valueEnum={undefined}
                      />
                      <ProFormDigit
                          label="ИНН"
                          name={'inn'}
                          // width="md"
                          rules={[
                              {
                                  required: true,
                                  validator: (_, value: number | string) => {
                                      // const [name, name1, name2] = value || [];
                                      // console.log(formMapRef.current.values())
                                      value = value.toString()
                                      if (/[^0-9]/.test(value)) {
                                          return Promise.reject(
                                              new Error(
                                                  'ИНН может состоять только из цифр'
                                              )
                                          )
                                      }
                                      if (value.length !== 10) {
                                          // throw new Error("ИНН может состоять только из 10 цифр");
                                          return Promise.reject(
                                              new Error(
                                                  'ИНН может состоять только из 10 цифр'
                                              )
                                          )
                                      }
                                      const checkDigit = function (
                                          inn: any,
                                          coefficients: number[]
                                      ) {
                                          let n = 0
                                          for (var i in coefficients) {
                                              n += coefficients[i] * inn[i]
                                          }
                                          return (n % 11) % 10
                                      }
                                      const n10 = checkDigit(
                                          value,
                                          [2, 4, 10, 3, 5, 9, 4, 6, 8]
                                      )
                                      if (n10 !== parseInt(value[9])) {
                                          return Promise.reject(
                                              new Error(
                                                  'Неправильное контрольное число'
                                              )
                                          )
                                      }
                                      props.searchInfoByInn(value)
                                      return Promise.resolve()
                                  },
                              },
                          ]}
                      />
                      <ProFormText
                          label="Наименование компании"
                          name={'name'}
                          rules={[{ required: true }]}
                      />
                      <ProFormText
                          label="Адрес компании"
                          name={'address'}
                          rules={[{ required: true }]}
                      />
                  </StepsForm.StepForm>

                  <StepsForm.StepForm
                      name="step2"
                      title={'Данные о пользователе'}
                  >
                      <ProFormText
                          label="Должность"
                          name={'job'}
                          rules={[{ required: true }]}
                      />
                      <ProForm.Group key="user">
                          <ProFormText
                              label="Фамилия"
                              name={'lastname'}
                              rules={[{ required: true }]}
                          />
                          <ProFormText
                              label="Имя"
                              name={'firstname'}
                              rules={[{ required: true }]}
                          />
                          <ProFormText label="Отчество" name={'surname'} />
                      </ProForm.Group>
                      <ProFormText
                          label="Телефон (работа)"
                          name={'phone'}
                          rules={[{ required: true }]}
                      />
                      <ProFormText
                          label="Email"
                          name={'email'}
                          fieldProps={{
                              defaultValue: '',
                              autoComplete: 'off/username',
                          }}
                          rules={[
                              { required: true },
                              {
                                  type: 'email',
                                  message:
                                      'Пожалуйста, ведите корректный E-mail!',
                              },
                          ]}
                      />
                      <Form.Item hidden>
                          {/* не знаю как, но это выключило автозаполнение паролей и email */}
                          <Input.Password
                              autoComplete="new-password"
                              hidden
                              type="hidden"
                          ></Input.Password>
                      </Form.Item>

                      <ProForm.Group key="password">
                          <ProFormText.Password
                              name="password"
                              label="Пароль"
                              width={'md'}
                              fieldProps={{
                                  defaultValue: '',
                                  autoComplete: 'off/current-password',
                              }}
                              hasFeedback
                              rules={[
                                  {
                                      required: true,
                                      validator: (_, value: string) => {
                                          const reg = /^[aA-zZ0-9]+$/
                                          if (!reg.test(value)) {
                                              return Promise.resolve()
                                          }
                                          return Promise.reject(
                                              new Error(
                                                  'Слишком простой пароль'
                                              )
                                          )
                                      },
                                  },
                              ]}
                          />
                          <ProFormDependency name={['password']}>
                              {({ password }) => {
                                  return (
                                      <ProFormText.Password
                                          name="confirmpassword"
                                          fieldProps={{
                                              defaultValue: '',
                                              autoComplete: 'off/new-password',
                                          }}
                                          width={'md'}
                                          hasFeedback
                                          label="Подтверждение пароля"
                                          rules={[
                                              {
                                                  required: true,
                                                  validator: (
                                                      _,
                                                      value: string
                                                  ) => {
                                                      if (
                                                          !value ||
                                                          password === value
                                                      ) {
                                                          return Promise.resolve()
                                                      }
                                                      return Promise.reject(
                                                          new Error(
                                                              'Пароли не совпадают!'
                                                          )
                                                      )
                                                  },
                                              },
                                          ]}
                                      />
                                  )
                              }}
                          </ProFormDependency>
                      </ProForm.Group>
                  </StepsForm.StepForm>
                  <StepsForm.StepForm name="step3" title={'Дополнительно'}>
                      <ProForm.Item
                          name="waresGroup"
                          label="Группы товаров поставщика"
                          valuePropName="checkedKeys"
                          trigger="onCheck"
                          rules={[
                              {
                                  required: true,
                                  message:
                                      'Пожалуйста, выберите группы товаров',
                              },
                          ]}
                      >
                          {waresGroup?.options ? (
                              <Tree
                                  checkable
                                  defaultExpandAll={true}
                                  treeData={waresGroup?.options}
                              />
                          ) : (
                              <></>
                          )}
                      </ProForm.Item>
                      <ProForm.Item
                          name="services"
                          label="Планирую работать в следующих сервисах ЛКП"
                          rules={[
                              {
                                  required: true,
                                  message: 'Пожалуйста, укажите сервисы',
                              },
                          ]}
                      >
                          <Checkbox.Group style={{ width: '100%' }}>
                              <Row>
                                  {services?.map((o) => (
                                      <Col key={o.value} span={12}>
                                          <Checkbox value={o.value}>
                                              {o.label}
                                          </Checkbox>
                                      </Col>
                                  ))}
                              </Row>
                          </Checkbox.Group>
                      </ProForm.Item>
                      <ProFormSelect
                          label="Возможность электронного обмена документами в системе EDI"
                          name={'electronic-document-exchange'}
                          options={electronicDocumentExchangeValues}
                          rules={[{ required: true }]}
                          params={undefined}
                          debounceTime={undefined}
                          request={undefined}
                          valueEnum={undefined}
                      />
                      <Typography.Title level={5}>
                          Часть 2. Технические условия сотрудничества
                      </Typography.Title>
                      <Typography.Text>
                          Если вы выберите типовые условия сотрудничества, вам
                          будет предложено заключить типовой договор поставки с
                          возможностью его подписания в ЭДО в течение 3 рабочих
                          дней. При этом некоторые поля Анкеты будут скрыты от
                          выбора. Если вы откажетесь от типовых условий
                          сотрудничества, то в Анкете будут доступны разные
                          варианты условий, но срок согласования может составить
                          не менее 10 рабочих дней в зависимости от переговоров
                          и наличия протоколов разногласий
                      </Typography.Text>
                      <ProFormSelect
                          label="Провайдер EDI/ЭДО"
                          name={'provider'}
                          options={providerValues}
                          rules={[{ required: true }]}
                          params={undefined}
                          debounceTime={undefined}
                          request={undefined}
                          valueEnum={undefined}
                      />

                      <ProFormText
                          label={
                              <Tooltip title="ID контрагента можно скопировать из системы Контур.Диадок, СБИС или других провайдеров">
                                  ID в системе ЭДО
                              </Tooltip>
                          }
                          name={'id-edo'}
                          rules={[{ required: true }]}
                      />

                      <ProFormCheckbox
                          name="agreement"
                          rules={[
                              {
                                  required: true,
                                  message:
                                      'Пожалуйста, примите соглашение о обработке персональных данных',
                              },
                          ]}
                      >
                          При размещении (вводе) своих персональных данных на
                          Интернет-сайте lkp-new.samberi.com и нажатии на кнопку
                          "Регистрация" я даю своё СОГЛАСИЕ на обработку своих
                          персональных данных, указанных в настоящей Анкете, и
                          подтверждаю, что даю такое согласие, действуя в своей
                          воле и своем интересе
                      </ProFormCheckbox>
                      {/* <ProForm.Item
              name="agreement"
              label=""
              rules={[
                {
                  required: true,
                  message:
                    "Пожалуйста, примите соглашение о обработке персональных данных",
                },
              ]}
            >
              <Checkbox value={"agree"}>
                При размещении (вводе) своих персональных данных на
                Интернет-сайте lkp-new.samberi.com и нажатии на кнопку
                "Регистрация" я даю своё СОГЛАСИЕ на обработку своих
                персональных данных, указанных в настоящей Анкете, и
                подтверждаю, что даю такое согласие, действуя в своей воле и
                своем интересе
              </Checkbox>
            </ProForm.Item> */}

                      <div className="captcha">
                          <Reaptcha
                              ref={props.captchaRef}
                              sitekey={environment.default.SITE_KEY}
                              onVerify={() => props.setReCapthca(true)}
                              onRender={() => props.setLoading(false)}
                              // size="invisible"
                          />
                      </div>
                  </StepsForm.StepForm>
              </StepsForm>
          </Spin>

          {/* <Form.Item>
        <Space>
          или
          <NavLink to={"/login"}>Авторизация</NavLink>
        </Space>
      </Form.Item> */}
      </div>
  )
};

 const waresGroup = {
     options: [
         {
             title: 'АЛКОГОЛЬНАЯ И ТАБАЧНАЯ ПРОДУКЦИЯ',
             key: 8,
             children: [
                 {
                     title: 'ВИНО',
                     key: '6da1c9a4-1dde-4441-a25b-7f88cb4ef84a',
                 },
                 {
                     title: 'ПИВО, СЛАБОАЛКОГОЛЬ',
                     key: '3af1b104-52d5-40cb-bf54-9909a18beb97',
                 },
             ],
         },
         {
             title: 'НАПИТКИ БЕЗАЛКОГОЛЬНЫЕ',
             key: 9,
             children: [
                 {
                     title: 'ВОДА, НАПИТКИ БЕЗАЛКОГОЛЬНЫЕ',
                     key: '8d7d5b8a-5e7d-45ce-9fa9-58cb86e8ba0c',
                 },
             ],
         },
     ],
     result: [
         {
             id: null,
             groupId: '6da1c9a4-1dde-4441-a25b-7f88cb4ef84a',
             groupName: 'ВИНО',
             groupCode: 100562,
             paymentDeferment: 40,
             waresType: 'FOOD',
             groupTypeId: 8,
             groupTypeName: 'АЛКОГОЛЬНАЯ И ТАБАЧНАЯ ПРОДУКЦИЯ',
             mercury: false,
             segments: ['260'],
         },
         {
             id: null,
             groupId: '8d7d5b8a-5e7d-45ce-9fa9-58cb86e8ba0c',
             groupName: 'ВОДА, НАПИТКИ БЕЗАЛКОГОЛЬНЫЕ',
             groupCode: 100563,
             paymentDeferment: 40,
             waresType: 'FOOD',
             groupTypeId: 9,
             groupTypeName: 'НАПИТКИ БЕЗАЛКОГОЛЬНЫЕ',
             mercury: false,
             segments: ['265'],
         },
         
     ],
 }