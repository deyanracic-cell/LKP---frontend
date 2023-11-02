import {
  AutoComplete,
  Button,
  Checkbox,
  Col,
  Flex,
  Form,
  Input,
  Row,
  Space,
  Spin,
  Table,
  Typography,
} from "antd";
import { MinusCircleOutlined, PlusOutlined } from "@ant-design/icons";
import "./styles.css";

import {
  PageHeader,
  ProCard,
  ProForm,
  ProFormCheckbox,
  ProFormDatePicker,
  ProFormDateRangePicker,
  ProFormDependency,
  ProFormDigit,
  ProFormGroup,
  ProFormList,
  ProFormSelect,
  ProFormText,
  StepsForm,
} from "@ant-design/pro-components";
import {
  ContragentContactTableData,
  FromSupplierComponentProps,
  IUser,
} from "types";
import { registrationApi } from "api/registrartion/api";
import { IPartnerInfoByInnResponse } from "api/registrartion/types";
import Reaptcha from "reaptcha";
import environment from "config";
import React, { Key } from "react";
import { formSupplierApi } from "api/formSupplier/api";
import { AnyObject } from "antd/es/_util/type";
import { ColumnGroupType, ColumnType } from "antd/es/table";
import invoice from "pages/invoice";
import { commonApi } from "api/common/api";
import { getWaresGroupUniqueData } from "api/common/util";

const { Text } = Typography;

