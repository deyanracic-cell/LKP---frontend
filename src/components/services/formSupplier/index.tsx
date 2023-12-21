import {
  AutoComplete,
  Input,
  Modal,
  Space,
  Spin,
  Typography,
  UploadFile, Form
} from "antd";
import "./styles.css";
import type { UploadRequestOption } from "rc-upload/lib/interface";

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
  ProFormItem,
  ProFormList,
  ProFormSelect,
  ProFormText,
  ProFormTimePicker,
  ProFormUploadButton,
  StepsForm,
} from "@ant-design/pro-components";
import { DateFormat, FromSupplierComponentProps } from "types";
import React, { Key, useState } from "react";
import { formSupplierApi } from "api/formSupplier/api";
import { commonApi } from "api/common/api";
import { getWaresGroupUniqueData } from "api/common/util";
import { MaskedInput } from "antd-mask-input";
import { ExclamationCircleOutlined } from "@ant-design/icons";
import { Button } from "antd/lib";
import { CheckboxChangeEvent } from "antd/lib/checkbox";

const { Text, Link, Title } = Typography;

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
    data: transferOfOwnershipResponse,
    isFetching: loadingTransferOfOwnership,
  } = formSupplierApi.endpoints.getTransferOfOwnership.useQuery();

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

  const { data: taxSystemsResponse, isFetching: loadingTaxSystems } =
    formSupplierApi.endpoints.getTaxSystems.useQuery();

  const { data: filesResponse, isFetching: loadingFiles } =
    formSupplierApi.endpoints.getFiles.useQuery();

  const { data: contactListResponse, isFetching: loadingContactList } =
    formSupplierApi.endpoints.getContacts.useQuery();

  const { data: commercialRulesResponse, isFetching: loadingCommercialRules } =
    formSupplierApi.endpoints.getCommercialTermsRules.useQuery();

  const { data: providersEdoResponse, isFetching: loadingProvidersEdo } =
    formSupplierApi.endpoints.getProvidersEdo.useQuery();

  const { data: formatsResponse, isFetching: loadingFormats } =
    formSupplierApi.endpoints.getFormats.useQuery();

  const { data: standardFormsResponse, isFetching: loadingStandardForms } =
    formSupplierApi.endpoints.getStandardForms.useQuery();

  const [typicalConditions, setTypicalConditions] = useState(false as any);
  const [prioritySegment, setPrioritySegment] = useState("");

  const [standardFileList, setStandardFileList] = useState<UploadFile[]>();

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

  const changePrioritySegment = (
    e: CheckboxChangeEvent,
    segmentValue: string
  ) => {
    setPrioritySegment(e.target.checked ? segmentValue : "");
    if (e.target.checked) {
      var listSegments = waresGroupsResponse?.data.find(
        (w) => w.groupId === segmentValue
      )?.segments[0];
      if (listSegments) {
        var stadardForm = standardFormsResponse?.data.find((f) =>
          //@ts-ignore
          f.segments.includes(listSegments)
        );
      }
      if (!stadardForm) {
        stadardForm = standardFormsResponse?.data.find(
          (f) => !f.segments.length
        );
      }
      setStandardFileList([
        {
          uid: "-1",
          name: stadardForm?.title ? stadardForm?.title : "",
          status: "done",
          url: stadardForm?.link,
        },
      ]);
    }
  };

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

  const validatorEmployee = (
    getFieldValue: (name: any) => any,
    index: number,
    value: any
  ) => {
    const code = getFieldValue(["employees", index, "code"]);
    const required = contactListResponse?.data.find(
      (u) => u.id === code
    )?.required;
    if (!value && required) {
      return Promise.reject();
    }
    return Promise.resolve();
  };

  const YesNoValuesTypical = (typicalConditionYes: boolean) => [
    {
      value: true,
      label: "Да",
      typicalCondition: typicalConditionYes,
    },
    {
      value: false,
      label: "Нет",
      typicalCondition: !typicalConditionYes,
    },
  ];

  const onChangeTypicalConditions = (key: string, options: any, value: any) => {
    let newObj = { ...typicalConditions };
    if (value === undefined) {
      delete newObj[key];
    } else {
      const method = options.find((m: any) => m.value === value);
      newObj = Object.assign(newObj, {
        [key]: method?.typicalCondition,
      });
    }
    setTypicalConditions(newObj);
  };

  const onChangeRulesTypicalConditions = (key: string, value: any) => {
    let newObj = { ...typicalConditions };
    if (value === undefined) {
      delete newObj[key];
    } else {
      const rule = commercialRulesResponse?.data.find((r) => r.name === key);
      let bool = false;
      if (!rule) {
        bool = true;
      } else if (
        value >= rule.typicalConditionMin &&
        value <= rule.typicalConditionMax
      ) {
        bool = true;
      }
      newObj = Object.assign(newObj, {
        [key]: bool,
      });
    }
    setTypicalConditions(newObj);
  };

  const propsTypicalConditions = (key: string) => {
    return {
      ...(typicalConditions &&
        key in typicalConditions && {
          // hasFeedback: true, //<--- you can set this only to true if result is success
          className: "typical-condiitions",
          help: typicalConditions[key] ? (
            <span className="typical-condiitions">Выбрано типовое условие</span>
          ) : (
            "Выбрано нетиповое условие"
          ),
          validateStatus: typicalConditions[key] ? "success" : "warning",
        }),
    };
  };

  const propsRulesCommercialTerms = (key: string) => {
    const rule = commercialRulesResponse?.data.find((r) => r.name === key);

    return {
      ...(rule &&
        "min" in rule && {
          min: rule.min,
        }),
      ...(rule &&
        "max" in rule && {
          max: rule.max,
        }),
      ...(rule &&
        rule.initialValue && {
          initialValue: rule.initialValue,
        }),
    };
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
          loadingFiles ||
          loadingContactList ||
          loadingTransferOfOwnership ||
          loadingCommercialRules ||
          loadingProvidersEdo ||
          loadingFormats ||
          loadingStandardForms
        }
      >
        <StepsForm
          formMapRef={props.formMapRef}
          containerStyle={{ width: "100%" }}
          onCurrentChange={(current: number) => {
            document
              .getElementsByClassName("ant-page-header-heading-title")[0]
              .scrollIntoView();
          }}
          onFinish={async (values) => {
            return await props.submitForm(values);
            // return Promise.resolve(true);
          }}
          submitter={{
            render: (_, dom) => {
              const buttons = (
                // _.step === 0 ? (
                <Button
                  disabled={props.disabledForm}
                  onClick={() =>
                    props.validateAndsubmitFirstStepRegistration(_.step)
                  }
                >
                  Временно сохранить
                </Button>
              );
              // ) : (
              //   <></>
              // );
              return (
                <>
                  {React.Children.map(dom, (child, i) =>
                    React.cloneElement(child, {
                      children: renameButton(child.key, child.props.children),
                      disabled:
                        child.key === "submit" ? props.disabledForm : false,
                    })
                  )}
                  {buttons}
                </>
              );
            },
          }}
        >
          <StepsForm.StepForm
            dateFormatter={"string"}
            disabled={props.disabledForm}
            name="step1"
            scrollToFirstError={true}
            title="Общие сведения"
            grid={true}
            initialValues={{
              alcoTable: [{}],
              waresGroups: [{}],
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
                              return validatorEmployee(
                                getFieldValue,
                                index,
                                value
                              );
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
                              return validatorEmployee(
                                getFieldValue,
                                index,
                                value
                              );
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
                              return validatorEmployee(
                                getFieldValue,
                                index,
                                value
                              );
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
                              return validatorEmployee(
                                getFieldValue,
                                index,
                                value
                              );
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
                      />
                    )}
                  </ProFormDependency>
                  <ProFormDependency name={["waresFood", "groupType"]}>
                    {(depValues) => (
                      <ProFormSelect
                        label="Сегменты"
                        colProps={{ flex: "auto" }}
                        name={"segmentType"}
                        // onChange={()}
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
                      />
                    )}
                  </ProFormDependency>

                  <ProFormDependency name={["segmentType"]}>
                    {(depValues) => (
                      <>
                        <ProFormCheckbox
                          name="priority"
                          colProps={{ flex: "auto" }}
                          // style={{ textAlign: "center" }}
                          label="Приоритетный"
                          rules={[{ required: prioritySegment ? false : true }]}
                          disabled={
                            depValues.segmentType &&
                            (!prioritySegment ||
                              prioritySegment === depValues.segmentType)
                              ? false
                              : true
                          }
                          fieldProps={{
                            onChange: (e) =>
                              changePrioritySegment(e, depValues.segmentType),
                          }}
                        />
                        {/* не знаю почему не работает */}
                        <ProFormSelect
                          mode="multiple"
                          name="segments"
                          fieldProps={{
                            value: waresGroupsResponse?.data.find(
                              (w) => w.groupId === depValues.segmentType
                            )?.segments,
                          }}
                        />
                      </>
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
              mode={"multiple"}
              label="Формат торговой сети для поставок (Суперсторы «Самбери, супермаркеты «Самбери /Spar», дискаунтеры «Близкий», минимаркеты «Раз-Два».)"
              name={"format"}
              rules={[{ required: requiredUser }]}
              options={formatsResponse?.data}
            />

            <ProFormSelect
              label="Возможность производства товаров под Собственной торговой маркой (СТМ)"
              colProps={{ md: 18, xl: 12 }}
              name={"stm"}
              rules={[{ required: requiredUser }]}
              options={YesNoValues}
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
            />

            <ProFormSelect
              label="Возможность электронного обмена документами в системе EDI"
              name="edi"
              rules={[{ required: requiredUser }]}
              options={YesNoValues}
            />

            <ProFormSelect
              label="Подтверждаю возможность работы с юридически значимыми документами по ЭДО"
              name="edo"
              rules={[{ required: requiredUser }]}
              options={YesNoValues}
            />

            <ProFormDependency name={["edo"]}>
              {({ edo }) => {
                return (
                  <>
                    <ProFormSelect
                      label="Провайдер EDI/ЭДО"
                      name="providerEdo"
                      rules={[{ required: edo ? true : false }]}
                      options={providersEdoResponse?.data.map((p) => ({
                        value: p.code,
                        label: p.name,
                      }))}
                    />
                    <ProFormText
                      label={"ID в системе ЭДО"}
                      tooltip={
                        "ID контрагента можно скопировать из системы Контур.Диадок, СБИС или других провайдеров"
                      }
                      name={"idEdo"}
                      rules={[
                        { required: edo ? true : false },
                        {
                          //более 10 символов, и минимум 1 цифра и 1 буква
                          message:
                            "Некорректно заполнено поле (не менее 10 символов, и среди них не все буквы, и не все цифры)",
                          pattern: new RegExp(
                            "^(?=.{10,})(?=.*[a-zA-Z])(?=.*\\d)^[a-zA-Z\\d]+$"
                          ),
                        },
                      ]}
                    />
                  </>
                );
              }}
            </ProFormDependency>

            <ProFormSelect
              label="Наличие возможности печати маркировочных ярлыков с указанием штрих-кодов"
              name="barcodePossibility"
              rules={[{ required: requiredUser }]}
              options={YesNoValues}
            />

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

          <StepsForm.StepForm
            name="step2"
            title={"Технические условия сотрудничества"}
            disabled={props.disabledForm}
            scrollToFirstError={true}
            dateFormatter={"string"}
            grid={true}
            initialValues={{
              schemeTable: [{}],
              contactOfProviderTable: [{}],
            }}
          >
            <Text strong italic style={{ fontSize: 18 }}>
              {/* <Title level={4}> */}
              Если ниже будут выбраны типовые условия сотрудничества, вам будет
              предложено заключить типовой договор поставки с возможностью его
              подписания в ЭДО в течение 3 рабочих дней. Если условия будут
              выбраны нетиповые или вы выберите возможность составления листа
              разногласий к договору поставки, то срок согласования может
              составить не менее 10 рабочих дней
              {/* </Title> */}
            </Text>
            <ProCard
              title="Предлагаемая транспортная схема поставок в города присутствия магазинов сети"
              bordered
              headerBordered
              style={{
                marginBlockEnd: 24,
                marginBlockStart: 24,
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
                        ? citiesResponse?.data
                            ?.filter((c) => c.presence)
                            .map((c) => ({ value: c.id, label: c.value }))
                        : []
                    }
                  />

                  <ProFormSelect
                    label="Способ отправки грузов"
                    colProps={{ flex: "auto" }}
                    name="way"
                    rules={[{ required: requiredUser }]}
                    onChange={(v) =>
                      onChangeTypicalConditions(
                        "way",
                        methodSendingResponse?.data,
                        v
                      )
                    }
                    {...propsTypicalConditions("way")}
                    options={
                      methodSendingResponse?.data
                        ? methodSendingResponse?.data
                        : []
                    }
                  />

                  <ProFormSelect
                    label="Условия отправки грузов"
                    colProps={{ flex: "auto" }}
                    name="cond"
                    rules={[{ required: requiredUser }]}
                    onChange={(v) =>
                      onChangeTypicalConditions(
                        "cond",
                        conditionsSendingResponse?.data,
                        v
                      )
                    }
                    {...propsTypicalConditions("cond")}
                    options={
                      conditionsSendingResponse?.data
                        ? conditionsSendingResponse?.data
                        : []
                    }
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
                  />

                  <ProFormSelect
                    label="Города"
                    colProps={{ flex: "auto" }}
                    name="city"
                    rules={[{ required: requiredUser }]}
                    options={
                      citiesResponse?.data
                        ? citiesResponse?.data
                            ?.filter((c) => c.presence)
                            .map((c) => ({ value: c.id, label: c.value }))
                        : []
                    }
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
                  <ProFormText
                    name="phone"
                    label={"Телефон"}
                    colProps={{ flex: "auto" }}
                    rules={[
                      {
                        required: requiredUser,
                        // pattern: new RegExp(
                        //   "^\\+7 \\d{3} \\d{3} \\d{2} \\d{2}$"
                        // ),
                      },
                    ]}
                  />
                  {/* <ProFormItem
                    name="phone"
                    label={"Телефон"}
                    rules={[
                      {
                        required: requiredUser,
                        // pattern: new RegExp(
                        //   "^\\+7 \\d{3} \\d{3} \\d{2} \\d{2}$"
                        // ),
                      },
                    ]}
                  >
                    <MaskedInput mask={"+7 000 000 00 00"} disabled={true} />
                  </ProFormItem> */}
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
                onChange={(v) =>
                  onChangeTypicalConditions(
                    "freeDelivery",
                    freeDeliveryResponse?.data,
                    v
                  )
                }
                {...propsTypicalConditions("freeDelivery")}
                options={
                  freeDeliveryResponse?.data ? freeDeliveryResponse?.data : []
                }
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
                      options={
                        citiesResponse?.data
                          ? citiesResponse?.data?.map((c) => ({
                              value: c.id,
                              label: c.value,
                            }))
                          : []
                      }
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
                onChange={(v) =>
                  onChangeTypicalConditions(
                    "pallet",
                    YesNoValuesTypical(true),
                    v
                  )
                }
                {...propsTypicalConditions("pallet")}
                options={YesNoValuesTypical(true)}
              />
              <ProFormDependency name={["pallet"]}>
                {({ pallet }) => {
                  return pallet ? (
                    <ProFormSelect
                      label="Являются ли поддоны возвратной тарой"
                      name="palletsReturn"
                      colProps={{ md: 12, xl: 8 }}
                      rules={[{ required: requiredUser }]}
                      onChange={(v) =>
                        onChangeTypicalConditions(
                          "palletsReturn",
                          YesNoValuesTypical(false),
                          v
                        )
                      }
                      {...propsTypicalConditions("palletsReturn")}
                      options={YesNoValuesTypical(false)}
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
                onChange={(v) =>
                  onChangeTypicalConditions(
                    "temperature",
                    tempModesResponse?.data,
                    v
                  )
                }
                {...propsTypicalConditions("temperature")}
                options={tempModesResponse?.data ? tempModesResponse?.data : []}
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
          </StepsForm.StepForm>

          <StepsForm.StepForm
            name="step3"
            title={"Коммерческие условия"}
            disabled={props.disabledForm}
            scrollToFirstError={true}
            grid={true}
            onFinish={async (values) => {
              if (props.formId) {
                return true;
                // await props.submitFirstStepRegistration(values);
              } else {
                const confirmed = await modal.confirm({
                  title:
                    "Для следующего шага необходимо сохранить анкету. Сохранить?",
                  centered: true,
                  icon: <ExclamationCircleOutlined rev={undefined} />,
                  okText: "Подтвердить",
                  async onOk() {
                    return await props.submitStepRegistration(2);
                  },
                  onCancel() {
                    return false;
                  },
                });
                return confirmed;
              }
            }}
          >
            {/* это чтобы прогрузились initialValue */}
            {commercialRulesResponse?.data ? (
              <>
                <ProFormDigit
                  label="Планируемая стартовая отсрочка платежа"
                  name="defermentOfPayment"
                  fieldProps={{
                    addonAfter: "дней",
                    onChange: (v) =>
                      onChangeRulesTypicalConditions("defermentOfPayment", v),
                  }}
                  colProps={{ md: 18, xl: 12 }}
                  rules={[{ required: requiredUser }]}
                  {...propsRulesCommercialTerms("defermentOfPayment")}
                  {...propsTypicalConditions("defermentOfPayment")}
                />
                <ProFormSelect
                  label="Переход права собственности"
                  // colProps={{ flex: "auto" }}
                  name="transferOfOwnership"
                  rules={[{ required: requiredUser }]}
                  onChange={(v) =>
                    onChangeTypicalConditions(
                      "transferOfOwnership",
                      transferOfOwnershipResponse?.data,
                      v
                    )
                  }
                  {...propsTypicalConditions("transferOfOwnership")}
                  options={
                    transferOfOwnershipResponse?.data
                      ? transferOfOwnershipResponse?.data
                      : []
                  }
                />
                <ProFormDigit
                  label="Штраф за недопоставку, % от суммы недопоставленного товара"
                  name="underSupplyGoods"
                  // initialValue={22.22}
                  fieldProps={{
                    addonAfter: "%",
                    onChange: (v) =>
                      onChangeRulesTypicalConditions("underSupplyGoods", v),
                  }}
                  colProps={{ md: 18, xl: 12 }}
                  rules={[{ required: requiredUser }]}
                  {...propsRulesCommercialTerms("underSupplyGoods")}
                  {...propsTypicalConditions("underSupplyGoods")}
                />
                <ProFormDigit
                  label="Штраф за недопоставку на промо"
                  name="underSupplyPromo"
                  fieldProps={{
                    addonAfter: "%",
                    onChange: (v) =>
                      onChangeRulesTypicalConditions("underSupplyPromo", v),
                  }}
                  colProps={{ md: 18, xl: 12 }}
                  rules={[{ required: requiredUser }]}
                  {...propsRulesCommercialTerms("underSupplyPromo")}
                  {...propsTypicalConditions("underSupplyPromo")}
                />
                <ProFormDigit
                  label="Согласованный уровень сервиса по заказам"
                  name="serviceForOrders"
                  fieldProps={{
                    addonAfter: "%",
                    onChange: (v) =>
                      onChangeRulesTypicalConditions("serviceForOrders", v),
                  }}
                  colProps={{ md: 18, xl: 12 }}
                  rules={[{ required: requiredUser }]}
                  {...propsRulesCommercialTerms("serviceForOrders")}
                  {...propsTypicalConditions("serviceForOrders")}
                />
                <ProFormDigit
                  label="Штраф за нарушение поставщиком сроков выплаты согласованных Сторонами премий и услуг"
                  name="penaltyPaymentPremiums"
                  fieldProps={{
                    addonAfter: "%",
                    onChange: (v) =>
                      onChangeRulesTypicalConditions(
                        "penaltyPaymentPremiums",
                        v
                      ),
                  }}
                  colProps={{ md: 18, xl: 12 }}
                  rules={[{ required: requiredUser }]}
                  {...propsRulesCommercialTerms("penaltyPaymentPremiums")}
                  {...propsTypicalConditions("penaltyPaymentPremiums")}
                />
                <ProFormDigit
                  label="Штраф за нарушение Покупателем сроков оплаты за товар"
                  name="penaltyPaymentGoods"
                  fieldProps={{
                    addonAfter: "%",
                    onChange: (v) =>
                      onChangeRulesTypicalConditions("penaltyPaymentGoods", v),
                  }}
                  colProps={{ md: 18, xl: 12 }}
                  rules={[{ required: requiredUser }]}
                  {...propsRulesCommercialTerms("penaltyPaymentGoods")}
                  {...propsTypicalConditions("penaltyPaymentGoods")}
                />
                <ProFormDigit
                  label="Штраф за не уведомление Покупателя об отгрузке алкогольной продукции"
                  name="penaltyShipmentAlco"
                  fieldProps={{
                    addonAfter: "%",
                    onChange: (v) =>
                      onChangeRulesTypicalConditions("penaltyShipmentAlco", v),
                  }}
                  colProps={{ md: 18, xl: 12 }}
                  rules={[{ required: requiredUser }]}
                  {...propsRulesCommercialTerms("penaltyShipmentAlco")}
                  {...propsTypicalConditions("penaltyShipmentAlco")}
                />
                <ProFormDigit
                  label="Штраф за не уведомление или просрочку уведомления о складе алкогольной продукции"
                  name="penaltyAlcoWarehouse"
                  fieldProps={{
                    addonAfter: "%",
                    onChange: (v) =>
                      onChangeRulesTypicalConditions("penaltyAlcoWarehouse", v),
                  }}
                  colProps={{ md: 18, xl: 12 }}
                  rules={[{ required: requiredUser }]}
                  {...propsRulesCommercialTerms("penaltyAlcoWarehouse")}
                  {...propsTypicalConditions("penaltyAlcoWarehouse")}
                />
                <ProFormDigit
                  label="Штраф в случае нарушения условий поставлять товары, загруженными на поддон"
                  name="penaltyLoadedPallet"
                  fieldProps={{
                    addonAfter: "руб",
                    onChange: (v) =>
                      onChangeRulesTypicalConditions("penaltyLoadedPallet", v),
                  }}
                  colProps={{ md: 18, xl: 12 }}
                  rules={[{ required: requiredUser }]}
                  {...propsRulesCommercialTerms("penaltyLoadedPallet")}
                  {...propsTypicalConditions("penaltyLoadedPallet")}
                />
                <ProFormDigit
                  label="Штраф за недостоверные данные в карточке Поставщика"
                  name="penaltyWrongDataSupplier"
                  fieldProps={{
                    addonAfter: "руб",
                    onChange: (v) =>
                      onChangeRulesTypicalConditions(
                        "penaltyWrongDataSupplier",
                        v
                      ),
                  }}
                  colProps={{ md: 18, xl: 12 }}
                  rules={[{ required: requiredUser }]}
                  {...propsRulesCommercialTerms("penaltyWrongDataSupplier")}
                  {...propsTypicalConditions("penaltyWrongDataSupplier")}
                />
                <ProFormDigit
                  label="Штраф за недостоверные данные в карточке товара"
                  name="penaltyWrongDataGoods"
                  fieldProps={{
                    addonAfter: "руб",
                    onChange: (v) =>
                      onChangeRulesTypicalConditions(
                        "penaltyWrongDataGoods",
                        v
                      ),
                  }}
                  colProps={{ md: 18, xl: 12 }}
                  rules={[{ required: requiredUser }]}
                  {...propsRulesCommercialTerms("penaltyWrongDataGoods")}
                  {...propsTypicalConditions("penaltyWrongDataGoods")}
                />
                <ProFormDigit
                  label="Штраф за подлог товара"
                  name="penaltyForgeryGoods"
                  fieldProps={{
                    addonAfter: "руб",
                    onChange: (v) =>
                      onChangeRulesTypicalConditions("penaltyForgeryGoods", v),
                  }}
                  colProps={{ md: 18, xl: 12 }}
                  rules={[{ required: requiredUser }]}
                  {...propsRulesCommercialTerms("penaltyForgeryGoods")}
                  {...propsTypicalConditions("penaltyForgeryGoods")}
                />
                <ProFormDigit
                  label="Сроки по договору поставки. Период фиксирования цен"
                  name="priceFixingPeriod"
                  fieldProps={{
                    addonAfter: "дней",
                    onChange: (v) =>
                      onChangeRulesTypicalConditions("priceFixingPeriod", v),
                  }}
                  colProps={{ md: 18, xl: 12 }}
                  rules={[{ required: requiredUser }]}
                  {...propsRulesCommercialTerms("priceFixingPeriod")}
                  {...propsTypicalConditions("priceFixingPeriod")}
                />
                <ProFormDigit
                  label="Период уведомления об изменении ассортимента поставляемой продукции"
                  name="periodChangesGoods"
                  fieldProps={{
                    addonAfter: "дней",
                    // onChange: (v) =>
                    //   onChangeRulesTypicalConditions("periodChangesGoods", v),
                  }}
                  colProps={{ md: 18, xl: 12 }}
                  rules={[{ required: requiredUser }]}
                  // {...propsRulesCommercialTerms("periodChangesGoods")}
                  // {...propsTypicalConditions("periodChangesGoods")}
                />
                <ProFormDigit
                  label="Период уведомления о расторжении договора Поставщиком"
                  name="periodTerminationContract"
                  fieldProps={{
                    addonAfter: "дней",
                    onChange: (v) =>
                      onChangeRulesTypicalConditions(
                        "periodTerminationContract",
                        v
                      ),
                  }}
                  colProps={{ md: 18, xl: 12 }}
                  rules={[{ required: requiredUser }]}
                  {...propsRulesCommercialTerms("periodTerminationContract")}
                  {...propsTypicalConditions("periodTerminationContract")}
                />
            
                <ProFormGroup size={"small"}>
                  <ProFormSelect
                    label="Подтвердить согласие на подписание типовой формы договора поставки Покупателя"
                    colProps={{ md: 18, xl: 12 }}
                    name={"signingStandardForm"}
                    rules={[{ required: requiredUser }]}
                    options={[
                      {
                        value: true,
                        label: "Подтверждаю",
                      },
                      {
                        value: false,
                        label: "Отказаться",
                      },
                    ]}
                  />
                  {standardFileList ? (
                    <ProFormUploadButton
                      max={1}
                      fileList={standardFileList}
                      colProps={{ flex: "auto" }}
                      fieldProps={{showUploadList: {showRemoveIcon: false}}}
                    />
                  ) : (
                    ""
                  )}
                </ProFormGroup>
              </>
            ) : (
              <></>
            )}
          </StepsForm.StepForm>

          <StepsForm.StepForm
            name="step4"
            title={"Дополнительные документы"}
            disabled={props.disabledForm}
            scrollToFirstError={true}
          >
            <ProCard
              title="Добавить файлы"
              bordered
              headerBordered
              style={{
                marginBlockEnd: 24,
              }}
            >
              {filesResponse?.data.map((f) => {
                return (
                  <ProFormUploadButton
                    key={f.code}
                    title="Загрузить"
                    label={f.title}
                    name={["files", f.code]}
                    max={1}
                    fileList={props.returnFileList(f.code)}
                    fieldProps={{
                      customRequest: (options: UploadRequestOption<any>) =>
                        props.uploadFile(options, f.code),
                      onRemove: props.deleteFile,
                    }}
                    rules={[{ required: f.required }]}
                  />
                );
              })}
            </ProCard>
          </StepsForm.StepForm>
        </StepsForm>
      </Spin>

      {contextHolder}
    </div>
  );
};
