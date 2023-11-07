import { AutoComplete, Space, Spin, Table, Typography } from "antd";
import "./styles.css";

import {
  PageHeader,
  ProCard,
  ProForm,
  ProFormCheckbox,
  ProFormDatePicker,
  ProFormDateRangePicker,
  ProFormDependency,
  ProFormGroup,
  ProFormItem,
  ProFormList,
  ProFormSelect,
  ProFormText,
  ProFormTextArea,
  ProFormTimePicker,
  StepsForm,
} from "@ant-design/pro-components";
import { ContragentContactTableData, FromSupplierComponentProps } from "types";
import React, { Key } from "react";
import { formSupplierApi } from "api/formSupplier/api";
import { ColumnGroupType, ColumnType } from "antd/es/table";
import { commonApi } from "api/common/api";
import { getWaresGroupUniqueData } from "api/common/util";
import { MaskedInput } from "antd-mask-input";

const { Text, Link } = Typography;

export const FormSupplierComponent: React.FC<FromSupplierComponentProps> = (
  props
) => {
  const { data: waresGroupsResponse, isFetching: loadingWaresGroup } =
    commonApi.endpoints.getWaresGroups.useQuery();

  const [
    infoByNamePerformFetch,
    { data: infoByName, isFetching: loadingInfoByName },
  ] = formSupplierApi.endpoints.getSupplierInfoByName.useLazyQuery();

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
  const AreaData = [
    {
      value: "Армения",
      label: "Армения",
    },
    {
      value: "Артем",
      label: "Артем",
    },
  ];
  const kompredTypeData = [
    {
      value: "Разовые / эпизодические поставки",
      label: "Разовые / эпизодические поставки",
    },
    {
      value: "Долгосрочные отношения",
      label: "Долгосрочные отношения",
    },
  ];
  const citiesData = [
    {
      value: "До РЦ Хабаровск",
      label: "До РЦ Хабаровск",
    },
    {
      value: "г. Хабаровск",
      label: "г. Хабаровск",
    },
  ];
  const schemeWayData = [
    {
      value: "Самовывозом Покупателя",
      label: "Самовывозом Покупателя",
    },
    {
      value: "Через транспортную компанию",
      label: "Через транспортную компанию",
    },
    {
      value: "Сам своим автотранспортом",
      label: "Сам своим автотранспортом",
    },
    {
      value: "Используя РЦ",
      label: "Используя РЦ",
    },
  ];
  const schemeConditionData = [
    {
      value: "Силами и за счет Поставщика",
      label: "Силами и за счет Поставщика",
    },
    {
      value: "Силами Поставщика, но за счет Покупателя",
      label: "Силами Поставщика, но за счет Покупателя",
    },
    {
      value: "Силами Покупателя, но за счет Поставщика",
      label: "Силами Покупателя, но за счет Поставщика",
    },
    {
      value: "Силами и за счет Покупателя",
      label: "Силами и за счет Покупателя",
    },
  ];

  const freeDeliveryResponse = [
    {
      value: 1,
      label: "До транспортной компании, выбранной Покупателем",
      needCity: true,
    },
    {
      value: 2,
      label: "До пункта назначения, выбранного Покупателем",
      needCity: false,
    },
    {
      value: 3,
      label: "До склада Покупателя",
      needCity: false,
    },
    {
      value: 4,
      label: "Самовывоз",
      needCity: false,
    },
  ];

  const tempertureResponse = [
    {
      value: 1,
      label: "Товар нережимный",
      needDetail: false,
    },
    {
      value: 2,
      label: "-18C",
      needDetail: false,
    },
    {
      value: 3,
      label: "+2C - +5C",
      needDetail: false,
    },
    {
      value: 4,
      label: "+12C - +18C",
      needDetail: false,
    },
    {
      value: 5,
      label: "Другой режим..",
      needDetail: true,
    },
  ];

  const taxSystemResponse = [
    {
      value: "ОСН",
      label: "ОСН — общая система налогообложения",
      payNds: 1,
    },
    {
      value: "УСН",
      label: "УСН — упрощенная система налогообложения",
      payNds: 0,
    },
    {
      value: "ПАТЕНТ",
      label: "ПАТЕНТ — патентная система налогообложения",
      payNds: 0,
    },
    {
      value: "ЕНВД",
      label:
        "ЕНВД — вмененная система налогообложения или единый налог на вмененный доход",
      payNds: 0,
    },
    {
      value: "ЕСХН",
      label: "ЕСХН — единый сельскохозяйственный налог",
      payNds: 1,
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
            grid={true}
            initialValues={{
              alcoTable: [{}],
              waresGroups: [{}],
              avtoTable: [{}],
              skladTable: [{}],
              networkTable: [{}],
              schemeTable: [{}],
              contactOfProviderTable: [{}],
              filialTable: [{}],
            }}
            // size="small"
          >
            <ProFormItem
              name="fullName"
              label="Полное наименование Контрагента"
              style={{ width: "100%" }}
              rules={[
                {
                  required: true,
                },
              ]}
            >
              <AutoComplete
                placeholder="Организационно-правовая форма, Название"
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
            </ProFormItem>
            <ProFormText
              label="Сокращенное наименование Контрагента"
              placeholder={"Название, организационно-правовая форма"}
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
              colProps={{ md: 18, xl: 12 }}
              name={"inn"}
              rules={[{ required: true }]}
            />
            <ProFormText
              label="КПП"
              colProps={{ md: 18, xl: 12 }}
              name={"kpp"}
              rules={[{ required: true, max: 9 }]}
            />
            <ProFormText
              label="ОГРН"
              colProps={{ md: 18, xl: 12 }}
              name={"ogrn"}
              rules={[{ required: true, max: 15 }]}
            />
            <ProFormText
              label="ОКПО"
              colProps={{ md: 18, xl: 12 }}
              name={"okpo"}
              rules={[{ required: true, max: 10 }]}
            />
            <ProFormSelect
              label="Плательщик НДС"
              name={"nds"}
              rules={[{ required: true }]}
              colProps={{ md: 12, xl: 6 }}
              options={YesNoValues}
              params={undefined}
              debounceTime={undefined}
              request={undefined}
              valueEnum={undefined}
            />
            <ProFormDependency name={["nds"]}>
              {({ nds }) => {
                return (
                  <ProFormSelect
                    label="Система налогообложения"
                    name={"taxway"}
                    colProps={{ md: 12, xl: 8 }}
                    rules={[{ required: true }]}
                    options={taxSystemResponse.filter((t) => t.payNds === nds)}
                    params={undefined}
                    debounceTime={undefined}
                    request={undefined}
                    valueEnum={undefined}
                  />
                );
              }}
            </ProFormDependency>
            <ProFormDatePicker
              name="companyCreatedDate"
              fieldProps={{
                format: "DD.MM.YY",
              }}
              label="Дата создания компании (холдинга)"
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
              style={{
                marginBlockEnd: 24,
              }}
            >
              <ProFormGroup>
                <ProFormText
                  label="Основной расчетный счет"
                  name={"bankReq1"}
                  colProps={{ md: 12, xl: 6 }}
                  rules={[{ required: true, max: 20 }]}
                />
                <ProFormText
                  label="В"
                  name={"bankReq2"}
                  colProps={{ md: 12, xl: 6 }}
                  rules={[{ required: true }]}
                />
                <ProFormText
                  label="Корреспондентский счет"
                  name={"bankReq3"}
                  colProps={{ md: 12, xl: 6 }}
                  rules={[{ required: true, max: 20 }]}
                />
                <ProFormText
                  label="БИК"
                  name={"bankReq4"}
                  colProps={{ md: 12, xl: 6 }}
                  rules={[{ required: true, max: 9 }]}
                />
              </ProFormGroup>
              <ProFormGroup>
                <ProFormText
                  label="Дополнительный расчетный счет"
                  colProps={{ md: 12, xl: 8 }}
                  name={"bankReq5"}
                  rules={[{ required: true, max: 20 }]}
                />
                <ProFormText
                  label="В"
                  colProps={{ md: 12, xl: 8 }}
                  name={"bankReq6"}
                  rules={[{ required: true }]}
                />
                <ProFormText
                  label="Дополнительный БИК"
                  colProps={{ md: 12, xl: 8 }}
                  name={"bankReq7"}
                  rules={[{ required: true, max: 9 }]}
                />
              </ProFormGroup>

              <ProFormText
                label="Сайт"
                name={"site"}
                rules={[{ required: true }]}
              />
            </ProCard>

            <ProCard
              title="РУКОВОДИТЕЛЬ Контрагента"
              bordered
              headerBordered
              style={{
                marginBlockEnd: 24,
              }}
            >
              <ProFormGroup>
                <ProFormText
                  label="Должность"
                  colProps={{ md: 10, xl: 6 }}
                  name={"boss1"}
                  rules={[{ required: true }]}
                />
                <ProFormText
                  label="ФИО (полностью)"
                  colProps={{ md: 13, xl: 9 }}
                  name={"boss2"}
                  rules={[{ required: true }]}
                />
                <ProFormText
                  label="Действует на основании"
                  colProps={{ md: 13, xl: 9 }}
                  name={"boss3"}
                  rules={[{ required: true }]}
                />
              </ProFormGroup>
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
              <ProFormGroup>
                <ProFormText
                  label="Должность"
                  colProps={{ md: 9, xl: 6 }}
                  name={"boss5"}
                />
                <ProFormText
                  label="ФИО (полностью)"
                  colProps={{ md: 11, xl: 8 }}
                  name={"boss6"}
                />
                <ProFormText
                  label="Действует на основании"
                  colProps={{ md: 9, xl: 6 }}
                  name={"boss7"}
                />
                <ProFormDatePicker
                  name="dateBeginDover"
                  colProps={{ md: 7, xl: 4 }}
                  fieldProps={{
                    format: "DD.MM.YY",
                  }}
                  label="от"
                />
              </ProFormGroup>

              <Table
                columns={columns}
                dataSource={contactList}
                bordered
                size={"small"}
                pagination={false}
              />
            </ProCard>

            <ProCard
              title="Алкогольная лицензия"
              bordered
              headerBordered
              style={{
                marginBlockEnd: 24,
              }}
            >
              <ProFormSelect
                label="Наличие алкогольной лицензии"
                name="alcoIs"
                rules={[{ required: true }]}
                colProps={{ md: 12, xl: 8 }}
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
                      <ProFormGroup>
                        <ProFormText
                          label="Серия"
                          name={"alco1"}
                          colProps={{ md: 12, xl: 8 }}
                          rules={[{ required: true, max: 8 }]}
                        />

                        <ProFormText
                          label="Номер"
                          name={"alco2"}
                          colProps={{ md: 12, xl: 8 }}
                          rules={[{ required: true, max: 12 }]}
                        />
                      </ProFormGroup>

                      <ProFormGroup>
                        <ProFormText
                          label="Лицензионный орган"
                          name={"alco3"}
                          colProps={{ md: 18, xl: 12 }}
                          rules={[{ required: true }]}
                        />
                        <ProFormDateRangePicker
                          fieldProps={{
                            format: "DD.MM.YY",
                          }}
                          name="alcoDateRange"
                          label="Период действия"
                          colProps={{ md: 18, xl: 12 }}
                          rules={[{ required: true }]}
                        />
                      </ProFormGroup>
                      <Text italic type="secondary">
                        Обособленные подразделения (Перечислить обособленные
                        подразделения, указанные в лицензии на продажу
                        алкогольной продукции)
                      </Text>
                      <ProFormList
                        name={"alcoTable"}
                        min={1}
                        creatorButtonProps={{
                          creatorButtonText: "Добавить строку",
                        }}
                        deleteIconProps={{ tooltipText: "Удалить строку" }}
                        copyIconProps={{ tooltipText: "Копировать строку" }}
                        // copyIconProps={false}
                      >
                        <ProFormGroup>
                          <ProFormText
                            label={"Адрес"}
                            colProps={{ md: 16, xl: 12 }}
                            placeholder={
                              "Индекс, город, улица, дом, корпус или строение, номер офиса или квартиры"
                            }
                            name={"adr"}
                            rules={[{ required: true }]}
                          />
                          <ProFormText
                            label={"КПП ОП"}
                            colProps={{ md: 10, xl: 6 }}
                            placeholder={"_ _ _ _ _ _ _ _ _ (9 цифр)"}
                            name={"kpp"}
                            rules={[{ required: true, max: 9 }]}
                          />
                          <ProFormText
                            label={"Площадь"}
                            colProps={{ md: 10, xl: 6 }}
                            placeholder={"Например, 10,1 кв.м."}
                            name={"square"}
                            rules={[{ required: true }]}
                          />
                        </ProFormGroup>
                      </ProFormList>
                    </>
                  ) : (
                    <></>
                  );
                }}
              </ProFormDependency>
            </ProCard>

            <ProCard
              title="Группы товаров"
              bordered
              headerBordered
              style={{
                marginBlockEnd: 24,
              }}
            >
              <ProFormList
                name={"waresGroups"}
                min={1}
                creatorButtonProps={{
                  creatorButtonText: "Добавить строку",
                }}
                deleteIconProps={{ tooltipText: "Удалить строку" }}
                copyIconProps={{ tooltipText: "Копировать строку" }}
                // copyIconProps={false}
              >
                <ProFormGroup size={"small"}>
                  <ProFormSelect
                    label="Направление"
                    colProps={{ flex: 'auto' }}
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
                        colProps={{ flex: 'auto' }}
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
                        colProps={{ flex: 'auto' }}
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

                  <ProFormText
                    label="Торговые марки"
                    colProps={{ flex: 'auto' }}
                    name={"brands"}
                  />
                  <ProFormSelect
                    label="Статус в отношении категории или ТМ"
                    colProps={{ flex: 'auto' }}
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

            <ProFormDependency name={["waresGroups"]}>
              {({ waresGroups }) => {
                let mercury;
                if (waresGroups.length) {
                  for (const w of waresGroups) {
                    if (w.segmentType) {
                      mercury = waresGroupsResponse?.data.find(
                        (d) => d.groupId === w.segmentType
                      )?.mercury;
                      if (mercury) break;
                    }
                  }
                }
                return mercury ? (
                  <ProFormText
                    label={
                      <Space>
                        GUID (хозяйствующего субъекта, а не площадки)
                        контрагента в базе Меркурий (обязателен для некоторых
                        групп товаров)
                        <Link
                          href={"https://cerberus.vetrf.ru/cerberus/hs/"}
                          target="_blank"
                        >
                          Цербер
                        </Link>
                      </Space>
                    }
                    name={"mercuryguid"}
                    rules={[{ required: true }]}
                  />
                ) : (
                  <></>
                );
              }}
            </ProFormDependency>

            <ProFormSelect
              label="Возможность производства товаров под Собственной торговой маркой (СТМ)"
              colProps={{ md: 18, xl: 12 }}
              rules={[{ required: true }]}
              options={YesNoValues}
              params={undefined}
              debounceTime={undefined}
              request={undefined}
              valueEnum={undefined}
            />

            <ProFormSelect
              label="Вид коммерческого предложения * (Статус договора)"
              colProps={{ md: 18, xl: 12 }}
              name={"kompred_type"}
              rules={[{ required: true }]}
              options={kompredTypeData}
              params={undefined}
              debounceTime={undefined}
              request={undefined}
              valueEnum={undefined}
            />
            <ProFormTextArea
              name="production_text"
              label="Производство (виды оборудования, производит.мощность)"
            />

            <ProCard
              title="Автопарк"
              bordered
              headerBordered
              style={{
                marginBlockEnd: 24,
              }}
            >
              <ProFormSelect
                label="Наличие автопарка для отгрузки товара"
                name="avtopark"
                rules={[{ required: true }]}
                options={YesNoValues}
                params={undefined}
                debounceTime={undefined}
                request={undefined}
                valueEnum={undefined}
              />
              <ProFormDependency name={["avtopark"]}>
                {({ avtopark }) => {
                  return avtopark ? (
                    <>
                      <Text italic type="secondary">
                        Если есть авто, указать кол-во и вид: (будка, термос,
                        рефка и т.д.)
                      </Text>
                      <ProFormList
                        name={"avtoTable"}
                        min={1}
                        creatorButtonProps={{
                          creatorButtonText: "Добавить строку",
                        }}
                        deleteIconProps={{ tooltipText: "Удалить строку" }}
                        copyIconProps={{ tooltipText: "Копировать строку" }}
                        // copyIconProps={false}
                      >
                        <ProFormGroup>
                          <ProFormText
                            label={"Вид автомобиля"}
                            colProps={{ md: 12, xl: 8 }}
                            name={"type"}
                            rules={[{ required: true }]}
                          />
                          <ProFormText
                            label={"Количество"}
                            colProps={{ md: 12, xl: 8 }}
                            name={"count"}
                            rules={[{ required: true }]}
                          />
                        </ProFormGroup>
                      </ProFormList>
                    </>
                  ) : (
                    <></>
                  );
                }}
              </ProFormDependency>
            </ProCard>

            <ProCard
              title="Складские помещения"
              bordered
              headerBordered
              style={{
                marginBlockEnd: 24,
              }}
            >
              <ProFormSelect
                label="Наличие складских помещений"
                name="sklad"
                rules={[{ required: true }]}
                options={YesNoValues}
                params={undefined}
                debounceTime={undefined}
                request={undefined}
                valueEnum={undefined}
              />
              <ProFormDependency name={["sklad"]}>
                {({ sklad }) => {
                  return sklad ? (
                    <>
                      <ProFormList
                        name={"skladTable"}
                        min={1}
                        creatorButtonProps={{
                          creatorButtonText: "Добавить строку",
                        }}
                        deleteIconProps={{ tooltipText: "Удалить строку" }}
                        copyIconProps={{ tooltipText: "Копировать строку" }}
                        // copyIconProps={false}
                      >
                        <ProFormGroup>
                          <ProFormText
                            label={"Адрес"}
                            colProps={{ flex: 'auto' }}
                            name={"adr"}
                            rules={[{ required: true }]}
                          />

                          <ProFormSelect
                            label="Охват"
                            colProps={{ flex: 'auto' }}
                            name="area"
                            rules={[{ required: true }]}
                            options={AreaData}
                            params={undefined}
                            debounceTime={undefined}
                            request={undefined}
                            valueEnum={undefined}
                          />
                          <ProFormText
                            label={"Кв.м."}
                            colProps={{ flex: 'auto' }}
                            name={"meter"}
                            rules={[{ required: true }]}
                          />
                          <ProFormText
                            label={
                              "Тел./контактное лицо нач.склада/рук.отдела логистики"
                            }
                            colProps={{ flex: 'auto' }}
                            name={"contact"}
                            rules={[{ required: true }]}
                          />
                        </ProFormGroup>
                      </ProFormList>
                    </>
                  ) : (
                    <></>
                  );
                }}
              </ProFormDependency>
            </ProCard>

            <ProCard
              title="Собственная розничная (оптовая) сеть"
              bordered
              headerBordered
              style={{
                marginBlockEnd: 24,
              }}
            >
              <ProFormSelect
                label="Наличие собственной розничной (оптовой) сети"
                name="network"
                rules={[{ required: true }]}
                options={YesNoValues}
                params={undefined}
                debounceTime={undefined}
                request={undefined}
                valueEnum={undefined}
              />
              <ProFormDependency name={["network"]}>
                {({ network }) => {
                  return network ? (
                    <>
                      <ProFormList
                        name={"networkTable"}
                        min={1}
                        creatorButtonProps={{
                          creatorButtonText: "Добавить строку",
                        }}
                        deleteIconProps={{ tooltipText: "Удалить строку" }}
                        copyIconProps={{ tooltipText: "Копировать строку" }}
                        // copyIconProps={false}
                      >
                        <ProFormGroup>
                          <ProFormText
                            label={"Адрес"}
                            colProps={{ md: 18, xl: 12 }}
                            name={"adr"}
                            rules={[{ required: true }]}
                          />

                          <ProFormSelect
                            label="Охват"
                            colProps={{ md: 18, xl: 12 }}
                            name="area"
                            rules={[{ required: true }]}
                            options={AreaData}
                            params={undefined}
                            debounceTime={undefined}
                            request={undefined}
                            valueEnum={undefined}
                          />
                        </ProFormGroup>
                      </ProFormList>
                    </>
                  ) : (
                    <></>
                  );
                }}
              </ProFormDependency>
            </ProCard>

            <ProFormSelect
              label="Возможность электронного обмена документами в системе EDI"
              name="edi"
              rules={[{ required: true }]}
              options={YesNoValues}
              params={undefined}
              debounceTime={undefined}
              request={undefined}
              valueEnum={undefined}
            />

            <ProFormSelect
              label="Наличие возможности печати маркировочных ярлыков с указанием штрих-кодов"
              name="barcode_possibility"
              rules={[{ required: true }]}
              options={YesNoValues}
              params={undefined}
              debounceTime={undefined}
              request={undefined}
              valueEnum={undefined}
            />

            <ProCard
              title="Предлагаемая транспортная схема поставок в города присутствия магазинов сети"
              bordered
              headerBordered
              style={{
                marginBlockEnd: 24,
              }}
            >
              <ProFormList
                name={"schemeTable"}
                min={1}
                creatorButtonProps={{
                  creatorButtonText: "Добавить строку",
                }}
                deleteIconProps={{ tooltipText: "Удалить строку" }}
                copyIconProps={{ tooltipText: "Копировать строку" }}
                // copyIconProps={false}
              >
                <ProFormGroup size={"small"}>
                  <ProFormSelect
                    label="Куда"
                    colProps={{ flex: "auto" }}
                    name="where"
                    rules={[{ required: true }]}
                    options={citiesData}
                    params={undefined}
                    debounceTime={undefined}
                    request={undefined}
                    valueEnum={undefined}
                  />

                  <ProFormSelect
                    label="Способ отправки грузов"
                    colProps={{ flex: "auto" }}
                    name="way"
                    rules={[{ required: true }]}
                    options={schemeWayData}
                    params={undefined}
                    debounceTime={undefined}
                    request={undefined}
                    valueEnum={undefined}
                  />

                  <ProFormSelect
                    label="Условия отправки грузов"
                    colProps={{ flex: "auto" }}
                    name="cond"
                    rules={[{ required: true }]}
                    options={schemeConditionData}
                    params={undefined}
                    debounceTime={undefined}
                    request={undefined}
                    valueEnum={undefined}
                  />
                  <ProFormText
                    label={"Мин. партия отгрузки: в руб./или в транс.ед."}
                    colProps={{ flex: "auto" }}
                    name={"min"}
                    placeholder={"Напр. 1 коробка и т.д."}
                    // rules={[{ required: true }]}
                  />
                  <ProFormText
                    label={"% трансп. затрат от суммы отгрузки"}
                    colProps={{ flex: "auto" }}
                    name={"percent"}
                    placeholder={
                      "если доставка за свой счет указать % собств.затрат)"
                    }
                    // rules={[{ required: true }]}
                  />
                  <ProFormText
                    label={"Срок транспортировки груза, дней"}
                    colProps={{ flex: "auto" }}
                    name={"days"}
                    rules={[{ required: true }]}
                  />
                </ProFormGroup>
              </ProFormList>
            </ProCard>

            <ProCard
              title="Контактные данные Поставщика для размещения заказов"
              bordered
              headerBordered
              style={{
                marginBlockEnd: 24,
              }}
            >
              <ProFormList
                name={"contactOfProviderTable"}
                min={1}
                creatorButtonProps={{
                  creatorButtonText: "Добавить строку",
                }}
                deleteIconProps={{ tooltipText: "Удалить строку" }}
                copyIconProps={{ tooltipText: "Копировать строку" }}
                // copyIconProps={false}
              >
                <ProFormGroup size={"small"}>
                  <ProFormText
                    label={"Производитель"}
                    colProps={{ flex: "auto" }}
                    name={"producer"}
                    rules={[{ required: true }]}
                  />
                  <ProFormSelect
                    label="Сегменты"
                    colProps={{ flex: "auto" }}
                    name="segment"
                    rules={[{ required: true }]}
                    options={waresGroupsResponse?.data.map((w) => ({
                      value: w.groupId,
                      label: w.groupName,
                    }))}
                    params={undefined}
                    debounceTime={undefined}
                    request={undefined}
                    valueEnum={undefined}
                  />

                  <ProFormSelect
                    label="Города"
                    colProps={{ flex: "auto" }}
                    name="city"
                    rules={[{ required: true }]}
                    options={citiesData}
                    params={undefined}
                    debounceTime={undefined}
                    request={undefined}
                    valueEnum={undefined}
                  />
                  <ProFormText
                    label={"ФИО, должность"}
                    colProps={{ flex: "auto" }}
                    name={"fio"}
                    rules={[{ required: true }]}
                  />
                  <ProFormText
                    label="Эл.адрес"
                    colProps={{ flex: "auto" }}
                    name={"email"}
                    rules={[
                      { required: true },
                      {
                        type: "email",
                      },
                    ]}
                  />
                  <ProFormItem
                    name="phone"
                    label={"Телефон"}
                    rules={[
                      {
                        required: true,
                        pattern: new RegExp(
                          "^\\+7 \\d{3} \\d{3} \\d{2} \\d{2}$"
                        ),
                      },
                    ]}
                  >
                    <MaskedInput mask={"+7 000 000 00 00"} />
                  </ProFormItem>
                  <ProFormTimePicker.RangePicker
                    name="timeRange"
                    colProps={{ flex: "auto" }}
                    label="Время работы"
                    fieldProps={{
                      format: "HH:mm",
                    }}
                  />
                </ProFormGroup>
              </ProFormList>
            </ProCard>

            <ProFormGroup size={"small"}>
              <ProFormSelect
                label="Бесплатная доставка Поставщика до"
                colProps={{ md: 12, xl: 8 }}
                name="freedelivery"
                rules={[{ required: true }]}
                options={freeDeliveryResponse.map((d) => ({
                  value: d.value,
                  label: d.label,
                }))}
                params={undefined}
                debounceTime={undefined}
                request={undefined}
                valueEnum={undefined}
              />
              <ProFormDependency name={["freedelivery"]}>
                {({ freedelivery }) => {
                  const needCity = freeDeliveryResponse.find(
                    (d) => d.value === freedelivery
                  )?.needCity;
                  return needCity ? (
                    <ProFormSelect
                      label="Указать в каком городе"
                      colProps={{ flex: "auto" }}
                      name="deliveryCity"
                      rules={[{ required: true }]}
                      options={AreaData}
                      params={undefined}
                      debounceTime={undefined}
                      request={undefined}
                      valueEnum={undefined}
                    />
                  ) : (
                    <></>
                  );
                }}
              </ProFormDependency>
            </ProFormGroup>

            <ProFormGroup size={"small"}>
              <ProFormSelect
                label="Осуществляется ли Поставщиком доставка товара на поддонах? "
                name="poddon"
                colProps={{ md: 12, xl: 8 }}
                rules={[{ required: true }]}
                options={YesNoValues}
                params={undefined}
                debounceTime={undefined}
                request={undefined}
                valueEnum={undefined}
              />
              <ProFormDependency name={["poddon"]}>
                {({ poddon }) => {
                  return poddon ? (
                    <ProFormSelect
                      label="Являются ли поддоны возвратной тарой"
                      name="poddonVozvrat"
                      colProps={{ md: 12, xl: 8 }}
                      rules={[{ required: true }]}
                      options={YesNoValues}
                      params={undefined}
                      debounceTime={undefined}
                      request={undefined}
                      valueEnum={undefined}
                    />
                  ) : (
                    <></>
                  );
                }}
              </ProFormDependency>
            </ProFormGroup>

            <ProFormGroup size={"small"}>
              <ProFormSelect
                label="Рекомендуемый температурный режим для грузов"
                colProps={{ md: 12, xl: 8 }}
                name="temperature"
                rules={[{ required: true }]}
                options={tempertureResponse.map((d) => ({
                  value: d.value,
                  label: d.label,
                }))}
                params={undefined}
                debounceTime={undefined}
                request={undefined}
                valueEnum={undefined}
              />
              <ProFormDependency name={["temperature"]}>
                {({ temperature }) => {
                  const needDetail = tempertureResponse.find(
                    (d) => d.value === temperature
                  )?.needDetail;
                  return needDetail ? (
                    <ProFormText
                      rules={[{ required: true }]}
                      colProps={{ flex: "auto" }}
                      label={"Укажите режим хранения и для каких видов товаров"}
                      name={"temperatureDetail"}
                    />
                  ) : (
                    <></>
                  );
                }}
              </ProFormDependency>
            </ProFormGroup>

            <ProFormText
              label={"Основные конкуренты поставщика в ДВФО"}
              name={"concurents"}
            />
            <ProFormText
              label={
                "Основные клиенты (какие компании, тип компаний - супермаркеты, открытые рынки и т.д.)"
              }
              name={"clients"}
            />

            <ProCard
              title="Наличие филиальной структуры"
              bordered
              headerBordered
              style={{
                marginBlockEnd: 24,
              }}
            >
              <ProFormList
                name={"filialTable"}
                min={1}
                creatorButtonProps={{
                  creatorButtonText: "Добавить строку",
                }}
                deleteIconProps={{ tooltipText: "Удалить строку" }}
                copyIconProps={{ tooltipText: "Копировать строку" }}
                // copyIconProps={false}
              >
                <ProFormGroup size={"small"}>
                  <ProFormText
                    label={"Наименование"}
                    colProps={{ flex: "auto" }}
                    name={"name"}
                  />
                  <ProFormText
                    label={"Адрес"}
                    colProps={{ flex: "auto" }}
                    name={"addr"}
                  />
                </ProFormGroup>
              </ProFormList>
            </ProCard>
            <ProFormCheckbox name="personalAgree" rules={[{ required: true }]}>
              Настоящим при размещении (вводе) своих персональных данных на
              Интернет-сайте lkp-new.samberi.com я даю свое СОГЛАСИЕ на
              обработку своих персональных данных, указанных в настоящей Анкете,
              и подтверждаю, что даю такое согласие, действуя в своей воле и в
              своем интересе.
            </ProFormCheckbox>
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