export const FormSupplierComponent: React.FC<FromSupplierComponentProps> = (
  props
) => {
  const { data: waresGroupsResponse, isFetching: loadingWaresGroup } =
    commonApi.endpoints.getWaresGroups.useQuery();
  const YesNoValues = [
    {
      value: 1,
      label: "Да",
    },
    {
      value: 0,
      label: "Нет",
    },
  ];
  const statusData = [
    {
      value: "Производитель",
      label: "Производитель",
    },
    {
      value: "Дистрибьютор",
      label: "Дистрибьютор",
    },
  ];
  const contactList: ContragentContactTableData[] = [
    {
      post: "Руководитель",
      required: true,
      inputNameJob: "contactinfo11",
      inputNameFio: "contactinfo12",
      inputNamePhone: "contactinfo13",
      inputNameEmail: "contactinfo14",
    },
    {
      post: "Главный бухгалтер",
      required: true,
      inputNameJob: "contactinfo21",
      inputNameFio: "contactinfo22",
      inputNamePhone: "contactinfo23",
      inputNameEmail: "contactinfo24",
    },
    {
      post: "Начальник отдела продаж",
      required: false,
      inputNameJob: "contactinfo31",
      inputNameFio: "contactinfo32",
      inputNamePhone: "contactinfo33",
      inputNameEmail: "contactinfo34",
    },
    {
      post: "Коммерческий директор",
      required: false,
      inputNameJob: "contactinfo41",
      inputNameFio: "contactinfo42",
      inputNamePhone: "contactinfo43",
      inputNameEmail: "contactinfo44",
    },
    {
      post: "Бухгалтер по сверкам",
      required: false,
      inputNameJob: "contactinfo51",
      inputNameFio: "contactinfo52",
      inputNamePhone: "contactinfo53",
      inputNameEmail: "contactinfo54",
    },
    {
      post: "Менеджер по развитию ключевых клиентов",
      required: false,
      inputNameJob: "contactinfo61",
      inputNameFio: "contactinfo62",
      inputNamePhone: "contactinfo63",
      inputNameEmail: "contactinfo64",
    },
  ];
  const columns: (
    | ColumnGroupType<ContragentContactTableData>
    | ColumnType<ContragentContactTableData>
  )[] = [
    {
      title: "Роль",
      dataIndex: "post",
      // width: 40,
      align: "left",
    },
    {
      title: "Должность",
      dataIndex: "inputNameJob",
      align: "left",
      render: (name: string, record: ContragentContactTableData) => {
        return (
          <ProFormText
            name={name}
            noStyle
            rules={[{ required: record.required }]}
          />
        );
      },
    },
    {
      title: "ФИО",
      dataIndex: "inputNameFio",
      align: "left",
      render: (name: string, record: ContragentContactTableData) => {
        return (
          <ProFormText
            name={name}
            noStyle
            rules={[{ required: record.required }]}
          />
        );
      },
    },
    {
      title: "Телефон",
      dataIndex: "inputNamePhone",
      align: "left",
      render: (name: string, record: ContragentContactTableData) => {
        return (
          <ProFormText
            name={name}
            noStyle
            rules={[{ required: record.required }]}
          />
        );
      },
    },
    {
      title: "Эл.адрес",
      dataIndex: "inputNameEmail",
      align: "left",
      render: (name: string, record: ContragentContactTableData) => {
        return (
          <ProFormText
            name={name}
            noStyle
            rules={[
              { required: record.required },
              {
                type: "email",
                message: "Пожалуйста, ведите корректный E-mail!",
              },
            ]}
          />
        );
      },
    },
  ];
  // const { data: typeValues, isFetching: loadingTypeValues } =
  //   registrationApi.endpoints.getPartnerTypes.useQuery();
  // const { data: waresGroup, isFetching: loadingWaresGroup } =
  //   registrationApi.endpoints.getWaresGroups.useQuery();
  // const { data: services, isFetching: loadingServices } =
  //   registrationApi.endpoints.getServices.useQuery();

  const [
    infoByNamePerformFetch,
    { data: infoByName, isFetching: loadingInfoByName },
  ] = formSupplierApi.endpoints.getSupplierInfoByName.useLazyQuery();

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
    <div className="form-supplier-content">
      <PageHeader
        className="form-supplier-page-header"
        backIcon={false}
        title="РЕГИСТРАЦИОННАЯ АНКЕТА ПОСТАВЩИКА"
      />

      <Spin spinning={props.loading}>
        <StepsForm
          formMapRef={props.formMapRef}
          onFinish={(values) => {
            return props.submitRegistration(values);
            // return Promise.resolve(true);
          }}
          submitter={{
            render: (_, dom) => {
              return React.Children.map(dom, (child, i) =>
                React.cloneElement(child, {
                  children: renameButton(child.key, child.props.children),
                })
              );
            },
          }}
        >
          <StepsForm.StepForm
            name="step1"
            title=" ОБЩИЕ СВЕДЕНИЯ ПО КОММЕРЧЕСКОМУ ПРЕДЛОЖЕНИЮ"
            initialValues={{ alcoTable: [{}], waresGroups: [{}] }}
            // size="small"
          >
            <ProForm.Item
              name="fullName"
              label="Полное наименование Контрагента"
              rules={[
                {
                  required: true,
                },
              ]}
            >
              <AutoComplete
                options={infoByName?.options}
                onSelect={(value, option) => {
                  const data = infoByName?.result[value].data;
                  props.formMapRef.current[0].current.setFieldsValue({
                    shortName: data?.name.short_with_opf,
                    fullName: data?.name.full_with_opf,
                    inn: data?.inn,
                    kpp: data?.kpp,
                    ogrn: data?.ogrn,
                    okpo: data?.okpo,
                    jurAddr: data?.address.value,
                    boss2: data?.management.name,
                    contactinfo12: data?.management.name,
                    contactinfo11: data?.management.post,
                    boss1: data?.management.post,
                  });
                  console.log();
                }}
                onSearch={(text) => infoByNamePerformFetch(text)}
              />
            </ProForm.Item>
            <ProFormText
              label="Сокращенное наименование Контрагента"
              name={"shortName"}
              rules={[{ required: true }]}
            />
            <ProFormSelect
              label="Вид Контрагента"
              name={"type"}
              rules={[{ required: true }]}
              // options={typeValues}
              params={undefined}
              debounceTime={undefined}
              request={undefined}
              valueEnum={undefined}
            />
            <ProFormText
              label="Наименование холдинга (если Контрагент входит в холдинг)"
              name={"holdingName"}
              rules={[{ required: true }]}
            />
            <ProFormText
              label="Предыдущее название поставщика (в случае смены юридического лица поставщика)"
              name={"kontragentPreviousName"}
              rules={[{ required: true }]}
            />
            <ProFormText
              label="ИНН"
              name={"inn"}
              rules={[{ required: true }]}
            />
            <ProFormText
              label="КПП"
              name={"kpp"}
              rules={[{ required: true, max: 9 }]}
            />
            <ProFormText
              label="ОГРН"
              name={"ogrn"}
              rules={[{ required: true, max: 15 }]}
            />
            <ProFormText
              label="ОКПО"
              name={"okpo"}
              rules={[{ required: true, max: 10 }]}
            />
            <ProFormSelect
              label="Плательщик НДС"
              name={"nds"}
              rules={[{ required: true }]}
              options={YesNoValues}
              params={undefined}
              debounceTime={undefined}
              request={undefined}
              valueEnum={undefined}
            />
            <ProFormDatePicker
              name="companyCreatedDate"
              fieldProps={{
                format: "DD.MM.YY",
              }}
              label="Дата создания компании (холдинга)"
            />
            <ProFormSelect
              label="Система налогообложения"
              name={"taxway"}
              rules={[{ required: true }]}
              options={YesNoValues}
              params={undefined}
              debounceTime={undefined}
              request={undefined}
              valueEnum={undefined}
            />
            <ProFormText
              label="Юр. адрес (адрес регистрации)"
              name={"jurAddr"}
              placeholder={
                "Индекс, город, улица, дом, корпус или строение, номер офиса или квартиры"
              }
              rules={[{ required: true }]}
            />
            <ProFormText
              label="Фактическое местонахождение офиса"
              name={"officeAddr"}
              placeholder={
                "Индекс, город, улица, дом, корпус или строение, номер офиса или квартиры"
              }
              rules={[{ required: true }]}
            />
            <ProFormText
              label="Почтовый адрес"
              name={"postAddr"}
              placeholder={
                "Индекс, город, улица, дом, корпус или строение, номер офиса или квартиры"
              }
              rules={[{ required: true }]}
            />
            <ProFormText
              label="Сайт компании"
              name={"site"}
              rules={[{ required: true }]}
            />

            <ProCard
              title="Банковские реквизиты"
              bordered
              headerBordered
              // collapsible
              style={{
                paddingBlockEnd: 0,
                // minWidth: 800,
                width: "100%",
              }}
            >
              <ProForm.Group key="mainBank">
                <ProFormText
                  label="Основной расчетный счет"
                  name={"bankReq1"}
                  rules={[{ required: true, max: 20 }]}
                />
                <ProFormText
                  label="В"
                  name={"bankReq2"}
                  rules={[{ required: true }]}
                />
              </ProForm.Group>
              <ProFormText
                label="Корреспондентский счет"
                name={"bankReq3"}
                rules={[{ required: true, max: 20 }]}
              />
              <ProFormText
                label="БИК"
                name={"bankReq4"}
                rules={[{ required: true, max: 9 }]}
              />
              <ProForm.Group key="dopBank">
                <ProFormText
                  label="Дополнительный расчетный счет"
                  name={"bankReq5"}
                  rules={[{ required: true, max: 20 }]}
                />
                <ProFormText
                  label="В"
                  name={"bankReq6"}
                  rules={[{ required: true }]}
                />
              </ProForm.Group>
              <ProFormText
                label="Дополнительный БИК"
                name={"bankReq7"}
                rules={[{ required: true, max: 9 }]}
              />

              <ProFormText
                label="Сайт"
                name={"site"}
                rules={[{ required: true }]}
              />
            </ProCard>
            <br />

            <ProCard title="РУКОВОДИТЕЛЬ Контрагента" bordered headerBordered>
              <ProFormText
                label="Должность"
                name={"boss1"}
                rules={[{ required: true }]}
              />
              <ProFormText
                label="ФИО (полностью)"
                name={"boss2"}
                rules={[{ required: true }]}
              />
              <ProFormText
                label="Действует на основании"
                name={"boss3"}
                rules={[{ required: true }]}
              />
              <ProFormText
                label="ФИО Главного бухгалтера (полностью)"
                name={"boss4"}
                rules={[{ required: true }]}
              />
              <Text italic type="secondary">
                Лицо уполномоченное на подписание договоров (заполняется в
                случае если подписывать Договор будет не Руководитель
                организации):
              </Text>
              <ProFormText label="Должность" name={"boss5"} />
              <ProFormText label="ФИО (полностью)" name={"boss6"} />
              <ProForm.Group key="dover">
                <ProFormText label="Действует на основании" name={"boss7"} />
                <ProFormDatePicker
                  name="dateBeginDover"
                  fieldProps={{
                    format: "DD.MM.YY",
                  }}
                  label="от"
                />
              </ProForm.Group>

              <Table
                columns={columns}
                dataSource={contactList}
                bordered
                size={"small"}
                pagination={false}
                // scroll={{ y: props.scroll }}
                // rowKey={'line'}
              />
            </ProCard>
            <br />

            <ProFormSelect
              label="Наличие алкогольной лицензии"
              name="alcoIs"
              rules={[{ required: true }]}
              options={YesNoValues}
              params={undefined}
              debounceTime={undefined}
              request={undefined}
              valueEnum={undefined}
            />
            <ProFormDependency name={["alcoIs"]}>
              {({ alcoIs }) => {
                return alcoIs ? (
                  <>
                    <ProFormText
                      label="Серия"
                      name={"alco1"}
                      rules={[{ required: true, max: 8 }]}
                    />

                    <ProFormText
                      label="Номер"
                      name={"alco2"}
                      rules={[{ required: true, max: 12 }]}
                    />

                    <ProFormText
                      label="Лицензионный орган"
                      name={"alco3"}
                      rules={[{ required: true }]}
                    />
                    <ProFormDateRangePicker
                      fieldProps={{
                        format: "DD.MM.YY",
                      }}
                      name="alcoDateRange"
                      label="Период действия"
                      rules={[{ required: true }]}
                    />
                    <Text italic type="secondary">
                      Обособленные подразделения (Перечислить обособленные
                      подразделения, указанные в лицензии на продажу алкогольной
                      продукции)
                    </Text>
                    <ProFormList
                      name={"alcoTable"}
                      min={1}
                      creatorButtonProps={{
                        creatorButtonText: "Добавить строку",
                      }}
                      deleteIconProps={{ tooltipText: "Удалить строку" }}
                      // copyIconProps={false}
                    >
                      <ProForm.Group>
                        <ProFormText
                          label={"Адрес"}
                          placeholder={
                            "Индекс, город, улица, дом, корпус или строение, номер офиса или квартиры"
                          }
                          name={"adr"}
                          rules={[{ required: true }]}
                        />
                        <ProFormText
                          label={"КПП ОП"}
                          placeholder={"_ _ _ _ _ _ _ _ _ (9 цифр)"}
                          name={"kpp"}
                          rules={[{ required: true, max: 9 }]}
                        />
                        <ProFormText
                          label={"Площадь"}
                          placeholder={"Например, 10,1 кв.м."}
                          name={"square"}
                          rules={[{ required: true }]}
                        />
                      </ProForm.Group>
                    </ProFormList>
                  </>
                ) : (
                  <></>
                );
              }}
            </ProFormDependency>

            <ProCard title="Группы товаров" bordered headerBordered>
              <ProFormList
                name={"waresGroups"}
                min={1}
                creatorButtonProps={{
                  creatorButtonText: "Добавить строку",
                }}
                deleteIconProps={{ tooltipText: "Удалить строку" }}
                // copyIconProps={false}
              >
                <ProFormGroup key="group" size={"small"}>
                  <ProFormSelect
                    label="Направление"
                    name={"waresFood"}
                    rules={[{ required: true }]}
                    options={waresGroupsResponse?.waresType}
                    params={undefined}
                    debounceTime={undefined}
                    request={undefined}
                    valueEnum={undefined}
                  />
                  <ProFormDependency name={["waresFood"]}>
                    {(depValues) => (
                      <ProFormSelect
                        label="Группа"
                        name={"groupType"}
                        rules={[{ required: true }]}
                        options={getWaresGroupUniqueData(
                          waresGroupsResponse?.data.filter(
                            (d) => d.waresType === depValues.waresFood
                          ),
                          "groupTypeId",
                          "groupTypeName"
                        )}
                        params={undefined}
                        debounceTime={undefined}
                        request={undefined}
                        valueEnum={undefined}
                      />
                    )}
                  </ProFormDependency>
                  <ProFormDependency name={["waresFood", "groupType"]}>
                    {(depValues) => (
                      <ProFormSelect
                        label="Сегменты"
                        name={"segmentType"}
                        options={waresGroupsResponse?.data
                          .filter(
                            (d) =>
                              d.waresType === depValues.waresFood &&
                              d.groupTypeId === depValues.groupType
                          )
                          .map((d) => ({
                            value: d.groupId,
                            label: d.groupName,
                          }))}
                        rules={[{ required: true }]}
                        params={undefined}
                        debounceTime={undefined}
                        request={undefined}
                        valueEnum={undefined}
                      />
                    )}
                  </ProFormDependency>

                  <ProFormText label="Торговые марки" name={"brands"} />
                  <ProFormSelect
                    label="Статус в отношении категории или ТМ"
                    name={"status"}
                    rules={[{ required: true }]}
                    options={statusData}
                    params={undefined}
                    debounceTime={undefined}
                    request={undefined}
                    valueEnum={undefined}
                  />
                </ProFormGroup>
              </ProFormList>
            </ProCard>
            <br />

            <ProFormDependency name={["waresGroups"]}>
              {({ waresGroups }) => {
                let mercury;
                if (waresGroups.length) {
                  for (const w of waresGroups) {
                    if (w.segmentType) {
                      mercury = waresGroupsResponse?.data.find(
                        (d) => d.groupId === w.segmentType
                      )?.mercury;
                      if (mercury) break
                    }
                  }
                }
                return mercury ? (
                  <ProFormText
                    label="GUID (хозяйствующего субъекта, а не площадки)) контрагента в базе Меркурий (обязателен для некоторых групп товаров) Цербер"
                    name={"mercuryguid"}
                    rules={[{ required: true }]}
                  />
                ) : (
                  <></>
                );
              }}
            </ProFormDependency>
          </StepsForm.StepForm>

          <StepsForm.StepForm
            name="step2"
            title={"Данные о пользователе"}
          ></StepsForm.StepForm>
        </StepsForm>
      </Spin>
    </div>
  );
};
