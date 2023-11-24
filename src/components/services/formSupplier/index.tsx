import { App, AutoComplete, Modal, Space, Spin, Typography } from "antd";
import "./styles.css";
import type { UploadRequestOption } from 'rc-upload/lib/interface';


import {
  PageHeader,
  ProCard,
  ProFormCheckbox,
  ProFormDatePicker,
  ProFormDateRangePicker,
  ProFormDependency,
  ProFormGroup,
  ProFormItem,
  ProFormList,
  ProFormSelect,
  ProFormText,
  ProFormTimePicker,
  ProFormUploadButton,
  StepsForm,
} from "@ant-design/pro-components";
import {
  DateFormat,
  FromSupplierComponentProps,
} from "types";
import React, { Key } from "react";
import { formSupplierApi } from "api/formSupplier/api";
import { commonApi } from "api/common/api";
import { getWaresGroupUniqueData } from "api/common/util";
import { MaskedInput } from "antd-mask-input";
import { ExclamationCircleOutlined } from "@ant-design/icons";
import { UploadFileStatus } from "antd/lib/upload/interface";

const { Text, Link } = Typography;

export const FormSupplierComponent: React.FC<FromSupplierComponentProps> = (
  props
) => {
  const [modal, contextHolder] = Modal.useModal();
  const { data: waresGroupsResponse, isFetching: loadingWaresGroup } =
    commonApi.endpoints.getWaresGroupsComm.useQuery();

  const {
    data: OrganizationTypesResponse,
    isFetching: loadingOrganizationTypes,
  } = formSupplierApi.endpoints.getOrganizationTypes.useQuery();

  const {
    data: organizationStatusTMResponse,
    isFetching: loadingOrganizationStatusTM,
  } = formSupplierApi.endpoints.getOrganizationStatusTrademark.useQuery();

  const {
    data: commercialOfferTypesResponse,
    isFetching: loadingCommercialOfferTypes,
  } = formSupplierApi.endpoints.getCommercialOfferTypes.useQuery();

  const { data: methodSendingResponse, isFetching: loadingMethodSending } =
    formSupplierApi.endpoints.getMethodOfSendingGoods.useQuery();

  const {
    data: conditionsSendingResponse,
    isFetching: loadingConditionsSending,
  } = formSupplierApi.endpoints.getConditionsOfSendingGoods.useQuery();

  const { data: freeDeliveryResponse, isFetching: loadingFreeDelivery } =
    formSupplierApi.endpoints.getFreeDeliveryTypes.useQuery();

  const { data: tempModesResponse, isFetching: loadingTempModes } =
    formSupplierApi.endpoints.getTempModes.useQuery();

  const { data: citiesResponse, isFetching: loadingCities } =
    formSupplierApi.endpoints.getCities.useQuery();

  const { data: areasResponse, isFetching: loadingAreas } =
    formSupplierApi.endpoints.getAreas.useQuery();

  const { data: taxSystemsResponse, isFetching: loadingTaxSystems } =
    formSupplierApi.endpoints.getTaxSystems.useQuery();

  const { data: filesResponse, isFetching: loadingFiles } =
    formSupplierApi.endpoints.getFiles.useQuery();

    const { data: contactListResponse, isFetching: loadingContactList } =
      formSupplierApi.endpoints.getContacts.useQuery();

  const [
    infoByNamePerformFetch,
    { data: infoByName, isFetching: loadingInfoByName },
  ] = formSupplierApi.endpoints.getSupplierInfoByName.useLazyQuery();

  const YesNoValues = [
    {
      value: true,
      label: "Да",
    },
    {
      value: false,
      label: "Нет",
    },
  ];
  const requiredUser = true;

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
  

  const validatorEmployee = (getFieldValue: (name: any) => any, index: number, value: any) => {
    const code = getFieldValue(["employees",index,"code"]);
    const required = contactListResponse?.data.find((u)=>u.id===code)?.required
    if (!value && required) {
      return Promise.reject();
    }
      return Promise.resolve();
  };

  return (
    <div className="form-supplier-content">
      <PageHeader
        className="form-supplier-page-header"
        backIcon={false}
        title="РЕГИСТРАЦИОННАЯ АНКЕТА ПОСТАВЩИКА"
      />

      <Spin
        spinning={
          props.loading ||
          loadingWaresGroup ||
          loadingOrganizationTypes ||
          loadingInfoByName ||
          loadingOrganizationStatusTM ||
          loadingCommercialOfferTypes ||
          loadingMethodSending ||
          loadingConditionsSending ||
          loadingFreeDelivery ||
          loadingTempModes ||
          loadingTaxSystems ||
          loadingCities ||
          loadingAreas ||
          loadingFiles ||
          loadingContactList
        }
      >
        <StepsForm
          formMapRef={props.formMapRef}
          onFinish={(values) => {
            // return props.submitRegistration(values);
            return Promise.resolve(true);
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
            title="ОБЩИЕ СВЕДЕНИЯ ПО КОММЕРЧЕСКОМУ ПРЕДЛОЖЕНИЮ"
            grid={true} 
            onFinish={async (values) => {

              const confirmed = await modal.confirm({
                title: "Завершить заполнение анкеты?",
                centered: true,
                icon: <ExclamationCircleOutlined rev={undefined} />,
                okText: "Подтвердить",
                async onOk() {
                  return await props.submitFirstStepRegistration(values);
                  
                },
                onCancel(){
                  return false
                }
              });
              return confirmed
              // return confirmed
              // if(props.formId){
              // return true;
              // }
              // else{
              //   Modal.confirm({
              //     title: "Завершить заполнение анкеты?",
              //     centered: true,
              //     icon: <ExclamationCircleOutlined rev={undefined} />,
              //     okText: "Подтвердить",
              //     onOk() {
              //       return props.submitFirstStepRegistration(values);
                    
              //     },
              //     onCancel(){
              //       return false
              //     }
              //   });
                
              // }
              
            }}
            initialValues={{
              alcoTable: [{}],
              waresGroups: [{}],
              avtoTable: [{}],
              skladTable: [{}],
              networkTable: [{}],
              schemeTable: [{}],
              contactOfProviderTable: [{}],
              filialTable: [{}],
              // employees: contactListResponse?.data.map((u) => ({ post: u.value, code: u.id })),
            }}
            // size="small"
          >
            <ProFormItem
              name="fullName"
              label="Полное наименование"
              style={{ width: "100%" }}
              rules={[
                {
                  required: requiredUser,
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
                    type: OrganizationTypesResponse?.data.find(
                      (t) => t.code === data?.type
                    )?.value,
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
                }}
                onSearch={(text) => infoByNamePerformFetch(text)}
              />
            </ProFormItem>
            <ProFormText
              label="Сокращенное наименование"
              placeholder={"Название, организационно-правовая форма"}
              name={"shortName"}
              rules={[{ required: requiredUser }]}
            />
            <ProFormSelect
              label="Вид поставщика"
              name={"type"}
              rules={[{ required: requiredUser }]}
              options={
                OrganizationTypesResponse?.data
                  ? OrganizationTypesResponse.data
                  : []
              }
              params={undefined}
              debounceTime={undefined}
              request={undefined}
              valueEnum={undefined}
            />
            <ProFormText
              label="Наименование холдинга (если поставщик входит в холдинг)"
              name={"holdingName"}
              rules={[{ required: requiredUser }]}
            />
            <ProFormText
              label="Предыдущее название поставщика (в случае смены юридического лица поставщика)"
              name={"previousName"}
              rules={[{ required: requiredUser }]}
            />
            <ProFormText
              label="ИНН"
              colProps={{ md: 18, xl: 12 }}
              name={"inn"}
              rules={[{ required: requiredUser }]}
            />
            <ProFormText
              label="КПП"
              colProps={{ md: 18, xl: 12 }}
              name={"kpp"}
              rules={[{ required: requiredUser, max: 9 }]}
            />
            <ProFormText
              label="ОГРН"
              colProps={{ md: 18, xl: 12 }}
              name={"ogrn"}
              rules={[{ required: requiredUser, max: 15 }]}
            />
            <ProFormText
              label="ОКПО"
              colProps={{ md: 18, xl: 12 }}
              name={"okpo"}
              rules={[{ required: requiredUser, max: 10 }]}
            />
            <ProFormSelect
              label="Плательщик НДС"
              name={"nds"}
              rules={[{ required: requiredUser }]}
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
                    name={"taxWay"}
                    colProps={{ md: 12, xl: 8 }}
                    rules={[{ required: requiredUser }]}
                    options={taxSystemsResponse?.data.filter(
                      (t) => t.payerVAT === nds
                      // (t) => Number(t.payerVAT) === nds
                    )}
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
                format: DateFormat.toStringDDDot,
              }}
              label="Дата создания компании (холдинга)"
            />
            <ProFormText
              label="Юр. адрес (адрес регистрации)"
              name={"jurAddr"}
              placeholder={
                "Индекс, город, улица, дом, корпус или строение, номер офиса или квартиры"
              }
              rules={[{ required: requiredUser }]}
            />
            <ProFormText
              label="Фактическое местонахождение офиса"
              name={"officeAddr"}
              placeholder={
                "Индекс, город, улица, дом, корпус или строение, номер офиса или квартиры"
              }
              rules={[{ required: requiredUser }]}
            />
            <ProFormText
              label="Почтовый адрес"
              name={"postAddr"}
              placeholder={
                "Индекс, город, улица, дом, корпус или строение, номер офиса или квартиры"
              }
              rules={[{ required: requiredUser }]}
            />
            <ProFormText
              label="Сайт компании"
              name={"site"}
              rules={[{ required: requiredUser }]}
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
                  name={"mainCurrentAccount"}
                  colProps={{ md: 12, xl: 6 }}
                  rules={[{ required: requiredUser, max: 20 }]}
                />
                <ProFormText
                  label="В"
                  name={"bank"}
                  colProps={{ md: 12, xl: 6 }}
                  rules={[{ required: requiredUser }]}
                />
                <ProFormText
                  label="Корреспондентский счет"
                  name={"correspondentAccount"}
                  colProps={{ md: 12, xl: 6 }}
                  rules={[{ required: requiredUser, max: 20 }]}
                />
                <ProFormText
                  label="БИК"
                  name={"bik"}
                  colProps={{ md: 12, xl: 6 }}
                  rules={[{ required: requiredUser, max: 9 }]}
                />
              </ProFormGroup>
              <ProFormGroup>
                <ProFormText
                  label="Дополнительный расчетный счет"
                  colProps={{ md: 12, xl: 8 }}
                  name={"additionalCurrentAccount"}
                  rules={[{ required: requiredUser, max: 20 }]}
                />
                <ProFormText
                  label="В"
                  colProps={{ md: 12, xl: 8 }}
                  name={"additionalBank"}
                  rules={[{ required: requiredUser }]}
                />
                <ProFormText
                  label="Дополнительный БИК"
                  colProps={{ md: 12, xl: 8 }}
                  name={"additionalBik"}
                  rules={[{ required: requiredUser, max: 9 }]}
                />
              </ProFormGroup>
            </ProCard>

            <ProCard
              title="Руководители организации"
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
                  name={"positionManager"}
                  rules={[{ required: requiredUser }]}
                />
                <ProFormText
                  label="ФИО (полностью)"
                  colProps={{ md: 13, xl: 9 }}
                  name={"fioManager"}
                  rules={[{ required: requiredUser }]}
                />
                <ProFormText
                  label="Действует на основании"
                  colProps={{ md: 13, xl: 9 }}
                  name={"documentManager"}
                  rules={[{ required: requiredUser }]}
                />
              </ProFormGroup>
              <ProFormText
                label="ФИО Главного бухгалтера (полностью)"
                name={"fioChiefAccountant"}
                rules={[{ required: requiredUser }]}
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
                  name={"positionViceManager"}
                />
                <ProFormText
                  label="ФИО (полностью)"
                  colProps={{ md: 11, xl: 8 }}
                  name={"fioViceManager"}
                />
                <ProFormText
                  label="Действует на основании"
                  colProps={{ md: 9, xl: 6 }}
                  name={"documentViceManager"}
                />
                <ProFormDatePicker
                  name="dateBeginDover"
                  colProps={{ md: 7, xl: 4 }}
                  fieldProps={{
                    format: DateFormat.toStringDDDot,
                  }}
                  label="от"
                />
              </ProFormGroup>
              <ProFormList
                name={"employees"}
                creatorButtonProps={false}
                deleteIconProps={false}
                copyIconProps={false}
              >
                {(f, index) => {
                  return (
                    <ProFormGroup size={"small"}>
                      <ProFormText name={"code"} hidden />
                      <ProFormText
                        label="Роль"
                        colProps={{ md: 3 }}
                        name={"post"}
                        readonly
                      />
                      <ProFormText
                        label="Должность"
                        colProps={{ flex: "auto" }}
                        name={"job"}
                        rules={[
                          ({ getFieldValue }) => ({
                            validator(_, value) {
                              return validatorEmployee(getFieldValue,index, value)
                            },
                          }),
                        ]}
                      />
                      <ProFormText
                        label="ФИО"
                        colProps={{ flex: "auto" }}
                        name={"fio"}
                        rules={[
                          ({ getFieldValue }) => ({
                            validator(_, value) {
                              return validatorEmployee(getFieldValue,index, value)
                            },
                          }),
                        ]}
                      />
                      <ProFormText
                        label="Телефон"
                        colProps={{ flex: "auto" }}
                        name={"phone"}
                        rules={[
                          ({ getFieldValue }) => ({
                            validator(_, value) {
                              return validatorEmployee(getFieldValue,index, value)
                            },
                          }),
                        ]}
                      />
                      <ProFormText
                        label="Эл.адрес"
                        colProps={{ flex: "auto" }}
                        name={"email"}
                        rules={[
                          ({ getFieldValue }) => ({
                            validator(_, value) {
                              return validatorEmployee(getFieldValue,index, value)
                            },
                          }),
                          {
                            type: "email",
                            message: "Пожалуйста, ведите корректный E-mail!",
                          },
                        ]}
                      />
                    </ProFormGroup>
                  );
                }}
              </ProFormList>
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
                rules={[{ required: requiredUser }]}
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
                          name={"alcoLicensingSeries"}
                          colProps={{ md: 12, xl: 8 }}
                          rules={[{ required: requiredUser, max: 8 }]}
                        />

                        <ProFormText
                          label="Номер"
                          name={"alcoLicensingNumber"}
                          colProps={{ md: 12, xl: 8 }}
                          rules={[{ required: requiredUser, max: 12 }]}
                        />
                      </ProFormGroup>

                      <ProFormGroup>
                        <ProFormText
                          label="Лицензионный орган"
                          name={"alcoLicensingAuth"}
                          colProps={{ md: 18, xl: 12 }}
                          rules={[{ required: requiredUser }]}
                        />
                        <ProFormDateRangePicker
                          fieldProps={{
                            format: DateFormat.toStringDDDot,
                          }}
                          name="alcoDateRange"
                          label="Период действия"
                          colProps={{ md: 18, xl: 12 }}
                          rules={[{ required: requiredUser }]}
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
                            rules={[{ required: requiredUser }]}
                          />
                          <ProFormText
                            label={"КПП ОП"}
                            colProps={{ md: 10, xl: 6 }}
                            placeholder={"_ _ _ _ _ _ _ _ _ (9 цифр)"}
                            name={"kpp"}
                            rules={[{ required: requiredUser, max: 9 }]}
                          />
                          <ProFormText
                            label={"Площадь"}
                            colProps={{ md: 10, xl: 6 }}
                            placeholder={"Например, 10,1 кв.м."}
                            name={"square"}
                            rules={[{ required: requiredUser }]}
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
                    colProps={{ flex: "auto" }}
                    name={"waresFood"}
                    rules={[{ required: requiredUser }]}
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
                        colProps={{ flex: "auto" }}
                        name={"groupType"}
                        rules={[{ required: requiredUser }]}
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
                        colProps={{ flex: "auto" }}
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
                        rules={[{ required: requiredUser }]}
                        params={undefined}
                        debounceTime={undefined}
                        request={undefined}
                        valueEnum={undefined}
                      />
                    )}
                  </ProFormDependency>

                  <ProFormText
                    label="Торговые марки"
                    colProps={{ flex: "auto" }}
                    name={"brands"}
                  />
                  <ProFormSelect
                    label="Статус в отношении категории или ТМ"
                    colProps={{ flex: "auto" }}
                    name={"status"}
                    rules={[{ required: requiredUser }]}
                    options={
                      organizationStatusTMResponse?.data
                        ? organizationStatusTMResponse?.data
                        : []
                    }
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
                        GUID (хозяйствующего субъекта, а не площадки) поставщика
                        в базе Меркурий (обязателен для некоторых групп товаров)
                        <Link
                          href={"https://cerberus.vetrf.ru/cerberus/hs/"}
                          target="_blank"
                        >
                          Цербер
                        </Link>
                      </Space>
                    }
                    name={"mercuryGuid"}
                    rules={[{ required: requiredUser }]}
                  />
                ) : (
                  <></>
                );
              }}
            </ProFormDependency>

            <ProFormSelect
              label="Возможность производства товаров под Собственной торговой маркой (СТМ)"
              colProps={{ md: 18, xl: 12 }}
              name={"stm"}
              rules={[{ required: requiredUser }]}
              options={YesNoValues}
              params={undefined}
              debounceTime={undefined}
              request={undefined}
              valueEnum={undefined}
            />

            <ProFormSelect
              label="Вид коммерческого предложения * (Статус договора)"
              colProps={{ md: 18, xl: 12 }}
              name={"commercialOffer"}
              rules={[{ required: requiredUser }]}
              options={
                commercialOfferTypesResponse?.data
                  ? commercialOfferTypesResponse?.data
                  : []
              }
              params={undefined}
              debounceTime={undefined}
              request={undefined}
              valueEnum={undefined}
            />

            <ProFormSelect
              label="Возможность электронного обмена документами в системе EDI"
              name="edi"
              rules={[{ required: requiredUser }]}
              options={YesNoValues}
              params={undefined}
              debounceTime={undefined}
              request={undefined}
              valueEnum={undefined}
            />

            <ProFormSelect
              label="Наличие возможности печати маркировочных ярлыков с указанием штрих-кодов"
              name="barcodePossibility"
              rules={[{ required: requiredUser }]}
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
                    rules={[{ required: requiredUser }]}
                    options={
                      citiesResponse?.data
                        ? citiesResponse?.data?.map((c) => ({ value: c.id, label: c.value }))
                            .sort((a, b) => a.label.localeCompare(b.label))
                        : []
                    }
                    params={undefined}
                    debounceTime={undefined}
                    request={undefined}
                    valueEnum={undefined}
                  />

                  <ProFormSelect
                    label="Способ отправки грузов"
                    colProps={{ flex: "auto" }}
                    name="way"
                    rules={[{ required: requiredUser }]}
                    options={
                      methodSendingResponse?.data
                        ? methodSendingResponse?.data
                        : []
                    }
                    params={undefined}
                    debounceTime={undefined}
                    request={undefined}
                    valueEnum={undefined}
                  />

                  <ProFormSelect
                    label="Условия отправки грузов"
                    colProps={{ flex: "auto" }}
                    name="cond"
                    rules={[{ required: requiredUser }]}
                    options={
                      conditionsSendingResponse?.data
                        ? conditionsSendingResponse?.data
                        : []
                    }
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
                    // rules={[{ required: requiredUser }]}
                  />
                  <ProFormText
                    label={"% трансп. затрат от суммы отгрузки"}
                    colProps={{ flex: "auto" }}
                    name={"percent"}
                    placeholder={
                      "если доставка за свой счет указать % собств.затрат)"
                    }
                    // rules={[{ required: requiredUser }]}
                  />
                  <ProFormText
                    label={"Срок транспортировки груза, дней"}
                    colProps={{ flex: "auto" }}
                    name={"days"}
                    rules={[{ required: requiredUser }]}
                  />
                </ProFormGroup>
              </ProFormList>
            </ProCard>

            <ProCard
              title="Контактные данные для размещения заказов"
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
                    rules={[{ required: requiredUser }]}
                  />
                  <ProFormSelect
                    label="Сегменты"
                    colProps={{ flex: "auto" }}
                    name="segment"
                    rules={[{ required: requiredUser }]}
                    options={
                      waresGroupsResponse?.data
                        ? waresGroupsResponse?.data.map((w) => ({
                            value: w.groupId,
                            label: w.groupName,
                          }))
                        : []
                    }
                    params={undefined}
                    debounceTime={undefined}
                    request={undefined}
                    valueEnum={undefined}
                  />

                  <ProFormSelect
                    label="Города"
                    colProps={{ flex: "auto" }}
                    name="city"
                    rules={[{ required: requiredUser }]}
                    options={
                      citiesResponse?.data
                        ? citiesResponse?.data?.map((c) => ({ value: c.id, label: c.value }))
                            .sort((a, b) => a.label.localeCompare(b.label))
                        : []
                    }
                    params={undefined}
                    debounceTime={undefined}
                    request={undefined}
                    valueEnum={undefined}
                  />
                  <ProFormText
                    label={"ФИО, должность"}
                    colProps={{ flex: "auto" }}
                    name={"fio"}
                    rules={[{ required: requiredUser }]}
                  />
                  <ProFormText
                    label="Эл.адрес"
                    colProps={{ flex: "auto" }}
                    name={"email"}
                    rules={[
                      { required: requiredUser },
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
                        required: requiredUser,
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
                label="Бесплатная доставка поставщика до"
                colProps={{ md: 12, xl: 8 }}
                name="freeDelivery"
                rules={[{ required: requiredUser }]}
                options={
                  freeDeliveryResponse?.data ? freeDeliveryResponse?.data : []
                }
                params={undefined}
                debounceTime={undefined}
                request={undefined}
                valueEnum={undefined}
              />
              <ProFormDependency name={["freeDelivery"]}>
                {({ freeDelivery }) => {
                  const needCity = freeDeliveryResponse?.data.find(
                    (d) => d.value === freeDelivery
                  )?.needCity;
                  return needCity ? (
                    <ProFormSelect
                      label="Указать в каком городе"
                      colProps={{ flex: "auto" }}
                      name="deliveryCity"
                      rules={[{ required: requiredUser }]}
                      options={areasResponse?.data ? areasResponse?.data : []}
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
                label="Осуществляется ли поставщиком доставка товара на поддонах? "
                name="pallet"
                colProps={{ md: 12, xl: 8 }}
                rules={[{ required: requiredUser }]}
                options={YesNoValues}
                params={undefined}
                debounceTime={undefined}
                request={undefined}
                valueEnum={undefined}
              />
              <ProFormDependency name={["pallet"]}>
                {({ pallet }) => {
                  return pallet ? (
                    <ProFormSelect
                      label="Являются ли поддоны возвратной тарой"
                      name="palletsReturn"
                      colProps={{ md: 12, xl: 8 }}
                      rules={[{ required: requiredUser }]}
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
                rules={[{ required: requiredUser }]}
                options={tempModesResponse?.data ? tempModesResponse?.data : []}
                params={undefined}
                debounceTime={undefined}
                request={undefined}
                valueEnum={undefined}
              />
              <ProFormDependency name={["temperature"]}>
                {({ temperature }) => {
                  const needDetail = tempModesResponse?.data.find(
                    (d) => d.value === temperature
                  )?.needDetail;
                  return needDetail ? (
                    <ProFormText
                      rules={[{ required: requiredUser }]}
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

            <ProFormCheckbox
              name="personalAgree"
              rules={[{ required: requiredUser }]}
            >
              Настоящим при размещении (вводе) своих персональных данных на
              Интернет-сайте lkp-new.samberi.com я даю свое СОГЛАСИЕ на
              обработку своих персональных данных, указанных в настоящей Анкете,
              и подтверждаю, что даю такое согласие, действуя в своей воле и в
              своем интересе.
            </ProFormCheckbox>
          </StepsForm.StepForm>
          <StepsForm.StepForm name="step2" title={"Прикрепление файлов"}
            onFinish={async (values) => {
              
              // const confirmed = await modal.confirm({
              //   title: "Завершить заполнение анкеты?",
              //   centered: true,
              //   icon: <ExclamationCircleOutlined rev={undefined} />,
              //   okText: "Подтвердить",
              //   async onOk() {
              //     return await props.submitFirstStepRegistration(values);
                  
              //   },
              //   onCancel(){
              //     return false
              //   }
              // });
              return true
              // return confirmed
              // if(props.formId){
              // return true;
              // }
              // else{
              //   Modal.confirm({
              //     title: "Завершить заполнение анкеты?",
              //     centered: true,
              //     icon: <ExclamationCircleOutlined rev={undefined} />,
              //     okText: "Подтвердить",
              //     onOk() {
              //       return props.submitFirstStepRegistration(values);
                    
              //     },
              //     onCancel(){
              //       return false
              //     }
              //   });
                
              // }
              
            }}>
            <Text>Добавить файлы:</Text>
            {filesResponse?.data.map((f) => {
              return <ProFormUploadButton
                key={f.code}
                title="Загрузить"
                label={f.title}
                name={["file", f.code]}
                max={1} fileList={props.returnFileList(f.code)}
                fieldProps={{
                  customRequest: (options: UploadRequestOption<any>) =>
                    props.uploadFile(options, f.code),
                  onRemove: props.deleteFile,
                }}
                rules={[{ required: f.required }]}
              />
              })}
          </StepsForm.StepForm>
        </StepsForm>
      </Spin>
          
          {contextHolder}
    </div>
  );
};
