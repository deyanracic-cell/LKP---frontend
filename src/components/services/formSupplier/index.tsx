import {
  AutoComplete,
  Modal,
  Space,
  Spin,
  Typography,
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
import React, { Key } from "react";
import { formSupplierApi } from "api/formSupplier/api";
import { commonApi } from "api/common/api";
import { getWaresGroupUniqueData } from "api/common/util";
import { Button } from "antd/lib";
import { ValidateStatus } from "antd/lib/form/FormItem";
import { IValueLabelTypical } from "api/formSupplier/types";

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

  // const requiredUser = true;
    const requiredUser = false

  const returnStandardFileList = () => {
    const waresGroups = props.formMapRef.current.length
      ? props.formMapRef.current[0].current?.getFieldValue("waresGroups")
      : undefined;
    if (
      !waresGroups ||
      waresGroups.length === 0 ||
      Object.keys(waresGroups[0]).length === 0
    ) {
      return "";
    }
    const segmentValue = waresGroups[0].segmentType;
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
      stadardForm = standardFormsResponse?.data.find((f) => !f.segments.length);
    }
    // return [
    //   {
    //     uid: "-1",
    //     name: stadardForm?.title ? stadardForm?.title : "",
    //     status: "done" as UploadFileStatus,
    //     url: stadardForm?.link,
    //   },
    // ];
    return stadardForm?.link ? stadardForm?.link : "";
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
      // return Promise.reject(new Error("Поле обязательно для заполнения"))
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

  const isTypicalConditions = (value: any, options: any) => {
    if (value === undefined) {
      return false;
    } else {
      const method = options?.find((m: any) => m.value === value);
      return method?.typicalCondition;
    }
  };

  const returnPropsTypicalConditions = (
    isTypical: boolean | undefined,
    value: any
  ) => {
    const signingStandardForm = props.formMapRef.current.length
      ? props.formMapRef.current[1].current?.getFieldValue(
          "signingStandardForm"
        )
      : undefined; // hus временно закоммитил
    // const signingStandardForm = undefined; // hus временно
    return {
      ...{
        rules: [
          {
            required: requiredUser,
          },

          {
            validator: (_: any, value: string) => {
              if (value === undefined || isTypical || !signingStandardForm) {
                return Promise.resolve();
              }
              return Promise.reject(
                new Error(
                  "Поскольку вы подтвердили согласие заключить типовой договор поставки, мы не можем сохранить Анкету с выбранным нетиповым значением, пожалуйста, выберите типовое значение или отмените согласие на типовой договор"
                )
              );
            },
          },
        ],
      },
      ...(value !== undefined && {
        // className: "typical-conditions",
        help: isTypical ? (
          <span className="typical-conditions">Выбрано типовое условие</span>
        ) : signingStandardForm ? (
          "Поскольку вы подтвердили согласие заключить типовой договор поставки, мы не можем сохранить Анкету с выбранным нетиповым значением, пожалуйста, выберите типовое значение или отмените согласие на типовой договор"
        ) : (
          "Выбрано нетиповое условие"
        ),
        validateStatus: isTypical
          ? "success"
          : signingStandardForm
          ? "error"
          : ("warning" as ValidateStatus),
      }),
    };
  };

  const propsTypicalConditions = (value: any, options: any) => {
    const isTypical = isTypicalConditions(value, options);
    return {
      ...returnPropsTypicalConditions(isTypical, value),
      ...(value !== undefined && {
        className: "typical-conditions",
      }),
    };
  };
  const optionsDisabled = (options: IValueLabelTypical[] | undefined) => {
      const signingStandardForm = props.formMapRef.current.length
          ? props.formMapRef.current[1].current?.getFieldValue(
                'signingStandardForm'
            )
          : undefined // hus временно закоммитил

      // const signingStandardForm = undefined // hus временно

      return options
          ? options.map((o) => ({
                label: o.label,
                value: o.value,
                disabled: signingStandardForm ? !o.typicalCondition : false,
            }))
          : []
  };

  const isRulesCommonTypicalConditions = (key: string, value: any) => {
    if (value === undefined) {
      return false;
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
      return bool;
    }
  };

  const isRulesTypicalConditions = (key: string, value: any) => {
    if (["defermentOfPayment", "periodChangesGoods"].includes(key)) {
      const waresGroups =
        props.formMapRef.current[0].current?.getFieldValue("waresGroups");
      if (
        !waresGroups ||
        waresGroups.length === 0 ||
        Object.keys(waresGroups[0]).length === 0
      ) {
        return true;
      }
      const segmentValue = waresGroups[0].segmentType;
      var waresGroupResponse = waresGroupsResponse?.data.find(
        (w) => w.groupId === segmentValue
      );
      if (key === "defermentOfPayment") {
        if (
          waresGroupResponse?.paymentDeferment &&
          waresGroupResponse?.paymentDeferment > value
        ) {
          return false;
        } else {
          return true;
        }
      } else if (key === "periodChangesGoods") {
        const code =
          waresGroupResponse?.waresType === "FOOD"
            ? "periodChangesGoodsFood"
            : "periodChangesGoodsNonFood";
        return isRulesCommonTypicalConditions(code, value);
      }
    } else {
      return isRulesCommonTypicalConditions(key, value);
    }
  };

  const propsRulesTypicalConditions = (
    value: any,
    key: string,
    addonAfter: string
  ) => {
    const isTypical = isRulesTypicalConditions(key, value);
    return {
      ...returnPropsTypicalConditions(isTypical, value),
      ...{
        fieldProps: {
          addonAfter: addonAfter,
        },
      },
      ...(value !== undefined && {
        // hasFeedback: true, //<--- you can set this only to true if result is success

        fieldProps: { className: "typical-conditions", addonAfter: addonAfter },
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
                  containerStyle={{ width: '100%' }}
                  onCurrentChange={(current: number) => {
                      document
                          .getElementsByClassName(
                              'ant-page-header-heading-title'
                          )[0]
                          .scrollIntoView()
                  }}
                  onFinish={async (values) => {
                      return await props.submitForm(values)
                  }}
                  submitter={{
                      render: (_, dom) => {
                          const buttons = (
                              <Button
                                  disabled={props.disabledForm}
                                  onClick={() =>
                                      props.validateAndsubmitFirstStepRegistration(
                                          _.step
                                      )
                                  }
                              >
                                  Сохранить
                              </Button>
                          )
                          return (
                              <>
                                  {React.Children.map(dom, (child, i) =>
                                      React.cloneElement(child, {
                                          children: renameButton(
                                              child.key,
                                              child.props.children
                                          ),
                                          disabled:
                                              child.key === 'submit'
                                                  ? props.disabledForm
                                                  : false,
                                      })
                                  )}
                                  {buttons}
                              </>
                          )
                      },
                  }}
              >
                  <StepsForm.StepForm
                      dateFormatter={'string'}
                      disabled={props.disabledForm}
                      name="step1"
                      scrollToFirstError={true}
                      title="Общие сведения"
                      grid={true}
                      initialValues={{
                          alcoTable: [],
                          waresGroups: [{}],
                      }}
                      onFinish={async (values) => {
                          return await props.submitStepRegistration(0, false)
                      }}
                      // size="small"
                  >
                      <ProFormItem
                          name="fullName"
                          label="Полное наименование"
                          style={{ width: '100%' }}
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
                                  const data = infoByName?.result[value].data
                                  props.formMapRef.current[0].current.setFieldsValue(
                                      {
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
                                      }
                                  )
                              }}
                              onSearch={(text) => infoByNamePerformFetch(text)}
                          />
                      </ProFormItem>
                      <ProFormText
                          label="Сокращенное наименование"
                          placeholder={
                              'Название, организационно-правовая форма'
                          }
                          name={'shortName'}
                          rules={[{ required: requiredUser }]}
                      />
                      <ProFormSelect
                          label="Вид поставщика"
                          name={'type'}
                          rules={[{ required: requiredUser }]}
                          options={
                              OrganizationTypesResponse?.data
                                  ? OrganizationTypesResponse.data
                                  : []
                          }
                      />
                      <ProFormText
                          label="Наименование холдинга (если поставщик входит в холдинг)"
                          name={'holdingName'}
                          rules={[{ required: requiredUser }]}
                      />
                      <ProFormText
                          label="Предыдущее название поставщика (в случае смены юридического лица поставщика)"
                          name={'previousName'}
                          rules={[{ required: requiredUser }]}
                      />
                      <ProFormText
                          label="ИНН"
                          colProps={{ md: 18, xl: 12 }}
                          name={'inn'}
                          rules={[{ required: requiredUser }]}
                      />
                      <ProFormText
                          label="КПП"
                          colProps={{ md: 18, xl: 12 }}
                          name={'kpp'}
                          rules={[{ required: requiredUser, max: 9 }]}
                      />
                      <ProFormText
                          label="ОГРН"
                          colProps={{ md: 18, xl: 12 }}
                          name={'ogrn'}
                          rules={[{ required: requiredUser, max: 15 }]}
                      />
                      <ProFormText
                          label="ОКПО"
                          colProps={{ md: 18, xl: 12 }}
                          name={'okpo'}
                          rules={[{ required: requiredUser, max: 10 }]}
                      />
                      <ProFormSelect
                          label="Плательщик НДС"
                          name={'nds'}
                          rules={[{ required: requiredUser }]}
                          colProps={{ md: 12, xl: 6 }}
                          options={YesNoValues}
                      />
                      <ProFormDependency name={['nds']}>
                          {({ nds }) => {
                              return (
                                  <ProFormSelect
                                      label="Система налогообложения"
                                      name={'taxWay'}
                                      colProps={{ md: 12, xl: 8 }}
                                      rules={[{ required: requiredUser }]}
                                      options={taxSystemsResponse?.data.filter(
                                          (t) => t.payerVAT === Boolean(nds)
                                      )}
                                  />
                              )
                          }}
                      </ProFormDependency>
                      <ProFormDatePicker
                          name="companyCreatedDate"
                          fieldProps={{
                              format: DateFormat.toStringDDDot,
                          }}
                          label="Дата создания компании (холдинга)"
                          rules={[{ required: requiredUser }]}
                      />
                      <ProFormText
                          label="Юр. адрес (адрес регистрации)"
                          name={'jurAddr'}
                          placeholder={
                              'Индекс, город, улица, дом, корпус или строение, номер офиса или квартиры'
                          }
                          rules={[{ required: requiredUser }]}
                      />
                      <ProFormText
                          label="Фактическое местонахождение офиса"
                          name={'officeAddr'}
                          placeholder={
                              'Индекс, город, улица, дом, корпус или строение, номер офиса или квартиры'
                          }
                          rules={[{ required: requiredUser }]}
                      />
                      <ProFormText
                          label="Почтовый адрес"
                          name={'postAddr'}
                          placeholder={
                              'Индекс, город, улица, дом, корпус или строение, номер офиса или квартиры'
                          }
                          rules={[{ required: requiredUser }]}
                      />
                      <ProFormText
                          label="Сайт компании"
                          name={'site'}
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
                                  name={'mainCurrentAccount'}
                                  colProps={{ md: 12, xl: 6 }}
                                  rules={[{ required: requiredUser, max: 20 }]}
                              />
                              <ProFormText
                                  label="В"
                                  name={'bank'}
                                  colProps={{ md: 12, xl: 6 }}
                                  rules={[{ required: requiredUser }]}
                              />
                              <ProFormText
                                  label="Корреспондентский счет"
                                  name={'correspondentAccount'}
                                  colProps={{ md: 12, xl: 6 }}
                                  rules={[{ required: requiredUser, max: 20 }]}
                              />
                              <ProFormText
                                  label="БИК"
                                  name={'bik'}
                                  colProps={{ md: 12, xl: 6 }}
                                  rules={[{ required: requiredUser, max: 9 }]}
                              />
                          </ProFormGroup>
                          <ProFormGroup>
                              <ProFormText
                                  label="Дополнительный расчетный счет"
                                  colProps={{ md: 12, xl: 8 }}
                                  name={'additionalCurrentAccount'}
                                  rules={[{ required: requiredUser, max: 20 }]}
                              />
                              <ProFormText
                                  label="В"
                                  colProps={{ md: 12, xl: 8 }}
                                  name={'additionalBank'}
                                  rules={[{ required: requiredUser }]}
                              />
                              <ProFormText
                                  label="Дополнительный БИК"
                                  colProps={{ md: 12, xl: 8 }}
                                  name={'additionalBik'}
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
                                  name={'positionManager'}
                                  rules={[{ required: requiredUser }]}
                              />
                              <ProFormText
                                  label="ФИО (полностью)"
                                  colProps={{ md: 13, xl: 9 }}
                                  name={'fioManager'}
                                  rules={[{ required: requiredUser }]}
                              />
                              <ProFormText
                                  label="Действует на основании"
                                  colProps={{ md: 13, xl: 9 }}
                                  name={'documentManager'}
                                  rules={[{ required: requiredUser }]}
                              />
                          </ProFormGroup>
                          <ProFormText
                              label="ФИО Главного бухгалтера (полностью)"
                              name={'fioChiefAccountant'}
                              rules={[{ required: requiredUser }]}
                          />
                          <Text italic type="secondary">
                              Лицо уполномоченное на подписание договоров
                              (заполняется в случае если подписывать Договор
                              будет не Руководитель организации):
                          </Text>
                          <ProFormGroup>
                              <ProFormText
                                  label="Должность"
                                  colProps={{ md: 9, xl: 6 }}
                                  name={'positionViceManager'}
                              />
                              <ProFormText
                                  label="ФИО (полностью)"
                                  colProps={{ md: 11, xl: 8 }}
                                  name={'fioViceManager'}
                              />
                              <ProFormText
                                  label="Действует на основании"
                                  colProps={{ md: 9, xl: 6 }}
                                  name={'documentViceManager'}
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
                              name={'employees'}
                              creatorButtonProps={false}
                              deleteIconProps={false}
                              copyIconProps={false}
                          >
                              {(f, index) => {
                                  const isRequired = (field: string) => {
                                      const code =
                                          props.formMapRef.current[0].current.getFieldValue(
                                              ['employees', index, 'code']
                                          )
                                      return contactListResponse?.data.find(
                                          (u) => u.id === code
                                      )?.required
                                  }
                                  return (
                                      <ProFormGroup size={'small'}>
                                          <ProFormText name={'code'} hidden />
                                          <ProFormText
                                              label="Роль"
                                              colProps={{ md: 3 }}
                                              name={'post'}
                                              readonly
                                          />
                                          <ProFormText
                                              label="Должность"
                                              colProps={{ flex: 'auto' }}
                                              name={'job'}
                                              rules={[
                                                  {
                                                      required:
                                                          isRequired('job'),
                                                      message:
                                                          'Поле обязательно для заполнения',
                                                  },
                                                  ({ getFieldValue }) => ({
                                                      validator(_, value) {
                                                          return validatorEmployee(
                                                              getFieldValue,
                                                              index,
                                                              value
                                                          )
                                                      },
                                                  }),
                                              ]}
                                          />
                                          <ProFormText
                                              label="ФИО"
                                              colProps={{ flex: 'auto' }}
                                              name={'fio'}
                                              rules={[
                                                  {
                                                      required:
                                                          isRequired('fio'),
                                                      message:
                                                          'Поле обязательно для заполнения',
                                                  },
                                                  ({ getFieldValue }) => ({
                                                      validator(_, value) {
                                                          return validatorEmployee(
                                                              getFieldValue,
                                                              index,
                                                              value
                                                          )
                                                      },
                                                  }),
                                              ]}
                                          />
                                          <ProFormText
                                              label="Телефон"
                                              colProps={{ flex: 'auto' }}
                                              name={'phone'}
                                              rules={[
                                                  {
                                                      required:
                                                          isRequired('phone'),
                                                      message:
                                                          'Поле обязательно для заполнения',
                                                  },
                                                  ({ getFieldValue }) => ({
                                                      validator(_, value) {
                                                          return validatorEmployee(
                                                              getFieldValue,
                                                              index,
                                                              value
                                                          )
                                                      },
                                                  }),
                                              ]}
                                          />
                                          <ProFormText
                                              label="Эл.адрес"
                                              colProps={{ flex: 'auto' }}
                                              name={'email'}
                                              rules={[
                                                  {
                                                      required:
                                                          isRequired('email'),
                                                      message:
                                                          'Поле обязательно для заполнения',
                                                  },
                                                  {
                                                      type: 'email',
                                                      message:
                                                          'Пожалуйста, введите корректный E-mail!',
                                                  },
                                                  ({ getFieldValue }) => ({
                                                      validator(_, value) {
                                                          return validatorEmployee(
                                                              getFieldValue,
                                                              index,
                                                              value
                                                          )
                                                      },
                                                  }),
                                              ]}
                                          />
                                      </ProFormGroup>
                                  )
                              }}
                          </ProFormList>
                          {/* <ProFormList
                              name={'employees'}
                              creatorButtonProps={false}
                              deleteIconProps={false}
                              copyIconProps={false}
                          >
                              {(f, index) => {
                                  return (
                                      <ProFormGroup size={'small'}>
                                          <ProFormText name={'code'} hidden />
                                          <ProFormText
                                              label="Роль"
                                              colProps={{ md: 3 }}
                                              name={'post'}
                                              readonly
                                          />
                                          <ProFormText
                                              label="Должность"
                                              colProps={{ flex: 'auto' }}
                                              name={'job'}
                                              rules={[
                                                  ({ getFieldValue }) => ({
                                                      validator(_, value) {
                                                          return validatorEmployee(
                                                              getFieldValue,
                                                              index,
                                                              value
                                                          )
                                                      },
                                                  }),
                                              ]}
                                          />
                                          <ProFormText
                                              label="ФИО"
                                              colProps={{ flex: 'auto' }}
                                              name={'fio'}
                                              rules={[
                                                  ({ getFieldValue }) => ({
                                                      validator(_, value) {
                                                          return validatorEmployee(
                                                              getFieldValue,
                                                              index,
                                                              value
                                                          )
                                                      },
                                                  }),
                                              ]}
                                          />
                                          <ProFormText
                                              label="Телефон"
                                              colProps={{ flex: 'auto' }}
                                              name={'phone'}
                                              rules={[
                                                  ({ getFieldValue }) => ({
                                                      validator(_, value) {
                                                          return validatorEmployee(
                                                              getFieldValue,
                                                              index,
                                                              value
                                                          )
                                                      },
                                                  }),
                                              ]}
                                          />
                                          <ProFormText
                                              label="Эл.адрес"
                                              colProps={{ flex: 'auto' }}
                                              name={'email'}
                                              rules={[
                                                  ({ getFieldValue }) => ({
                                                      validator(_, value) {
                                                          return validatorEmployee(
                                                              getFieldValue,
                                                              index,
                                                              value
                                                          )
                                                      },
                                                  }),
                                                  {
                                                      type: 'email',
                                                      message:
                                                          'Пожалуйста, ведите корректный E-mail!',
                                                  },
                                              ]}
                                          />
                                      </ProFormGroup>
                                  )
                              }}
                          </ProFormList> */}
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
                          <ProFormDependency name={['alcoIs']}>
                              {({ alcoIs }) => {
                                  return alcoIs ? (
                                      <>
                                          <ProFormGroup>
                                              <ProFormText
                                                  label="Серия"
                                                  name={'alcoLicensingSeries'}
                                                  colProps={{ md: 12, xl: 8 }}
                                                  rules={[
                                                      {
                                                          required:
                                                              requiredUser,
                                                          max: 8,
                                                      },
                                                  ]}
                                              />

                                              <ProFormText
                                                  label="Номер"
                                                  name={'alcoLicensingNumber'}
                                                  colProps={{ md: 12, xl: 8 }}
                                                  rules={[
                                                      {
                                                          required:
                                                              requiredUser,
                                                          max: 12,
                                                      },
                                                  ]}
                                              />
                                          </ProFormGroup>

                                          <ProFormGroup>
                                              <ProFormText
                                                  label="Лицензионный орган"
                                                  name={'alcoLicensingAuth'}
                                                  colProps={{ md: 18, xl: 12 }}
                                                  rules={[
                                                      {
                                                          required:
                                                              requiredUser,
                                                      },
                                                  ]}
                                              />
                                              <ProFormDateRangePicker
                                                  fieldProps={{
                                                      format: DateFormat.toStringDDDot,
                                                  }}
                                                  name="alcoDateRange"
                                                  label="Период действия"
                                                  colProps={{ md: 18, xl: 12 }}
                                                  rules={[
                                                      {
                                                          required:
                                                              requiredUser,
                                                      },
                                                  ]}
                                              />
                                          </ProFormGroup>
                                          <Text italic type="secondary">
                                              Обособленные подразделения
                                              (Перечислить обособленные
                                              подразделения, указанные в
                                              лицензии на продажу алкогольной
                                              продукции)
                                          </Text>
                                          <ProFormList
                                              name={'alcoTable'}
                                              min={1}
                                              creatorButtonProps={{
                                                  creatorButtonText:
                                                      'Добавить строку',
                                              }}
                                              deleteIconProps={{
                                                  tooltipText: 'Удалить строку',
                                              }}
                                              copyIconProps={{
                                                  tooltipText:
                                                      'Копировать строку',
                                              }}
                                              // copyIconProps={false}
                                          >
                                              <ProFormGroup>
                                                  <ProFormText
                                                      label={'Адрес'}
                                                      colProps={{
                                                          md: 16,
                                                          xl: 12,
                                                      }}
                                                      placeholder={
                                                          'Индекс, город, улица, дом, корпус или строение, номер офиса или квартиры'
                                                      }
                                                      name={'adr'}
                                                      rules={[
                                                          {
                                                              required:
                                                                  requiredUser,
                                                          },
                                                      ]}
                                                  />
                                                  <ProFormText
                                                      label={'КПП ОП'}
                                                      colProps={{
                                                          md: 10,
                                                          xl: 6,
                                                      }}
                                                      placeholder={
                                                          '_ _ _ _ _ _ _ _ _ (9 цифр)'
                                                      }
                                                      name={'kpp'}
                                                      rules={[
                                                          {
                                                              required:
                                                                  requiredUser,
                                                              max: 9,
                                                          },
                                                      ]}
                                                  />
                                                  <ProFormText
                                                      label={'Площадь'}
                                                      colProps={{
                                                          md: 10,
                                                          xl: 6,
                                                      }}
                                                      placeholder={
                                                          'Например, 10,1 кв.м.'
                                                      }
                                                      name={'square'}
                                                      rules={[
                                                          {
                                                              required:
                                                                  requiredUser,
                                                          },
                                                      ]}
                                                  />
                                              </ProFormGroup>
                                          </ProFormList>
                                      </>
                                  ) : (
                                      <></>
                                  )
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
                              name={'waresGroups'}
                              min={1}
                              creatorButtonProps={{
                                  creatorButtonText: 'Добавить строку',
                              }}
                              deleteIconProps={{
                                  tooltipText: 'Удалить строку',
                              }}
                              copyIconProps={{
                                  tooltipText: 'Копировать строку',
                              }}
                              // copyIconProps={false}
                              rules={[
                                  {
                                      validator: async (_, waresGroups) => {
                                          const hasPriority = waresGroups?.some(
                                              (item: any) =>
                                                  item.priority === true
                                          )
                                          if (!hasPriority) {
                                              throw new Error(
                                                  'Необходимо выбрать одну группу товаров как приоритетную'
                                              )
                                          }
                                      },
                                  },
                              ]}
                          >
                              {(f, index) => (
                                  <ProFormGroup size={'small'}>
                                      <ProFormSelect
                                          label="Направление"
                                          colProps={{ flex: 'auto' }}
                                          name={'waresFood'}
                                          rules={[{ required: requiredUser }]}
                                          options={
                                              waresGroupsResponse?.waresType
                                          }
                                      />
                                      <ProFormDependency name={['waresFood']}>
                                          {(depValues) => (
                                              <ProFormSelect
                                                  label="Группа"
                                                  colProps={{ flex: 'auto' }}
                                                  name={'groupType'}
                                                  rules={[
                                                      {
                                                          required:
                                                              requiredUser,
                                                      },
                                                  ]}
                                                  options={getWaresGroupUniqueData(
                                                      waresGroupsResponse?.data.filter(
                                                          (d) =>
                                                              d.waresType ===
                                                              depValues.waresFood
                                                      ),
                                                      'groupTypeId',
                                                      'groupTypeName'
                                                  )}
                                              />
                                          )}
                                      </ProFormDependency>
                                      <ProFormDependency
                                          name={['waresFood', 'groupType']}
                                      >
                                          {(depValues) => (
                                              <ProFormSelect
                                                  label="Сегменты"
                                                  colProps={{ flex: 'auto' }}
                                                  name={'segmentType'}
                                                  options={waresGroupsResponse?.data
                                                      .filter(
                                                          (d) =>
                                                              d.waresType ===
                                                                  depValues.waresFood &&
                                                              d.groupTypeId ===
                                                                  depValues.groupType
                                                      )
                                                      .map((d) => ({
                                                          value: d.groupId,
                                                          label: d.groupName,
                                                      }))}
                                                  rules={[
                                                      {
                                                          required:
                                                              requiredUser,
                                                      },
                                                  ]}
                                              />
                                          )}
                                      </ProFormDependency>
                                      <ProFormCheckbox
                                          name={['priority']}
                                          colProps={{ flex: 'auto' }}
                                          label="Приоритетный"
                                          fieldProps={{
                                              onChange: (e) => {
                                                  //получаем текущее значение формы
                                                  const values =
                                                      props.formMapRef.current[0]?.current?.getFieldsValue()
                                                          ?.waresGroups || []

                                                  //обновляем все элементы
                                                  const updatedValues =
                                                      values.map(
                                                          (
                                                              item: any,
                                                              idx: number
                                                          ) => ({
                                                              ...item,
                                                              priority:
                                                                  idx === index
                                                                      ? e.target
                                                                            .checked
                                                                      : false,
                                                          })
                                                      )

                                                  //устанавливаем обновлённые значения в форму
                                                  props.formMapRef.current[0]?.current?.setFieldsValue(
                                                      {
                                                          waresGroups:
                                                              updatedValues,
                                                      }
                                                  )
                                              },
                                          }}
                                          tooltip={
                                              'Приоритетная группа в коммерческом предложении. По ней будет определяться основной согласователь КП'
                                          }
                                      />

                                      <ProFormText
                                          label="Торговые марки"
                                          colProps={{ flex: 'auto' }}
                                          name={'brands'}
                                      />
                                      <ProFormSelect
                                          label="Статус в отношении категории или ТМ"
                                          colProps={{ flex: 'auto' }}
                                          name={'status'}
                                          rules={[{ required: requiredUser }]}
                                          options={
                                              organizationStatusTMResponse?.data
                                                  ? organizationStatusTMResponse?.data
                                                  : []
                                          }
                                      />
                                  </ProFormGroup>
                              )}
                          </ProFormList>

                          {/* <ProFormList
                name={"waresGroups"}
                min={1}
                creatorButtonProps={{
                  creatorButtonText: "Добавить строку",
                }}
                deleteIconProps={{ tooltipText: "Удалить строку" }}
                copyIconProps={{ tooltipText: "Копировать строку" }}
                // copyIconProps={false}
              >
                {(f, index) => (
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
                    <ProFormCheckbox
                      name="priority"
                      colProps={{ flex: "auto" }}
                      label="Приоритетный"
                      // disabled={true}
                      fieldProps={{ value: index === 0 ? true : false }}
                      tooltip={
                        "Приоритетная группа в коммерческом предложении. По ней будет определяться основной согласователь КП"
                      }
                    />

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
                )}
              </ProFormList> */}
                      </ProCard>

                      <ProFormDependency name={['waresGroups']}>
                          {({ waresGroups }) => {
                              let mercury
                              if (waresGroups.length) {
                                  for (const w of waresGroups) {
                                      if (w.segmentType) {
                                          mercury =
                                              waresGroupsResponse?.data.find(
                                                  (d) =>
                                                      d.groupId ===
                                                      w.segmentType
                                              )?.mercury
                                          if (mercury) break
                                      }
                                  }
                              }
                              return mercury ? (
                                  <ProFormText
                                      label={
                                          <Space>
                                              GUID (хозяйствующего субъекта, а
                                              не площадки) поставщика в базе
                                              Меркурий (обязателен для некоторых
                                              групп товаров)
                                              <Link
                                                  href={
                                                      'https://cerberus.vetrf.ru/cerberus/hs/'
                                                  }
                                                  target="_blank"
                                              >
                                                  Цербер
                                              </Link>
                                          </Space>
                                      }
                                      name={'mercuryGuid'}
                                      rules={[{ required: requiredUser }]}
                                  />
                              ) : (
                                  <></>
                              )
                          }}
                      </ProFormDependency>

                      <ProFormSelect
                          mode={'multiple'}
                          label="Формат торговой сети для поставок (Суперсторы «Самбери, супермаркеты «Самбери /Spar», дискаунтеры «Близкий», минимаркеты «Раз-Два».)"
                          name={'format'}
                          rules={[{ required: requiredUser }]}
                          options={formatsResponse?.data}
                      />

                      <ProFormSelect
                          label="Возможность производства товаров под Собственной торговой маркой (СТМ)"
                          colProps={{ md: 18, xl: 12 }}
                          name={'stm'}
                          rules={[{ required: requiredUser }]}
                          options={YesNoValues}
                      />

                      <ProFormSelect
                          label="Вид коммерческого предложения * (Статус договора)"
                          colProps={{ md: 18, xl: 12 }}
                          name={'commercialOffer'}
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

                      <ProFormDependency name={['edo']}>
                          {({ edo }) => {
                              return (
                                  <>
                                      <ProFormSelect
                                          label="Провайдер EDI/ЭДО"
                                          name="providerEdo"
                                          rules={[
                                              { required: edo ? true : false },
                                          ]}
                                          options={providersEdoResponse?.data.map(
                                              (p) => ({
                                                  value: p.code,
                                                  label: p.name,
                                              })
                                          )}
                                      />
                                      <ProFormText
                                          label={'ID в системе ЭДО'}
                                          tooltip={
                                              'ID контрагента можно скопировать из системы Контур.Диадок, СБИС или других провайдеров'
                                          }
                                          name={'idEdo'}
                                          rules={[
                                              { required: edo ? true : false },
                                              {
                                                  //более 10 символов, и минимум 1 цифра и 1 буква
                                                  message:
                                                      'Некорректно заполнено поле (не менее 10 символов, и среди них не все буквы, и не все цифры)',
                                                  pattern: new RegExp(
                                                      '^(?=.{10,})(?=.*[a-zA-Z])(?=.*\\d)^[a-zA-Z\\d]+$'
                                                  ),
                                              },
                                          ]}
                                      />
                                  </>
                              )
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
                          Настоящим при размещении (вводе) своих персональных
                          данных на Интернет-сайте lkp-new.samberi.com я даю
                          свое СОГЛАСИЕ на обработку своих персональных данных,
                          указанных в настоящей Анкете, и подтверждаю, что даю
                          такое согласие, действуя в своей воле и в своем
                          интересе.
                      </ProFormCheckbox>
                  </StepsForm.StepForm>

                  <StepsForm.StepForm
                      name="step2"
                      title={'Технические условия сотрудничества'}
                      disabled={props.disabledForm}
                      scrollToFirstError={true}
                      dateFormatter={'string'}
                      grid={true}
                      initialValues={{
                          schemeTable: [{}],
                          contactOfProviderTable: [{}],
                      }}
                      onFinish={async (values) => {
                          return await props.submitStepRegistration(1, false)
                      }}
                  >
                      <Text strong italic style={{ fontSize: 18 }}>
                          {/* <Title level={4}> */}
                          Если ниже будут выбраны типовые условия
                          сотрудничества, вам будет предложено заключить типовой
                          договор поставки с возможностью его подписания в ЭДО в
                          течение 3 рабочих дней. Если условия будут выбраны
                          нетиповые или вы выберите возможность составления
                          листа разногласий к договору поставки, то срок
                          согласования может составить не менее 10 рабочих дней
                          {/* </Title> */}
                      </Text>
                      <ProCard
                          title="Типовая форма договора поставки Покупателя"
                          bordered
                          headerBordered
                          style={{
                              marginBlockEnd: 24,
                              marginBlockStart: 24,
                          }}
                      >
                          <ProFormGroup size={'small'}>
                              <ProFormSelect
                                  label={
                                      <Space>
                                          Подтвердить согласие на подписание
                                          <Link
                                              href={returnStandardFileList()}
                                              target="_blank"
                                          >
                                              типовой формы договора поставки
                                              Покупателя
                                          </Link>
                                      </Space>
                                  }
                                  colProps={{ md: 18, xl: 12 }}
                                  name={'signingStandardForm'}
                                  rules={[{ required: requiredUser }]}
                                  options={[
                                      {
                                          value: 1,
                                          label: 'Подтверждаю',
                                      },
                                      {
                                          value: 0,
                                          label: 'Отказаться',
                                      },
                                  ]}
                              />
                              {/* <ProForm.Item
                  noStyle
                  shouldUpdate={(prevValues, currentValues) =>
                    prevValues.waresGroups !== currentValues.waresGroups
                  }
                >
                  {() => {
                    //решение неочень, обновляется при любом событии формы, надо подумать
                    const file = returnStandardFileList();
                    return file ? (
                      <ProFormUploadButton
                        max={1}
                        fileList={file}
                        colProps={{ flex: "auto" }}
                        fieldProps={{
                          showUploadList: { showRemoveIcon: false },
                        }}
                      />
                    ) : (
                      ""
                    );
                  }}
                </ProForm.Item> */}
                          </ProFormGroup>
                      </ProCard>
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
                              name={'schemeTable'}
                              min={1}
                              creatorButtonProps={{
                                  creatorButtonText: 'Добавить строку',
                              }}
                              deleteIconProps={{
                                  tooltipText: 'Удалить строку',
                              }}
                              copyIconProps={{
                                  tooltipText: 'Копировать строку',
                              }}
                              // copyIconProps={false}
                          >
                              {(f, index) => (
                                  <ProFormGroup size={'small'}>
                                      <ProFormSelect
                                          label="Куда"
                                          colProps={{ flex: 'auto' }}
                                          name="where"
                                          rules={[{ required: requiredUser }]}
                                          options={
                                              citiesResponse?.data
                                                  ? citiesResponse?.data
                                                        ?.filter(
                                                            (c) => c.presence
                                                        )
                                                        .map((c) => ({
                                                            value: c.id,
                                                            label: c.value,
                                                        }))
                                                  : []
                                          }
                                      />

                                      <ProForm.Item
                                          noStyle
                                          shouldUpdate={(
                                              prevValues,
                                              currentValues
                                          ) =>
                                              prevValues.schemeTable[index]
                                                  .way !==
                                                  currentValues.schemeTable[
                                                      index
                                                  ].way ||
                                              prevValues.signingStandardForm !==
                                                  currentValues.signingStandardForm
                                          }
                                      >
                                          {({ getFieldValue }) => (
                                              <ProFormSelect
                                                  label="Способ отправки грузов"
                                                  colProps={{ flex: 'auto' }}
                                                  name="way"
                                                  // избавляемся от onChange, потому что при проставлении ранее сохраненнлй формы, событие не вызывается (политика ant)
                                                  // onChange={(v) => props.onChangeTypicalConditions("way", v)}
                                                  {...propsTypicalConditions(
                                                      getFieldValue([
                                                          'schemeTable',
                                                          index,
                                                          'way',
                                                      ]),
                                                      methodSendingResponse?.data
                                                  )}
                                                  options={optionsDisabled(
                                                      methodSendingResponse?.data
                                                  )}
                                              />
                                          )}
                                      </ProForm.Item>

                                      <ProForm.Item
                                          noStyle
                                          shouldUpdate={(
                                              prevValues,
                                              currentValues
                                          ) =>
                                              prevValues.schemeTable[index]
                                                  .cond !==
                                                  currentValues.schemeTable[
                                                      index
                                                  ].cond ||
                                              prevValues.signingStandardForm !==
                                                  currentValues.signingStandardForm
                                          }
                                      >
                                          {({ getFieldValue }) => (
                                              <ProFormSelect
                                                  label="Условия отправки грузов"
                                                  colProps={{ flex: 'auto' }}
                                                  name="cond"
                                                  {...propsTypicalConditions(
                                                      getFieldValue([
                                                          'schemeTable',
                                                          index,
                                                          'cond',
                                                      ]),
                                                      conditionsSendingResponse?.data
                                                  )}
                                                  options={optionsDisabled(
                                                      conditionsSendingResponse?.data
                                                  )}
                                                  // options={
                                                  //   conditionsSendingResponse?.data
                                                  //     ? conditionsSendingResponse?.data
                                                  //     : []
                                                  // }
                                              />
                                          )}
                                      </ProForm.Item>

                                      <ProFormText
                                          label={
                                              'Мин. партия отгрузки: в руб./или в транс.ед.'
                                          }
                                          colProps={{ flex: 'auto' }}
                                          name={'min'}
                                          placeholder={'Напр. 1 коробка и т.д.'}
                                      />
                                      <ProFormText
                                          label={
                                              '% трансп. затрат от суммы отгрузки'
                                          }
                                          colProps={{ flex: 'auto' }}
                                          name={'percent'}
                                          placeholder={
                                              'если доставка за свой счет указать % собств.затрат)'
                                          }
                                      />
                                      <ProFormText
                                          label={
                                              'Срок транспортировки груза, дней'
                                          }
                                          colProps={{ flex: 'auto' }}
                                          name={'days'}
                                          rules={[{ required: requiredUser }]}
                                      />
                                  </ProFormGroup>
                              )}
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
                              name={'contactOfProviderTable'}
                              min={1}
                              creatorButtonProps={{
                                  creatorButtonText: 'Добавить строку',
                              }}
                              deleteIconProps={{
                                  tooltipText: 'Удалить строку',
                              }}
                              copyIconProps={{
                                  tooltipText: 'Копировать строку',
                              }}
                              // copyIconProps={false}
                          >
                              <ProFormGroup size={'small'}>
                                  <ProFormText
                                      label={'Производитель'}
                                      colProps={{ flex: 'auto' }}
                                      name={'producer'}
                                      rules={[{ required: requiredUser }]}
                                  />
                                  <ProFormSelect
                                      label="Сегменты"
                                      colProps={{ flex: 'auto' }}
                                      name="segment"
                                      rules={[{ required: requiredUser }]}
                                      options={
                                          waresGroupsResponse?.data
                                              ? waresGroupsResponse?.data.map(
                                                    (w) => ({
                                                        value: w.groupId,
                                                        label: w.groupName,
                                                    })
                                                )
                                              : []
                                      }
                                  />

                                  <ProFormSelect
                                      label="Города"
                                      colProps={{ flex: 'auto' }}
                                      name="city"
                                      rules={[{ required: requiredUser }]}
                                      options={
                                          citiesResponse?.data
                                              ? citiesResponse?.data
                                                    ?.filter((c) => c.presence)
                                                    .map((c) => ({
                                                        value: c.id,
                                                        label: c.value,
                                                    }))
                                              : []
                                      }
                                  />
                                  <ProFormText
                                      label={'ФИО, должность'}
                                      colProps={{ flex: 'auto' }}
                                      name={'fio'}
                                      rules={[{ required: requiredUser }]}
                                  />
                                  <ProFormText
                                      label="Эл.адрес"
                                      colProps={{ flex: 'auto' }}
                                      name={'email'}
                                      rules={[
                                          { required: requiredUser },
                                          {
                                              type: 'email',
                                          },
                                      ]}
                                  />
                                  <ProFormText
                                      name="phone"
                                      label={'Телефон'}
                                      colProps={{ flex: 'auto' }}
                                      rules={[
                                          {
                                              required: requiredUser,
                                          },
                                      ]}
                                  />
                                  <ProFormTimePicker.RangePicker
                                      name="timeRange"
                                      colProps={{ flex: 'auto' }}
                                      label="Время работы"
                                      fieldProps={{
                                          format: 'HH:mm',
                                      }}
                                  />
                              </ProFormGroup>
                          </ProFormList>
                      </ProCard>

                      <ProFormGroup size={'small'}>
                          <ProForm.Item
                              noStyle
                              shouldUpdate={(prevValues, currentValues) =>
                                  prevValues.freeDelivery !==
                                      currentValues.freeDelivery ||
                                  prevValues.signingStandardForm !==
                                      currentValues.signingStandardForm
                              }
                          >
                              {({ getFieldValue }) => (
                                  <ProFormSelect
                                      label="Бесплатная доставка поставщика до"
                                      colProps={{ md: 12, xl: 8 }}
                                      name="freeDelivery"
                                      {...propsTypicalConditions(
                                          getFieldValue('freeDelivery'),
                                          freeDeliveryResponse?.data
                                      )}
                                      options={optionsDisabled(
                                          freeDeliveryResponse?.data
                                      )}
                                      // options={
                                      //   freeDeliveryResponse?.data
                                      //     ? freeDeliveryResponse?.data
                                      //     : []
                                      // }
                                  />
                              )}
                          </ProForm.Item>
                          <ProFormDependency name={['freeDelivery']}>
                              {({ freeDelivery }) => {
                                  const needCity =
                                      freeDeliveryResponse?.data.find(
                                          (d) => d.value === freeDelivery
                                      )?.needCity
                                  return needCity ? (
                                      <ProFormSelect
                                          label="Указать в каком городе"
                                          colProps={{ flex: 'auto' }}
                                          name="deliveryCity"
                                          rules={[{ required: requiredUser }]}
                                          options={
                                              citiesResponse?.data
                                                  ? citiesResponse?.data?.map(
                                                        (c) => ({
                                                            value: c.id,
                                                            label: c.value,
                                                        })
                                                    )
                                                  : []
                                          }
                                      />
                                  ) : (
                                      <></>
                                  )
                              }}
                          </ProFormDependency>
                      </ProFormGroup>

                      <ProFormGroup size={'small'}>
                          <ProForm.Item
                              noStyle
                              shouldUpdate={(prevValues, currentValues) =>
                                  prevValues.pallet !== currentValues.pallet ||
                                  prevValues.signingStandardForm !==
                                      currentValues.signingStandardForm
                              }
                          >
                              {({ getFieldValue }) => (
                                  <ProFormSelect
                                      label="Осуществляется ли поставщиком доставка товара на поддонах? "
                                      name="pallet"
                                      colProps={{ md: 12, xl: 8 }}
                                      {...propsTypicalConditions(
                                          getFieldValue('pallet'),
                                          YesNoValuesTypical(true)
                                      )}
                                      // options={YesNoValuesTypical(true)}
                                      options={optionsDisabled(
                                          YesNoValuesTypical(true)
                                      )}
                                  />
                              )}
                          </ProForm.Item>
                          <ProFormDependency name={['pallet']}>
                              {({ pallet }) => {
                                  return pallet ? (
                                      <ProForm.Item
                                          noStyle
                                          shouldUpdate={(
                                              prevValues,
                                              currentValues
                                          ) =>
                                              prevValues.palletsReturn !==
                                                  currentValues.palletsReturn ||
                                              prevValues.signingStandardForm !==
                                                  currentValues.signingStandardForm
                                          }
                                      >
                                          {({ getFieldValue }) => (
                                              <ProFormSelect
                                                  label="Являются ли поддоны возвратной тарой"
                                                  name="palletsReturn"
                                                  colProps={{ md: 12, xl: 8 }}
                                                  {...propsTypicalConditions(
                                                      getFieldValue(
                                                          'palletsReturn'
                                                      ),
                                                      YesNoValuesTypical(false)
                                                  )}
                                                  // options={YesNoValuesTypical(false)}
                                                  options={optionsDisabled(
                                                      YesNoValuesTypical(false)
                                                  )}
                                              />
                                          )}
                                      </ProForm.Item>
                                  ) : (
                                      <></>
                                  )
                              }}
                          </ProFormDependency>
                      </ProFormGroup>

                      <ProFormGroup size={'small'}>
                          <ProForm.Item
                              noStyle
                              shouldUpdate={(prevValues, currentValues) =>
                                  prevValues.temperature !==
                                      currentValues.temperature ||
                                  prevValues.signingStandardForm !==
                                      currentValues.signingStandardForm
                              }
                          >
                              {({ getFieldValue }) => (
                                  <ProFormSelect
                                      label="Рекомендуемый температурный режим для грузов"
                                      colProps={{ md: 12, xl: 8 }}
                                      name="temperature"
                                      {...propsTypicalConditions(
                                          getFieldValue('temperature'),
                                          tempModesResponse?.data
                                      )}
                                      options={optionsDisabled(
                                          tempModesResponse?.data
                                      )}
                                      // options={
                                      //   tempModesResponse?.data ? tempModesResponse?.data : []
                                      // }
                                  />
                              )}
                          </ProForm.Item>
                          <ProFormDependency name={['temperature']}>
                              {({ temperature }) => {
                                  const needDetail =
                                      tempModesResponse?.data.find(
                                          (d) => d.value === temperature
                                      )?.needDetail
                                  return needDetail ? (
                                      <ProFormText
                                          rules={[{ required: requiredUser }]}
                                          colProps={{ flex: 'auto' }}
                                          label={
                                              'Укажите режим хранения и для каких видов товаров'
                                          }
                                          name={'temperatureDetail'}
                                      />
                                  ) : (
                                      <></>
                                  )
                              }}
                          </ProFormDependency>
                      </ProFormGroup>
                  </StepsForm.StepForm>

                  <StepsForm.StepForm
                      name="step3"
                      title={'Коммерческие условия'}
                      disabled={props.disabledForm}
                      scrollToFirstError={true}
                      grid={true}
                      onFinish={async (values) => {
                          return await props.submitStepRegistration(2, false)
                          // if (props.formId) {
                          //   return true;
                          //   // await props.submitFirstStepRegistration(values);
                          // } else {
                          //   const confirmed = await modal.confirm({
                          //     title:
                          //       "Для следующего шага необходимо сохранить анкету. Сохранить?",
                          //     centered: true,
                          //     icon: <ExclamationCircleOutlined rev={undefined} />,
                          //     okText: "Подтвердить",
                          //     async onOk() {
                          //       return await props.submitStepRegistration(2);
                          //     },
                          //     onCancel() {
                          //       return false;
                          //     },
                          //   });
                          //   return confirmed;
                          // }
                      }}
                  >
                      {/* это чтобы прогрузились initialValue */}
                      {commercialRulesResponse?.data ? (
                          <>
                              <ProForm.Item
                                  noStyle
                                  shouldUpdate={(prevValues, currentValues) =>
                                      prevValues.defermentOfPayment !==
                                      currentValues.defermentOfPayment
                                  }
                              >
                                  {({ getFieldValue }) => (
                                      <ProFormDigit
                                          label="Планируемая стартовая отсрочка платежа"
                                          name="defermentOfPayment"
                                          colProps={{ md: 18, xl: 12 }}
                                          {...propsRulesCommercialTerms(
                                              'defermentOfPayment'
                                          )}
                                          {...propsRulesTypicalConditions(
                                              getFieldValue(
                                                  'defermentOfPayment'
                                              ),
                                              'defermentOfPayment',
                                              'дней'
                                          )}
                                      />
                                  )}
                              </ProForm.Item>
                              <ProForm.Item
                                  noStyle
                                  shouldUpdate={(prevValues, currentValues) =>
                                      prevValues.transferOfOwnership !==
                                      currentValues.transferOfOwnership
                                  }
                              >
                                  {({ getFieldValue }) => (
                                      <ProFormSelect
                                          label="Переход права собственности"
                                          name="transferOfOwnership"
                                          {...propsTypicalConditions(
                                              getFieldValue(
                                                  'transferOfOwnership'
                                              ),
                                              transferOfOwnershipResponse?.data
                                          )}
                                          options={
                                              transferOfOwnershipResponse?.data
                                                  ? transferOfOwnershipResponse?.data
                                                  : []
                                          }
                                      />
                                  )}
                              </ProForm.Item>
                              <ProForm.Item
                                  noStyle
                                  shouldUpdate={(prevValues, currentValues) =>
                                      prevValues.underSupplyGoods !==
                                      currentValues.underSupplyGoods
                                  }
                              >
                                  {({ getFieldValue }) => (
                                      <ProFormDigit
                                          label="Штраф за недопоставку, % от суммы недопоставленного товара"
                                          name="underSupplyGoods"
                                          colProps={{ md: 18, xl: 12 }}
                                          {...propsRulesCommercialTerms(
                                              'underSupplyGoods'
                                          )}
                                          {...propsRulesTypicalConditions(
                                              getFieldValue('underSupplyGoods'),
                                              'underSupplyGoods',
                                              '%'
                                          )}
                                      />
                                  )}
                              </ProForm.Item>
                              <ProForm.Item
                                  noStyle
                                  shouldUpdate={(prevValues, currentValues) =>
                                      prevValues.underSupplyPromo !==
                                      currentValues.underSupplyPromo
                                  }
                              >
                                  {({ getFieldValue }) => (
                                      <ProFormDigit
                                          label="Штраф за недопоставку на промо"
                                          name="underSupplyPromo"
                                          colProps={{ md: 18, xl: 12 }}
                                          {...propsRulesCommercialTerms(
                                              'underSupplyPromo'
                                          )}
                                          {...propsRulesTypicalConditions(
                                              getFieldValue('underSupplyPromo'),
                                              'underSupplyPromo',
                                              '%'
                                          )}
                                      />
                                  )}
                              </ProForm.Item>
                              <ProForm.Item
                                  noStyle
                                  shouldUpdate={(prevValues, currentValues) =>
                                      prevValues.serviceForOrders !==
                                      currentValues.serviceForOrders
                                  }
                              >
                                  {({ getFieldValue }) => (
                                      <ProFormDigit
                                          label="Согласованный уровень сервиса по заказам"
                                          name="serviceForOrders"
                                          colProps={{ md: 18, xl: 12 }}
                                          {...propsRulesCommercialTerms(
                                              'serviceForOrders'
                                          )}
                                          {...propsRulesTypicalConditions(
                                              getFieldValue('serviceForOrders'),
                                              'serviceForOrders',
                                              '%'
                                          )}
                                      />
                                  )}
                              </ProForm.Item>
                              <ProForm.Item
                                  noStyle
                                  shouldUpdate={(prevValues, currentValues) =>
                                      prevValues.penaltyPaymentPremiums !==
                                      currentValues.penaltyPaymentPremiums
                                  }
                              >
                                  {({ getFieldValue }) => (
                                      <ProFormDigit
                                          label="Штраф за нарушение поставщиком сроков выплаты согласованных Сторонами премий и услуг"
                                          name="penaltyPaymentPremiums"
                                          colProps={{ md: 18, xl: 12 }}
                                          {...propsRulesCommercialTerms(
                                              'penaltyPaymentPremiums'
                                          )}
                                          {...propsRulesTypicalConditions(
                                              getFieldValue(
                                                  'penaltyPaymentPremiums'
                                              ),
                                              'penaltyPaymentPremiums',
                                              '%'
                                          )}
                                      />
                                  )}
                              </ProForm.Item>
                              <ProForm.Item
                                  noStyle
                                  shouldUpdate={(prevValues, currentValues) =>
                                      prevValues.penaltyPaymentGoods !==
                                      currentValues.penaltyPaymentGoods
                                  }
                              >
                                  {({ getFieldValue }) => (
                                      <ProFormDigit
                                          label="Штраф за нарушение Покупателем сроков оплаты за товар"
                                          name="penaltyPaymentGoods"
                                          colProps={{ md: 18, xl: 12 }}
                                          {...propsRulesCommercialTerms(
                                              'penaltyPaymentGoods'
                                          )}
                                          {...propsRulesTypicalConditions(
                                              getFieldValue(
                                                  'penaltyPaymentGoods'
                                              ),
                                              'penaltyPaymentGoods',
                                              '%'
                                          )}
                                      />
                                  )}
                              </ProForm.Item>
                              <ProForm.Item
                                  noStyle
                                  shouldUpdate={(prevValues, currentValues) =>
                                      prevValues.penaltyShipmentAlco !==
                                      currentValues.penaltyShipmentAlco
                                  }
                              >
                                  {({ getFieldValue }) => (
                                      <ProFormDigit
                                          label="Штраф за не уведомление Покупателя об отгрузке алкогольной продукции"
                                          name="penaltyShipmentAlco"
                                          colProps={{ md: 18, xl: 12 }}
                                          {...propsRulesCommercialTerms(
                                              'penaltyShipmentAlco'
                                          )}
                                          {...propsRulesTypicalConditions(
                                              getFieldValue(
                                                  'penaltyShipmentAlco'
                                              ),
                                              'penaltyShipmentAlco',
                                              '%'
                                          )}
                                      />
                                  )}
                              </ProForm.Item>
                              <ProForm.Item
                                  noStyle
                                  shouldUpdate={(prevValues, currentValues) =>
                                      prevValues.penaltyAlcoWarehouse !==
                                      currentValues.penaltyAlcoWarehouse
                                  }
                              >
                                  {({ getFieldValue }) => (
                                      <ProFormDigit
                                          label="Штраф за не уведомление или просрочку уведомления о складе алкогольной продукции"
                                          name="penaltyAlcoWarehouse"
                                          colProps={{ md: 18, xl: 12 }}
                                          {...propsRulesCommercialTerms(
                                              'penaltyAlcoWarehouse'
                                          )}
                                          {...propsRulesTypicalConditions(
                                              getFieldValue(
                                                  'penaltyAlcoWarehouse'
                                              ),
                                              'penaltyAlcoWarehouse',
                                              '%'
                                          )}
                                      />
                                  )}
                              </ProForm.Item>
                              <ProForm.Item
                                  noStyle
                                  shouldUpdate={(prevValues, currentValues) =>
                                      prevValues.penaltyLoadedPallet !==
                                      currentValues.penaltyLoadedPallet
                                  }
                              >
                                  {({ getFieldValue }) => (
                                      <ProFormDigit
                                          label="Штраф в случае нарушения условий поставлять товары, загруженными на поддон"
                                          name="penaltyLoadedPallet"
                                          colProps={{ md: 18, xl: 12 }}
                                          {...propsRulesCommercialTerms(
                                              'penaltyLoadedPallet'
                                          )}
                                          {...propsRulesTypicalConditions(
                                              getFieldValue(
                                                  'penaltyLoadedPallet'
                                              ),
                                              'penaltyLoadedPallet',
                                              'руб'
                                          )}
                                      />
                                  )}
                              </ProForm.Item>
                              <ProForm.Item
                                  noStyle
                                  shouldUpdate={(prevValues, currentValues) =>
                                      prevValues.penaltyWrongDataSupplier !==
                                      currentValues.penaltyWrongDataSupplier
                                  }
                              >
                                  {({ getFieldValue }) => (
                                      <ProFormDigit
                                          label="Штраф за недостоверные данные в карточке Поставщика"
                                          name="penaltyWrongDataSupplier"
                                          colProps={{ md: 18, xl: 12 }}
                                          {...propsRulesCommercialTerms(
                                              'penaltyWrongDataSupplier'
                                          )}
                                          {...propsRulesTypicalConditions(
                                              getFieldValue(
                                                  'penaltyWrongDataSupplier'
                                              ),
                                              'penaltyWrongDataSupplier',
                                              'руб'
                                          )}
                                      />
                                  )}
                              </ProForm.Item>

                              <ProForm.Item
                                  noStyle
                                  shouldUpdate={(prevValues, currentValues) =>
                                      prevValues.penaltyWrongDataGoods !==
                                      currentValues.penaltyWrongDataGoods
                                  }
                              >
                                  {({ getFieldValue }) => (
                                      <ProFormDigit
                                          label="Штраф за недостоверные данные в карточке товара"
                                          name="penaltyWrongDataGoods"
                                          colProps={{ md: 18, xl: 12 }}
                                          {...propsRulesCommercialTerms(
                                              'penaltyWrongDataGoods'
                                          )}
                                          {...propsRulesTypicalConditions(
                                              getFieldValue(
                                                  'penaltyWrongDataGoods'
                                              ),
                                              'penaltyWrongDataGoods',
                                              'руб'
                                          )}
                                      />
                                  )}
                              </ProForm.Item>
                              <ProForm.Item
                                  noStyle
                                  shouldUpdate={(prevValues, currentValues) =>
                                      prevValues.penaltyForgeryGoods !==
                                      currentValues.penaltyForgeryGoods
                                  }
                              >
                                  {({ getFieldValue }) => (
                                      <ProFormDigit
                                          label="Штраф за подлог товара"
                                          name="penaltyForgeryGoods"
                                          colProps={{ md: 18, xl: 12 }}
                                          {...propsRulesCommercialTerms(
                                              'penaltyForgeryGoods'
                                          )}
                                          {...propsRulesTypicalConditions(
                                              getFieldValue(
                                                  'penaltyForgeryGoods'
                                              ),
                                              'penaltyForgeryGoods',
                                              'руб'
                                          )}
                                      />
                                  )}
                              </ProForm.Item>
                              <ProForm.Item
                                  noStyle
                                  shouldUpdate={(prevValues, currentValues) =>
                                      prevValues.priceFixingPeriod !==
                                      currentValues.priceFixingPeriod
                                  }
                              >
                                  {({ getFieldValue }) => (
                                      <ProFormDigit
                                          label="Сроки по договору поставки. Период фиксирования цен"
                                          name="priceFixingPeriod"
                                          colProps={{ md: 18, xl: 12 }}
                                          {...propsRulesCommercialTerms(
                                              'priceFixingPeriod'
                                          )}
                                          {...propsRulesTypicalConditions(
                                              getFieldValue(
                                                  'priceFixingPeriod'
                                              ),
                                              'priceFixingPeriod',
                                              'дней'
                                          )}
                                      />
                                  )}
                              </ProForm.Item>
                              <ProForm.Item
                                  noStyle
                                  shouldUpdate={(prevValues, currentValues) =>
                                      prevValues.periodChangesGoods !==
                                      currentValues.periodChangesGoods
                                  }
                              >
                                  {({ getFieldValue }) => (
                                      <ProFormDigit
                                          label="Период уведомления об изменении ассортимента поставляемой продукции"
                                          name="periodChangesGoods"
                                          colProps={{ md: 18, xl: 12 }}
                                          {...propsRulesCommercialTerms(
                                              'periodChangesGoods'
                                          )}
                                          {...propsRulesTypicalConditions(
                                              getFieldValue(
                                                  'periodChangesGoods'
                                              ),
                                              'periodChangesGoods',
                                              'дней'
                                          )}
                                      />
                                  )}
                              </ProForm.Item>
                              <ProForm.Item
                                  noStyle
                                  shouldUpdate={(prevValues, currentValues) =>
                                      prevValues.periodTerminationContract !==
                                      currentValues.periodTerminationContract
                                  }
                              >
                                  {({ getFieldValue }) => (
                                      <ProFormDigit
                                          label="Период уведомления о расторжении договора Поставщиком"
                                          name="periodTerminationContract"
                                          colProps={{ md: 18, xl: 12 }}
                                          {...propsRulesCommercialTerms(
                                              'periodTerminationContract'
                                          )}
                                          {...propsRulesTypicalConditions(
                                              getFieldValue(
                                                  'periodTerminationContract'
                                              ),
                                              'periodTerminationContract',
                                              'дней'
                                          )}
                                      />
                                  )}
                              </ProForm.Item>
                          </>
                      ) : (
                          <></>
                      )}
                  </StepsForm.StepForm>

                  <StepsForm.StepForm
                      name="step4"
                      title={'Дополнительные документы'}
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
                                      name={['files', f.code]}
                                      max={1}
                                      fileList={props.returnFileList(f.code)}
                                      fieldProps={{
                                          customRequest: (
                                              options: UploadRequestOption<any>
                                          ) =>
                                              props.uploadFile(options, f.code),
                                          onRemove: props.deleteFile,
                                      }}
                                      rules={[{ required: f.required }]}
                                  />
                              )
                          })}
                      </ProCard>
                  </StepsForm.StepForm>
              </StepsForm>
          </Spin>

          {contextHolder}
      </div>
  )
};


              //     <StepsForm.StepForm
              //         dateFormatter={'string'}
              //         disabled={props.disabledForm}
              //         name="step1"
              //         scrollToFirstError={true}
              //         title="Общие сведения"
              //         grid={true}
              //         initialValues={{
              //             alcoTable: [],
              //             waresGroups: [{}],
              //         }}
              //         onFinish={async (values) => {
              //             return await props.submitStepRegistration(0, false)
              //         }}
              //         // size="small"
              //     >
              //         <ProFormItem
              //             name="fullName"
              //             label="Полное наименование"
              //             style={{ width: '100%' }}
              //             rules={[
              //                 {
              //                     required: requiredUser,
              //                 },
              //             ]}
              //         >
              //             <AutoComplete
              //                 placeholder="Организационно-правовая форма, Название"
              //                 options={infoByName?.options}
              //                 onSelect={(value, option) => {
              //                     const data = infoByName?.result[value].data
              //                     props.formMapRef.current[0].current.setFieldsValue(
              //                         {
              //                             shortName: data?.name.short_with_opf,
              //                             fullName: data?.name.full_with_opf,
              //                             type: OrganizationTypesResponse?.data.find(
              //                                 (t) => t.code === data?.type
              //                             )?.value,
              //                             inn: data?.inn,
              //                             kpp: data?.kpp,
              //                             ogrn: data?.ogrn,
              //                             okpo: data?.okpo,
              //                             jurAddr: data?.address.value,
              //                             boss2: data?.management.name,
              //                             contactinfo12: data?.management.name,
              //                             contactinfo11: data?.management.post,
              //                             boss1: data?.management.post,
              //                         }
              //                     )
              //                 }}
              //                 onSearch={(text) => infoByNamePerformFetch(text)}
              //             />
              //         </ProFormItem>
              //         <ProFormText
              //             label="Сокращенное наименование"
              //             placeholder={
              //                 'Название, организационно-правовая форма'
              //             }
              //             name={'shortName'}
              //             rules={[{ required: requiredUser }]}
              //         />
              //         <ProFormSelect
              //             label="Вид поставщика"
              //             name={'type'}
              //             rules={[{ required: requiredUser }]}
              //             options={
              //                 OrganizationTypesResponse?.data
              //                     ? OrganizationTypesResponse.data
              //                     : []
              //             }
              //         />
              //         <ProFormText
              //             label="Наименование холдинга (если поставщик входит в холдинг)"
              //             name={'holdingName'}
              //             rules={[{ required: requiredUser }]}
              //         />
              //         <ProFormText
              //             label="Предыдущее название поставщика (в случае смены юридического лица поставщика)"
              //             name={'previousName'}
              //             rules={[{ required: requiredUser }]}
              //         />
              //         <ProFormText
              //             label="ИНН"
              //             colProps={{ md: 18, xl: 12 }}
              //             name={'inn'}
              //             rules={[{ required: requiredUser }]}
              //         />
              //         <ProFormText
              //             label="КПП"
              //             colProps={{ md: 18, xl: 12 }}
              //             name={'kpp'}
              //             rules={[{ required: requiredUser, max: 9 }]}
              //         />
              //         <ProFormText
              //             label="ОГРН"
              //             colProps={{ md: 18, xl: 12 }}
              //             name={'ogrn'}
              //             rules={[{ required: requiredUser, max: 15 }]}
              //         />
              //         <ProFormText
              //             label="ОКПО"
              //             colProps={{ md: 18, xl: 12 }}
              //             name={'okpo'}
              //             rules={[{ required: requiredUser, max: 10 }]}
              //         />
              //         <ProFormSelect
              //             label="Плательщик НДС"
              //             name={'nds'}
              //             rules={[{ required: requiredUser }]}
              //             colProps={{ md: 12, xl: 6 }}
              //             options={YesNoValues}
              //         />
              //         <ProFormDependency name={['nds']}>
              //             {({ nds }) => {
              //                 return (
              //                     <ProFormSelect
              //                         label="Система налогообложения"
              //                         name={'taxWay'}
              //                         colProps={{ md: 12, xl: 8 }}
              //                         rules={[{ required: requiredUser }]}
              //                         options={taxSystemsResponse?.data.filter(
              //                             (t) => t.payerVAT === Boolean(nds)
              //                         )}
              //                     />
              //                 )
              //             }}
              //         </ProFormDependency>
              //         <ProFormDatePicker
              //             name="companyCreatedDate"
              //             fieldProps={{
              //                 format: DateFormat.toStringDDDot,
              //             }}
              //             label="Дата создания компании (холдинга)"
              //             rules={[{ required: requiredUser }]}
              //         />
              //         <ProFormText
              //             label="Юр. адрес (адрес регистрации)"
              //             name={'jurAddr'}
              //             placeholder={
              //                 'Индекс, город, улица, дом, корпус или строение, номер офиса или квартиры'
              //             }
              //             rules={[{ required: requiredUser }]}
              //         />
              //         <ProFormText
              //             label="Фактическое местонахождение офиса"
              //             name={'officeAddr'}
              //             placeholder={
              //                 'Индекс, город, улица, дом, корпус или строение, номер офиса или квартиры'
              //             }
              //             rules={[{ required: requiredUser }]}
              //         />
              //         <ProFormText
              //             label="Почтовый адрес"
              //             name={'postAddr'}
              //             placeholder={
              //                 'Индекс, город, улица, дом, корпус или строение, номер офиса или квартиры'
              //             }
              //             rules={[{ required: requiredUser }]}
              //         />
              //         <ProFormText
              //             label="Сайт компании"
              //             name={'site'}
              //             rules={[{ required: requiredUser }]}
              //         />

              //         <ProCard
              //             title="Банковские реквизиты"
              //             bordered
              //             headerBordered
              //             style={{
              //                 marginBlockEnd: 24,
              //             }}
              //         >
              //             <ProFormGroup>
              //                 <ProFormText
              //                     label="Основной расчетный счет"
              //                     name={'mainCurrentAccount'}
              //                     colProps={{ md: 12, xl: 6 }}
              //                     rules={[{ required: requiredUser, max: 20 }]}
              //                 />
              //                 <ProFormText
              //                     label="В"
              //                     name={'bank'}
              //                     colProps={{ md: 12, xl: 6 }}
              //                     rules={[{ required: requiredUser }]}
              //                 />
              //                 <ProFormText
              //                     label="Корреспондентский счет"
              //                     name={'correspondentAccount'}
              //                     colProps={{ md: 12, xl: 6 }}
              //                     rules={[{ required: requiredUser, max: 20 }]}
              //                 />
              //                 <ProFormText
              //                     label="БИК"
              //                     name={'bik'}
              //                     colProps={{ md: 12, xl: 6 }}
              //                     rules={[{ required: requiredUser, max: 9 }]}
              //                 />
              //             </ProFormGroup>
              //             <ProFormGroup>
              //                 <ProFormText
              //                     label="Дополнительный расчетный счет"
              //                     colProps={{ md: 12, xl: 8 }}
              //                     name={'additionalCurrentAccount'}
              //                     rules={[{ required: requiredUser, max: 20 }]}
              //                 />
              //                 <ProFormText
              //                     label="В"
              //                     colProps={{ md: 12, xl: 8 }}
              //                     name={'additionalBank'}
              //                     rules={[{ required: requiredUser }]}
              //                 />
              //                 <ProFormText
              //                     label="Дополнительный БИК"
              //                     colProps={{ md: 12, xl: 8 }}
              //                     name={'additionalBik'}
              //                     rules={[{ required: requiredUser, max: 9 }]}
              //                 />
              //             </ProFormGroup>
              //         </ProCard>

              //         <ProCard
              //             title="Руководители организации"
              //             bordered
              //             headerBordered
              //             style={{
              //                 marginBlockEnd: 24,
              //             }}
              //         >
              //             <ProFormGroup>
              //                 <ProFormText
              //                     label="Должность"
              //                     colProps={{ md: 10, xl: 6 }}
              //                     name={'positionManager'}
              //                     rules={[{ required: requiredUser }]}
              //                 />
              //                 <ProFormText
              //                     label="ФИО (полностью)"
              //                     colProps={{ md: 13, xl: 9 }}
              //                     name={'fioManager'}
              //                     rules={[{ required: requiredUser }]}
              //                 />
              //                 <ProFormText
              //                     label="Действует на основании"
              //                     colProps={{ md: 13, xl: 9 }}
              //                     name={'documentManager'}
              //                     rules={[{ required: requiredUser }]}
              //                 />
              //             </ProFormGroup>
              //             <ProFormText
              //                 label="ФИО Главного бухгалтера (полностью)"
              //                 name={'fioChiefAccountant'}
              //                 rules={[{ required: requiredUser }]}
              //             />
              //             <Text italic type="secondary">
              //                 Лицо уполномоченное на подписание договоров
              //                 (заполняется в случае если подписывать Договор
              //                 будет не Руководитель организации):
              //             </Text>
              //             <ProFormGroup>
              //                 <ProFormText
              //                     label="Должность"
              //                     colProps={{ md: 9, xl: 6 }}
              //                     name={'positionViceManager'}
              //                 />
              //                 <ProFormText
              //                     label="ФИО (полностью)"
              //                     colProps={{ md: 11, xl: 8 }}
              //                     name={'fioViceManager'}
              //                 />
              //                 <ProFormText
              //                     label="Действует на основании"
              //                     colProps={{ md: 9, xl: 6 }}
              //                     name={'documentViceManager'}
              //                 />
              //                 <ProFormDatePicker
              //                     name="dateBeginDover"
              //                     colProps={{ md: 7, xl: 4 }}
              //                     fieldProps={{
              //                         format: DateFormat.toStringDDDot,
              //                     }}
              //                     label="от"
              //                 />
              //             </ProFormGroup>
              //             <ProFormList
              //                 name={'employees'}
              //                 creatorButtonProps={false}
              //                 deleteIconProps={false}
              //                 copyIconProps={false}
              //             >
              //                 {(f, index) => {
              //                     const isRequired = (field: string) => {
              //                         const code =
              //                             props.formMapRef.current[0].current.getFieldValue(
              //                                 ['employees', index, 'code']
              //                             )
              //                         return contactListResponse?.data.find(
              //                             (u) => u.id === code
              //                         )?.required
              //                     }
              //                     return (
              //                         <ProFormGroup size={'small'}>
              //                             <ProFormText name={'code'} hidden />
              //                             <ProFormText
              //                                 label="Роль"
              //                                 colProps={{ md: 3 }}
              //                                 name={'post'}
              //                                 readonly
              //                             />
              //                             <ProFormText
              //                                 label="Должность"
              //                                 colProps={{ flex: 'auto' }}
              //                                 name={'job'}
              //                                 rules={[
              //                                     {
              //                                         required:
              //                                             isRequired('job'),
              //                                         message:
              //                                             'Поле обязательно для заполнения',
              //                                     },
              //                                     ({ getFieldValue }) => ({
              //                                         validator(_, value) {
              //                                             return validatorEmployee(
              //                                                 getFieldValue,
              //                                                 index,
              //                                                 value
              //                                             )
              //                                         },
              //                                     }),
              //                                 ]}
              //                             />
              //                             <ProFormText
              //                                 label="ФИО"
              //                                 colProps={{ flex: 'auto' }}
              //                                 name={'fio'}
              //                                 rules={[
              //                                     {
              //                                         required:
              //                                             isRequired('fio'),
              //                                         message:
              //                                             'Поле обязательно для заполнения',
              //                                     },
              //                                     ({ getFieldValue }) => ({
              //                                         validator(_, value) {
              //                                             return validatorEmployee(
              //                                                 getFieldValue,
              //                                                 index,
              //                                                 value
              //                                             )
              //                                         },
              //                                     }),
              //                                 ]}
              //                             />
              //                             <ProFormText
              //                                 label="Телефон"
              //                                 colProps={{ flex: 'auto' }}
              //                                 name={'phone'}
              //                                 rules={[
              //                                     {
              //                                         required:
              //                                             isRequired('phone'),
              //                                         message:
              //                                             'Поле обязательно для заполнения',
              //                                     },
              //                                     ({ getFieldValue }) => ({
              //                                         validator(_, value) {
              //                                             return validatorEmployee(
              //                                                 getFieldValue,
              //                                                 index,
              //                                                 value
              //                                             )
              //                                         },
              //                                     }),
              //                                 ]}
              //                             />
              //                             <ProFormText
              //                                 label="Эл.адрес"
              //                                 colProps={{ flex: 'auto' }}
              //                                 name={'email'}
              //                                 rules={[
              //                                     {
              //                                         required:
              //                                             isRequired('email'),
              //                                         message:
              //                                             'Поле обязательно для заполнения',
              //                                     },
              //                                     {
              //                                         type: 'email',
              //                                         message:
              //                                             'Пожалуйста, введите корректный E-mail!',
              //                                     },
              //                                     ({ getFieldValue }) => ({
              //                                         validator(_, value) {
              //                                             return validatorEmployee(
              //                                                 getFieldValue,
              //                                                 index,
              //                                                 value
              //                                             )
              //                                         },
              //                                     }),
              //                                 ]}
              //                             />
              //                         </ProFormGroup>
              //                     )
              //                 }}
              //             </ProFormList>
              //             {/* <ProFormList
              //                 name={'employees'}
              //                 creatorButtonProps={false}
              //                 deleteIconProps={false}
              //                 copyIconProps={false}
              //             >
              //                 {(f, index) => {
              //                     return (
              //                         <ProFormGroup size={'small'}>
              //                             <ProFormText name={'code'} hidden />
              //                             <ProFormText
              //                                 label="Роль"
              //                                 colProps={{ md: 3 }}
              //                                 name={'post'}
              //                                 readonly
              //                             />
              //                             <ProFormText
              //                                 label="Должность"
              //                                 colProps={{ flex: 'auto' }}
              //                                 name={'job'}
              //                                 rules={[
              //                                     ({ getFieldValue }) => ({
              //                                         validator(_, value) {
              //                                             return validatorEmployee(
              //                                                 getFieldValue,
              //                                                 index,
              //                                                 value
              //                                             )
              //                                         },
              //                                     }),
              //                                 ]}
              //                             />
              //                             <ProFormText
              //                                 label="ФИО"
              //                                 colProps={{ flex: 'auto' }}
              //                                 name={'fio'}
              //                                 rules={[
              //                                     ({ getFieldValue }) => ({
              //                                         validator(_, value) {
              //                                             return validatorEmployee(
              //                                                 getFieldValue,
              //                                                 index,
              //                                                 value
              //                                             )
              //                                         },
              //                                     }),
              //                                 ]}
              //                             />
              //                             <ProFormText
              //                                 label="Телефон"
              //                                 colProps={{ flex: 'auto' }}
              //                                 name={'phone'}
              //                                 rules={[
              //                                     ({ getFieldValue }) => ({
              //                                         validator(_, value) {
              //                                             return validatorEmployee(
              //                                                 getFieldValue,
              //                                                 index,
              //                                                 value
              //                                             )
              //                                         },
              //                                     }),
              //                                 ]}
              //                             />
              //                             <ProFormText
              //                                 label="Эл.адрес"
              //                                 colProps={{ flex: 'auto' }}
              //                                 name={'email'}
              //                                 rules={[
              //                                     ({ getFieldValue }) => ({
              //                                         validator(_, value) {
              //                                             return validatorEmployee(
              //                                                 getFieldValue,
              //                                                 index,
              //                                                 value
              //                                             )
              //                                         },
              //                                     }),
              //                                     {
              //                                         type: 'email',
              //                                         message:
              //                                             'Пожалуйста, ведите корректный E-mail!',
              //                                     },
              //                                 ]}
              //                             />
              //                         </ProFormGroup>
              //                     )
              //                 }}
              //             </ProFormList> */}
              //         </ProCard>

              //         <ProCard
              //             title="Алкогольная лицензия"
              //             bordered
              //             headerBordered
              //             style={{
              //                 marginBlockEnd: 24,
              //             }}
              //         >
              //             <ProFormSelect
              //                 label="Наличие алкогольной лицензии"
              //                 name="alcoIs"
              //                 rules={[{ required: requiredUser }]}
              //                 colProps={{ md: 12, xl: 8 }}
              //                 options={YesNoValues}
              //             />
              //             <ProFormDependency name={['alcoIs']}>
              //                 {({ alcoIs }) => {
              //                     return alcoIs ? (
              //                         <>
              //                             <ProFormGroup>
              //                                 <ProFormText
              //                                     label="Серия"
              //                                     name={'alcoLicensingSeries'}
              //                                     colProps={{ md: 12, xl: 8 }}
              //                                     rules={[
              //                                         {
              //                                             required:
              //                                                 requiredUser,
              //                                             max: 8,
              //                                         },
              //                                     ]}
              //                                 />

              //                                 <ProFormText
              //                                     label="Номер"
              //                                     name={'alcoLicensingNumber'}
              //                                     colProps={{ md: 12, xl: 8 }}
              //                                     rules={[
              //                                         {
              //                                             required:
              //                                                 requiredUser,
              //                                             max: 12,
              //                                         },
              //                                     ]}
              //                                 />
              //                             </ProFormGroup>

              //                             <ProFormGroup>
              //                                 <ProFormText
              //                                     label="Лицензионный орган"
              //                                     name={'alcoLicensingAuth'}
              //                                     colProps={{ md: 18, xl: 12 }}
              //                                     rules={[
              //                                         {
              //                                             required:
              //                                                 requiredUser,
              //                                         },
              //                                     ]}
              //                                 />
              //                                 <ProFormDateRangePicker
              //                                     fieldProps={{
              //                                         format: DateFormat.toStringDDDot,
              //                                     }}
              //                                     name="alcoDateRange"
              //                                     label="Период действия"
              //                                     colProps={{ md: 18, xl: 12 }}
              //                                     rules={[
              //                                         {
              //                                             required:
              //                                                 requiredUser,
              //                                         },
              //                                     ]}
              //                                 />
              //                             </ProFormGroup>
              //                             <Text italic type="secondary">
              //                                 Обособленные подразделения
              //                                 (Перечислить обособленные
              //                                 подразделения, указанные в
              //                                 лицензии на продажу алкогольной
              //                                 продукции)
              //                             </Text>
              //                             <ProFormList
              //                                 name={'alcoTable'}
              //                                 min={1}
              //                                 creatorButtonProps={{
              //                                     creatorButtonText:
              //                                         'Добавить строку',
              //                                 }}
              //                                 deleteIconProps={{
              //                                     tooltipText: 'Удалить строку',
              //                                 }}
              //                                 copyIconProps={{
              //                                     tooltipText:
              //                                         'Копировать строку',
              //                                 }}
              //                                 // copyIconProps={false}
              //                             >
              //                                 <ProFormGroup>
              //                                     <ProFormText
              //                                         label={'Адрес'}
              //                                         colProps={{
              //                                             md: 16,
              //                                             xl: 12,
              //                                         }}
              //                                         placeholder={
              //                                             'Индекс, город, улица, дом, корпус или строение, номер офиса или квартиры'
              //                                         }
              //                                         name={'adr'}
              //                                         rules={[
              //                                             {
              //                                                 required:
              //                                                     requiredUser,
              //                                             },
              //                                         ]}
              //                                     />
              //                                     <ProFormText
              //                                         label={'КПП ОП'}
              //                                         colProps={{
              //                                             md: 10,
              //                                             xl: 6,
              //                                         }}
              //                                         placeholder={
              //                                             '_ _ _ _ _ _ _ _ _ (9 цифр)'
              //                                         }
              //                                         name={'kpp'}
              //                                         rules={[
              //                                             {
              //                                                 required:
              //                                                     requiredUser,
              //                                                 max: 9,
              //                                             },
              //                                         ]}
              //                                     />
              //                                     <ProFormText
              //                                         label={'Площадь'}
              //                                         colProps={{
              //                                             md: 10,
              //                                             xl: 6,
              //                                         }}
              //                                         placeholder={
              //                                             'Например, 10,1 кв.м.'
              //                                         }
              //                                         name={'square'}
              //                                         rules={[
              //                                             {
              //                                                 required:
              //                                                     requiredUser,
              //                                             },
              //                                         ]}
              //                                     />
              //                                 </ProFormGroup>
              //                             </ProFormList>
              //                         </>
              //                     ) : (
              //                         <></>
              //                     )
              //                 }}
              //             </ProFormDependency>
              //         </ProCard>

              //         <ProCard
              //             title="Группы товаров"
              //             bordered
              //             headerBordered
              //             style={{
              //                 marginBlockEnd: 24,
              //             }}
              //         >
              //             <ProFormList
              //                 name={'waresGroups'}
              //                 min={1}
              //                 creatorButtonProps={{
              //                     creatorButtonText: 'Добавить строку',
              //                 }}
              //                 deleteIconProps={{
              //                     tooltipText: 'Удалить строку',
              //                 }}
              //                 copyIconProps={{
              //                     tooltipText: 'Копировать строку',
              //                 }}
              //                 // copyIconProps={false}
              //                 rules={[
              //                     {
              //                         validator: async (_, waresGroups) => {
              //                             const hasPriority = waresGroups?.some(
              //                                 (item: any) =>
              //                                     item.priority === true
              //                             )
              //                             if (!hasPriority) {
              //                                 throw new Error(
              //                                     'Необходимо выбрать одну группу товаров как приоритетную'
              //                                 )
              //                             }
              //                         },
              //                     },
              //                 ]}
              //             >
              //                 {(f, index) => (
              //                     <ProFormGroup size={'small'}>
              //                         <ProFormSelect
              //                             label="Направление"
              //                             colProps={{ flex: 'auto' }}
              //                             name={'waresFood'}
              //                             rules={[{ required: requiredUser }]}
              //                             options={
              //                                 waresGroupsResponse?.waresType
              //                             }
              //                         />
              //                         <ProFormDependency name={['waresFood']}>
              //                             {(depValues) => (
              //                                 <ProFormSelect
              //                                     label="Группа"
              //                                     colProps={{ flex: 'auto' }}
              //                                     name={'groupType'}
              //                                     rules={[
              //                                         {
              //                                             required:
              //                                                 requiredUser,
              //                                         },
              //                                     ]}
              //                                     options={getWaresGroupUniqueData(
              //                                         waresGroupsResponse?.data.filter(
              //                                             (d) =>
              //                                                 d.waresType ===
              //                                                 depValues.waresFood
              //                                         ),
              //                                         'groupTypeId',
              //                                         'groupTypeName'
              //                                     )}
              //                                 />
              //                             )}
              //                         </ProFormDependency>
              //                         <ProFormDependency
              //                             name={['waresFood', 'groupType']}
              //                         >
              //                             {(depValues) => (
              //                                 <ProFormSelect
              //                                     label="Сегменты"
              //                                     colProps={{ flex: 'auto' }}
              //                                     name={'segmentType'}
              //                                     options={waresGroupsResponse?.data
              //                                         .filter(
              //                                             (d) =>
              //                                                 d.waresType ===
              //                                                     depValues.waresFood &&
              //                                                 d.groupTypeId ===
              //                                                     depValues.groupType
              //                                         )
              //                                         .map((d) => ({
              //                                             value: d.groupId,
              //                                             label: d.groupName,
              //                                         }))}
              //                                     rules={[
              //                                         {
              //                                             required:
              //                                                 requiredUser,
              //                                         },
              //                                     ]}
              //                                 />
              //                             )}
              //                         </ProFormDependency>
              //                         <ProFormCheckbox
              //                             name={['priority']}
              //                             colProps={{ flex: 'auto' }}
              //                             label="Приоритетный"
              //                             fieldProps={{
              //                                 onChange: (e) => {
              //                                     //получаем текущее значение формы
              //                                     const values =
              //                                         props.formMapRef.current[0]?.current?.getFieldsValue()
              //                                             ?.waresGroups || []

              //                                     //обновляем все элементы
              //                                     const updatedValues =
              //                                         values.map(
              //                                             (
              //                                                 item: any,
              //                                                 idx: number
              //                                             ) => ({
              //                                                 ...item,
              //                                                 priority:
              //                                                     idx === index
              //                                                         ? e.target
              //                                                               .checked
              //                                                         : false,
              //                                             })
              //                                         )

              //                                     //устанавливаем обновлённые значения в форму
              //                                     props.formMapRef.current[0]?.current?.setFieldsValue(
              //                                         {
              //                                             waresGroups:
              //                                                 updatedValues,
              //                                         }
              //                                     )
              //                                 },
              //                             }}
              //                             tooltip={
              //                                 'Приоритетная группа в коммерческом предложении. По ней будет определяться основной согласователь КП'
              //                             }
              //                         />

              //                         <ProFormText
              //                             label="Торговые марки"
              //                             colProps={{ flex: 'auto' }}
              //                             name={'brands'}
              //                         />
              //                         <ProFormSelect
              //                             label="Статус в отношении категории или ТМ"
              //                             colProps={{ flex: 'auto' }}
              //                             name={'status'}
              //                             rules={[{ required: requiredUser }]}
              //                             options={
              //                                 organizationStatusTMResponse?.data
              //                                     ? organizationStatusTMResponse?.data
              //                                     : []
              //                             }
              //                         />
              //                     </ProFormGroup>
              //                 )}
              //             </ProFormList>

              //             {/* <ProFormList
              //   name={"waresGroups"}
              //   min={1}
              //   creatorButtonProps={{
              //     creatorButtonText: "Добавить строку",
              //   }}
              //   deleteIconProps={{ tooltipText: "Удалить строку" }}
              //   copyIconProps={{ tooltipText: "Копировать строку" }}
              //   // copyIconProps={false}
              // >
              //   {(f, index) => (
              //     <ProFormGroup size={"small"}>
              //       <ProFormSelect
              //         label="Направление"
              //         colProps={{ flex: "auto" }}
              //         name={"waresFood"}
              //         rules={[{ required: requiredUser }]}
              //         options={waresGroupsResponse?.waresType}
              //       />
              //       <ProFormDependency name={["waresFood"]}>
              //         {(depValues) => (
              //           <ProFormSelect
              //             label="Группа"
              //             colProps={{ flex: "auto" }}
              //             name={"groupType"}
              //             rules={[{ required: requiredUser }]}
              //             options={getWaresGroupUniqueData(
              //               waresGroupsResponse?.data.filter(
              //                 (d) => d.waresType === depValues.waresFood
              //               ),
              //               "groupTypeId",
              //               "groupTypeName"
              //             )}
              //           />
              //         )}
              //       </ProFormDependency>
              //       <ProFormDependency name={["waresFood", "groupType"]}>
              //         {(depValues) => (
              //           <ProFormSelect
              //             label="Сегменты"
              //             colProps={{ flex: "auto" }}
              //             name={"segmentType"}
              //             options={waresGroupsResponse?.data
              //               .filter(
              //                 (d) =>
              //                   d.waresType === depValues.waresFood &&
              //                   d.groupTypeId === depValues.groupType
              //               )
              //               .map((d) => ({
              //                 value: d.groupId,
              //                 label: d.groupName,
              //               }))}
              //             rules={[{ required: requiredUser }]}
              //           />
              //         )}
              //       </ProFormDependency>
              //       <ProFormCheckbox
              //         name="priority"
              //         colProps={{ flex: "auto" }}
              //         label="Приоритетный"
              //         // disabled={true}
              //         fieldProps={{ value: index === 0 ? true : false }}
              //         tooltip={
              //           "Приоритетная группа в коммерческом предложении. По ней будет определяться основной согласователь КП"
              //         }
              //       />

              //       <ProFormText
              //         label="Торговые марки"
              //         colProps={{ flex: "auto" }}
              //         name={"brands"}
              //       />
              //       <ProFormSelect
              //         label="Статус в отношении категории или ТМ"
              //         colProps={{ flex: "auto" }}
              //         name={"status"}
              //         rules={[{ required: requiredUser }]}
              //         options={
              //           organizationStatusTMResponse?.data
              //             ? organizationStatusTMResponse?.data
              //             : []
              //         }
              //       />
              //     </ProFormGroup>
              //   )}
              // </ProFormList> */}
              //         </ProCard>

              //         <ProFormDependency name={['waresGroups']}>
              //             {({ waresGroups }) => {
              //                 let mercury
              //                 if (waresGroups.length) {
              //                     for (const w of waresGroups) {
              //                         if (w.segmentType) {
              //                             mercury =
              //                                 waresGroupsResponse?.data.find(
              //                                     (d) =>
              //                                         d.groupId ===
              //                                         w.segmentType
              //                                 )?.mercury
              //                             if (mercury) break
              //                         }
              //                     }
              //                 }
              //                 return mercury ? (
              //                     <ProFormText
              //                         label={
              //                             <Space>
              //                                 GUID (хозяйствующего субъекта, а
              //                                 не площадки) поставщика в базе
              //                                 Меркурий (обязателен для некоторых
              //                                 групп товаров)
              //                                 <Link
              //                                     href={
              //                                         'https://cerberus.vetrf.ru/cerberus/hs/'
              //                                     }
              //                                     target="_blank"
              //                                 >
              //                                     Цербер
              //                                 </Link>
              //                             </Space>
              //                         }
              //                         name={'mercuryGuid'}
              //                         rules={[{ required: requiredUser }]}
              //                     />
              //                 ) : (
              //                     <></>
              //                 )
              //             }}
              //         </ProFormDependency>

              //         <ProFormSelect
              //             mode={'multiple'}
              //             label="Формат торговой сети для поставок (Суперсторы «Самбери, супермаркеты «Самбери /Spar», дискаунтеры «Близкий», минимаркеты «Раз-Два».)"
              //             name={'format'}
              //             rules={[{ required: requiredUser }]}
              //             options={formatsResponse?.data}
              //         />

              //         <ProFormSelect
              //             label="Возможность производства товаров под Собственной торговой маркой (СТМ)"
              //             colProps={{ md: 18, xl: 12 }}
              //             name={'stm'}
              //             rules={[{ required: requiredUser }]}
              //             options={YesNoValues}
              //         />

              //         <ProFormSelect
              //             label="Вид коммерческого предложения * (Статус договора)"
              //             colProps={{ md: 18, xl: 12 }}
              //             name={'commercialOffer'}
              //             rules={[{ required: requiredUser }]}
              //             options={
              //                 commercialOfferTypesResponse?.data
              //                     ? commercialOfferTypesResponse?.data
              //                     : []
              //             }
              //         />

              //         <ProFormSelect
              //             label="Возможность электронного обмена документами в системе EDI"
              //             name="edi"
              //             rules={[{ required: requiredUser }]}
              //             options={YesNoValues}
              //         />

              //         <ProFormSelect
              //             label="Подтверждаю возможность работы с юридически значимыми документами по ЭДО"
              //             name="edo"
              //             rules={[{ required: requiredUser }]}
              //             options={YesNoValues}
              //         />

              //         <ProFormDependency name={['edo']}>
              //             {({ edo }) => {
              //                 return (
              //                     <>
              //                         <ProFormSelect
              //                             label="Провайдер EDI/ЭДО"
              //                             name="providerEdo"
              //                             rules={[
              //                                 { required: edo ? true : false },
              //                             ]}
              //                             options={providersEdoResponse?.data.map(
              //                                 (p) => ({
              //                                     value: p.code,
              //                                     label: p.name,
              //                                 })
              //                             )}
              //                         />
              //                         <ProFormText
              //                             label={'ID в системе ЭДО'}
              //                             tooltip={
              //                                 'ID контрагента можно скопировать из системы Контур.Диадок, СБИС или других провайдеров'
              //                             }
              //                             name={'idEdo'}
              //                             rules={[
              //                                 { required: edo ? true : false },
              //                                 {
              //                                     //более 10 символов, и минимум 1 цифра и 1 буква
              //                                     message:
              //                                         'Некорректно заполнено поле (не менее 10 символов, и среди них не все буквы, и не все цифры)',
              //                                     pattern: new RegExp(
              //                                         '^(?=.{10,})(?=.*[a-zA-Z])(?=.*\\d)^[a-zA-Z\\d]+$'
              //                                     ),
              //                                 },
              //                             ]}
              //                         />
              //                     </>
              //                 )
              //             }}
              //         </ProFormDependency>

              //         <ProFormSelect
              //             label="Наличие возможности печати маркировочных ярлыков с указанием штрих-кодов"
              //             name="barcodePossibility"
              //             rules={[{ required: requiredUser }]}
              //             options={YesNoValues}
              //         />

              //         <ProFormCheckbox
              //             name="personalAgree"
              //             rules={[{ required: requiredUser }]}
              //         >
              //             Настоящим при размещении (вводе) своих персональных
              //             данных на Интернет-сайте lkp-new.samberi.com я даю
              //             свое СОГЛАСИЕ на обработку своих персональных данных,
              //             указанных в настоящей Анкете, и подтверждаю, что даю
              //             такое согласие, действуя в своей воле и в своем
              //             интересе.
              //         </ProFormCheckbox>
              //     </StepsForm.StepForm>

              //     <StepsForm.StepForm
              //         name="step2"
              //         title={'Технические условия сотрудничества'}
              //         disabled={props.disabledForm}
              //         scrollToFirstError={true}
              //         dateFormatter={'string'}
              //         grid={true}
              //         initialValues={{
              //             schemeTable: [{}],
              //             contactOfProviderTable: [{}],
              //         }}
              //         onFinish={async (values) => {
              //             return await props.submitStepRegistration(1, false)
              //         }}
              //     >
              //         <Text strong italic style={{ fontSize: 18 }}>
              //             {/* <Title level={4}> */}
              //             Если ниже будут выбраны типовые условия
              //             сотрудничества, вам будет предложено заключить типовой
              //             договор поставки с возможностью его подписания в ЭДО в
              //             течение 3 рабочих дней. Если условия будут выбраны
              //             нетиповые или вы выберите возможность составления
              //             листа разногласий к договору поставки, то срок
              //             согласования может составить не менее 10 рабочих дней
              //             {/* </Title> */}
              //         </Text>
              //         <ProCard
              //             title="Типовая форма договора поставки Покупателя"
              //             bordered
              //             headerBordered
              //             style={{
              //                 marginBlockEnd: 24,
              //                 marginBlockStart: 24,
              //             }}
              //         >
              //             <ProFormGroup size={'small'}>
              //                 <ProFormSelect
              //                     label={
              //                         <Space>
              //                             Подтвердить согласие на подписание
              //                             <Link
              //                                 href={returnStandardFileList()}
              //                                 target="_blank"
              //                             >
              //                                 типовой формы договора поставки
              //                                 Покупателя
              //                             </Link>
              //                         </Space>
              //                     }
              //                     colProps={{ md: 18, xl: 12 }}
              //                     name={'signingStandardForm'}
              //                     rules={[{ required: requiredUser }]}
              //                     options={[
              //                         {
              //                             value: 1,
              //                             label: 'Подтверждаю',
              //                         },
              //                         {
              //                             value: 0,
              //                             label: 'Отказаться',
              //                         },
              //                     ]}
              //                 />
              //                 {/* <ProForm.Item
              //     noStyle
              //     shouldUpdate={(prevValues, currentValues) =>
              //       prevValues.waresGroups !== currentValues.waresGroups
              //     }
              //   >
              //     {() => {
              //       //решение неочень, обновляется при любом событии формы, надо подумать
              //       const file = returnStandardFileList();
              //       return file ? (
              //         <ProFormUploadButton
              //           max={1}
              //           fileList={file}
              //           colProps={{ flex: "auto" }}
              //           fieldProps={{
              //             showUploadList: { showRemoveIcon: false },
              //           }}
              //         />
              //       ) : (
              //         ""
              //       );
              //     }}
              //   </ProForm.Item> */}
              //             </ProFormGroup>
              //         </ProCard>
              //         <ProCard
              //             title="Предлагаемая транспортная схема поставок в города присутствия магазинов сети"
              //             bordered
              //             headerBordered
              //             style={{
              //                 marginBlockEnd: 24,
              //                 marginBlockStart: 24,
              //             }}
              //         >
              //             <ProFormList
              //                 name={'schemeTable'}
              //                 min={1}
              //                 creatorButtonProps={{
              //                     creatorButtonText: 'Добавить строку',
              //                 }}
              //                 deleteIconProps={{
              //                     tooltipText: 'Удалить строку',
              //                 }}
              //                 copyIconProps={{
              //                     tooltipText: 'Копировать строку',
              //                 }}
              //                 // copyIconProps={false}
              //             >
              //                 {(f, index) => (
              //                     <ProFormGroup size={'small'}>
              //                         <ProFormSelect
              //                             label="Куда"
              //                             colProps={{ flex: 'auto' }}
              //                             name="where"
              //                             rules={[{ required: requiredUser }]}
              //                             options={
              //                                 citiesResponse?.data
              //                                     ? citiesResponse?.data
              //                                           ?.filter(
              //                                               (c) => c.presence
              //                                           )
              //                                           .map((c) => ({
              //                                               value: c.id,
              //                                               label: c.value,
              //                                           }))
              //                                     : []
              //                             }
              //                         />

              //                         <ProForm.Item
              //                             noStyle
              //                             shouldUpdate={(
              //                                 prevValues,
              //                                 currentValues
              //                             ) =>
              //                                 prevValues.schemeTable[index]
              //                                     .way !==
              //                                     currentValues.schemeTable[
              //                                         index
              //                                     ].way ||
              //                                 prevValues.signingStandardForm !==
              //                                     currentValues.signingStandardForm
              //                             }
              //                         >
              //                             {({ getFieldValue }) => (
              //                                 <ProFormSelect
              //                                     label="Способ отправки грузов"
              //                                     colProps={{ flex: 'auto' }}
              //                                     name="way"
              //                                     // избавляемся от onChange, потому что при проставлении ранее сохраненнлй формы, событие не вызывается (политика ant)
              //                                     // onChange={(v) => props.onChangeTypicalConditions("way", v)}
              //                                     {...propsTypicalConditions(
              //                                         getFieldValue([
              //                                             'schemeTable',
              //                                             index,
              //                                             'way',
              //                                         ]),
              //                                         methodSendingResponse?.data
              //                                     )}
              //                                     options={optionsDisabled(
              //                                         methodSendingResponse?.data
              //                                     )}
              //                                 />
              //                             )}
              //                         </ProForm.Item>

              //                         <ProForm.Item
              //                             noStyle
              //                             shouldUpdate={(
              //                                 prevValues,
              //                                 currentValues
              //                             ) =>
              //                                 prevValues.schemeTable[index]
              //                                     .cond !==
              //                                     currentValues.schemeTable[
              //                                         index
              //                                     ].cond ||
              //                                 prevValues.signingStandardForm !==
              //                                     currentValues.signingStandardForm
              //                             }
              //                         >
              //                             {({ getFieldValue }) => (
              //                                 <ProFormSelect
              //                                     label="Условия отправки грузов"
              //                                     colProps={{ flex: 'auto' }}
              //                                     name="cond"
              //                                     {...propsTypicalConditions(
              //                                         getFieldValue([
              //                                             'schemeTable',
              //                                             index,
              //                                             'cond',
              //                                         ]),
              //                                         conditionsSendingResponse?.data
              //                                     )}
              //                                     options={optionsDisabled(
              //                                         conditionsSendingResponse?.data
              //                                     )}
              //                                     // options={
              //                                     //   conditionsSendingResponse?.data
              //                                     //     ? conditionsSendingResponse?.data
              //                                     //     : []
              //                                     // }
              //                                 />
              //                             )}
              //                         </ProForm.Item>

              //                         <ProFormText
              //                             label={
              //                                 'Мин. партия отгрузки: в руб./или в транс.ед.'
              //                             }
              //                             colProps={{ flex: 'auto' }}
              //                             name={'min'}
              //                             placeholder={'Напр. 1 коробка и т.д.'}
              //                         />
              //                         <ProFormText
              //                             label={
              //                                 '% трансп. затрат от суммы отгрузки'
              //                             }
              //                             colProps={{ flex: 'auto' }}
              //                             name={'percent'}
              //                             placeholder={
              //                                 'если доставка за свой счет указать % собств.затрат)'
              //                             }
              //                         />
              //                         <ProFormText
              //                             label={
              //                                 'Срок транспортировки груза, дней'
              //                             }
              //                             colProps={{ flex: 'auto' }}
              //                             name={'days'}
              //                             rules={[{ required: requiredUser }]}
              //                         />
              //                     </ProFormGroup>
              //                 )}
              //             </ProFormList>
              //         </ProCard>

              //         <ProCard
              //             title="Контактные данные для размещения заказов"
              //             bordered
              //             headerBordered
              //             style={{
              //                 marginBlockEnd: 24,
              //             }}
              //         >
              //             <ProFormList
              //                 name={'contactOfProviderTable'}
              //                 min={1}
              //                 creatorButtonProps={{
              //                     creatorButtonText: 'Добавить строку',
              //                 }}
              //                 deleteIconProps={{
              //                     tooltipText: 'Удалить строку',
              //                 }}
              //                 copyIconProps={{
              //                     tooltipText: 'Копировать строку',
              //                 }}
              //                 // copyIconProps={false}
              //             >
              //                 <ProFormGroup size={'small'}>
              //                     <ProFormText
              //                         label={'Производитель'}
              //                         colProps={{ flex: 'auto' }}
              //                         name={'producer'}
              //                         rules={[{ required: requiredUser }]}
              //                     />
              //                     <ProFormSelect
              //                         label="Сегменты"
              //                         colProps={{ flex: 'auto' }}
              //                         name="segment"
              //                         rules={[{ required: requiredUser }]}
              //                         options={
              //                             waresGroupsResponse?.data
              //                                 ? waresGroupsResponse?.data.map(
              //                                       (w) => ({
              //                                           value: w.groupId,
              //                                           label: w.groupName,
              //                                       })
              //                                   )
              //                                 : []
              //                         }
              //                     />

              //                     <ProFormSelect
              //                         label="Города"
              //                         colProps={{ flex: 'auto' }}
              //                         name="city"
              //                         rules={[{ required: requiredUser }]}
              //                         options={
              //                             citiesResponse?.data
              //                                 ? citiesResponse?.data
              //                                       ?.filter((c) => c.presence)
              //                                       .map((c) => ({
              //                                           value: c.id,
              //                                           label: c.value,
              //                                       }))
              //                                 : []
              //                         }
              //                     />
              //                     <ProFormText
              //                         label={'ФИО, должность'}
              //                         colProps={{ flex: 'auto' }}
              //                         name={'fio'}
              //                         rules={[{ required: requiredUser }]}
              //                     />
              //                     <ProFormText
              //                         label="Эл.адрес"
              //                         colProps={{ flex: 'auto' }}
              //                         name={'email'}
              //                         rules={[
              //                             { required: requiredUser },
              //                             {
              //                                 type: 'email',
              //                             },
              //                         ]}
              //                     />
              //                     <ProFormText
              //                         name="phone"
              //                         label={'Телефон'}
              //                         colProps={{ flex: 'auto' }}
              //                         rules={[
              //                             {
              //                                 required: requiredUser,
              //                             },
              //                         ]}
              //                     />
              //                     <ProFormTimePicker.RangePicker
              //                         name="timeRange"
              //                         colProps={{ flex: 'auto' }}
              //                         label="Время работы"
              //                         fieldProps={{
              //                             format: 'HH:mm',
              //                         }}
              //                     />
              //                 </ProFormGroup>
              //             </ProFormList>
              //         </ProCard>

              //         <ProFormGroup size={'small'}>
              //             <ProForm.Item
              //                 noStyle
              //                 shouldUpdate={(prevValues, currentValues) =>
              //                     prevValues.freeDelivery !==
              //                         currentValues.freeDelivery ||
              //                     prevValues.signingStandardForm !==
              //                         currentValues.signingStandardForm
              //                 }
              //             >
              //                 {({ getFieldValue }) => (
              //                     <ProFormSelect
              //                         label="Бесплатная доставка поставщика до"
              //                         colProps={{ md: 12, xl: 8 }}
              //                         name="freeDelivery"
              //                         {...propsTypicalConditions(
              //                             getFieldValue('freeDelivery'),
              //                             freeDeliveryResponse?.data
              //                         )}
              //                         options={optionsDisabled(
              //                             freeDeliveryResponse?.data
              //                         )}
              //                         // options={
              //                         //   freeDeliveryResponse?.data
              //                         //     ? freeDeliveryResponse?.data
              //                         //     : []
              //                         // }
              //                     />
              //                 )}
              //             </ProForm.Item>
              //             <ProFormDependency name={['freeDelivery']}>
              //                 {({ freeDelivery }) => {
              //                     const needCity =
              //                         freeDeliveryResponse?.data.find(
              //                             (d) => d.value === freeDelivery
              //                         )?.needCity
              //                     return needCity ? (
              //                         <ProFormSelect
              //                             label="Указать в каком городе"
              //                             colProps={{ flex: 'auto' }}
              //                             name="deliveryCity"
              //                             rules={[{ required: requiredUser }]}
              //                             options={
              //                                 citiesResponse?.data
              //                                     ? citiesResponse?.data?.map(
              //                                           (c) => ({
              //                                               value: c.id,
              //                                               label: c.value,
              //                                           })
              //                                       )
              //                                     : []
              //                             }
              //                         />
              //                     ) : (
              //                         <></>
              //                     )
              //                 }}
              //             </ProFormDependency>
              //         </ProFormGroup>

              //         <ProFormGroup size={'small'}>
              //             <ProForm.Item
              //                 noStyle
              //                 shouldUpdate={(prevValues, currentValues) =>
              //                     prevValues.pallet !== currentValues.pallet ||
              //                     prevValues.signingStandardForm !==
              //                         currentValues.signingStandardForm
              //                 }
              //             >
              //                 {({ getFieldValue }) => (
              //                     <ProFormSelect
              //                         label="Осуществляется ли поставщиком доставка товара на поддонах? "
              //                         name="pallet"
              //                         colProps={{ md: 12, xl: 8 }}
              //                         {...propsTypicalConditions(
              //                             getFieldValue('pallet'),
              //                             YesNoValuesTypical(true)
              //                         )}
              //                         // options={YesNoValuesTypical(true)}
              //                         options={optionsDisabled(
              //                             YesNoValuesTypical(true)
              //                         )}
              //                     />
              //                 )}
              //             </ProForm.Item>
              //             <ProFormDependency name={['pallet']}>
              //                 {({ pallet }) => {
              //                     return pallet ? (
              //                         <ProForm.Item
              //                             noStyle
              //                             shouldUpdate={(
              //                                 prevValues,
              //                                 currentValues
              //                             ) =>
              //                                 prevValues.palletsReturn !==
              //                                     currentValues.palletsReturn ||
              //                                 prevValues.signingStandardForm !==
              //                                     currentValues.signingStandardForm
              //                             }
              //                         >
              //                             {({ getFieldValue }) => (
              //                                 <ProFormSelect
              //                                     label="Являются ли поддоны возвратной тарой"
              //                                     name="palletsReturn"
              //                                     colProps={{ md: 12, xl: 8 }}
              //                                     {...propsTypicalConditions(
              //                                         getFieldValue(
              //                                             'palletsReturn'
              //                                         ),
              //                                         YesNoValuesTypical(false)
              //                                     )}
              //                                     // options={YesNoValuesTypical(false)}
              //                                     options={optionsDisabled(
              //                                         YesNoValuesTypical(false)
              //                                     )}
              //                                 />
              //                             )}
              //                         </ProForm.Item>
              //                     ) : (
              //                         <></>
              //                     )
              //                 }}
              //             </ProFormDependency>
              //         </ProFormGroup>

              //         <ProFormGroup size={'small'}>
              //             <ProForm.Item
              //                 noStyle
              //                 shouldUpdate={(prevValues, currentValues) =>
              //                     prevValues.temperature !==
              //                         currentValues.temperature ||
              //                     prevValues.signingStandardForm !==
              //                         currentValues.signingStandardForm
              //                 }
              //             >
              //                 {({ getFieldValue }) => (
              //                     <ProFormSelect
              //                         label="Рекомендуемый температурный режим для грузов"
              //                         colProps={{ md: 12, xl: 8 }}
              //                         name="temperature"
              //                         {...propsTypicalConditions(
              //                             getFieldValue('temperature'),
              //                             tempModesResponse?.data
              //                         )}
              //                         options={optionsDisabled(
              //                             tempModesResponse?.data
              //                         )}
              //                         // options={
              //                         //   tempModesResponse?.data ? tempModesResponse?.data : []
              //                         // }
              //                     />
              //                 )}
              //             </ProForm.Item>
              //             <ProFormDependency name={['temperature']}>
              //                 {({ temperature }) => {
              //                     const needDetail =
              //                         tempModesResponse?.data.find(
              //                             (d) => d.value === temperature
              //                         )?.needDetail
              //                     return needDetail ? (
              //                         <ProFormText
              //                             rules={[{ required: requiredUser }]}
              //                             colProps={{ flex: 'auto' }}
              //                             label={
              //                                 'Укажите режим хранения и для каких видов товаров'
              //                             }
              //                             name={'temperatureDetail'}
              //                         />
              //                     ) : (
              //                         <></>
              //                     )
              //                 }}
              //             </ProFormDependency>
              //         </ProFormGroup>
              //     </StepsForm.StepForm>

              //     <StepsForm.StepForm
              //         name="step3"
              //         title={'Коммерческие условия'}
              //         disabled={props.disabledForm}
              //         scrollToFirstError={true}
              //         grid={true}
              //         onFinish={async (values) => {
              //             return await props.submitStepRegistration(2, false)
              //             // if (props.formId) {
              //             //   return true;
              //             //   // await props.submitFirstStepRegistration(values);
              //             // } else {
              //             //   const confirmed = await modal.confirm({
              //             //     title:
              //             //       "Для следующего шага необходимо сохранить анкету. Сохранить?",
              //             //     centered: true,
              //             //     icon: <ExclamationCircleOutlined rev={undefined} />,
              //             //     okText: "Подтвердить",
              //             //     async onOk() {
              //             //       return await props.submitStepRegistration(2);
              //             //     },
              //             //     onCancel() {
              //             //       return false;
              //             //     },
              //             //   });
              //             //   return confirmed;
              //             // }
              //         }}
              //     >
              //         {/* это чтобы прогрузились initialValue */}
              //         {commercialRulesResponse?.data ? (
              //             <>
              //                 <ProForm.Item
              //                     noStyle
              //                     shouldUpdate={(prevValues, currentValues) =>
              //                         prevValues.defermentOfPayment !==
              //                         currentValues.defermentOfPayment
              //                     }
              //                 >
              //                     {({ getFieldValue }) => (
              //                         <ProFormDigit
              //                             label="Планируемая стартовая отсрочка платежа"
              //                             name="defermentOfPayment"
              //                             colProps={{ md: 18, xl: 12 }}
              //                             {...propsRulesCommercialTerms(
              //                                 'defermentOfPayment'
              //                             )}
              //                             {...propsRulesTypicalConditions(
              //                                 getFieldValue(
              //                                     'defermentOfPayment'
              //                                 ),
              //                                 'defermentOfPayment',
              //                                 'дней'
              //                             )}
              //                         />
              //                     )}
              //                 </ProForm.Item>
              //                 <ProForm.Item
              //                     noStyle
              //                     shouldUpdate={(prevValues, currentValues) =>
              //                         prevValues.transferOfOwnership !==
              //                         currentValues.transferOfOwnership
              //                     }
              //                 >
              //                     {({ getFieldValue }) => (
              //                         <ProFormSelect
              //                             label="Переход права собственности"
              //                             name="transferOfOwnership"
              //                             {...propsTypicalConditions(
              //                                 getFieldValue(
              //                                     'transferOfOwnership'
              //                                 ),
              //                                 transferOfOwnershipResponse?.data
              //                             )}
              //                             options={
              //                                 transferOfOwnershipResponse?.data
              //                                     ? transferOfOwnershipResponse?.data
              //                                     : []
              //                             }
              //                         />
              //                     )}
              //                 </ProForm.Item>
              //                 <ProForm.Item
              //                     noStyle
              //                     shouldUpdate={(prevValues, currentValues) =>
              //                         prevValues.underSupplyGoods !==
              //                         currentValues.underSupplyGoods
              //                     }
              //                 >
              //                     {({ getFieldValue }) => (
              //                         <ProFormDigit
              //                             label="Штраф за недопоставку, % от суммы недопоставленного товара"
              //                             name="underSupplyGoods"
              //                             colProps={{ md: 18, xl: 12 }}
              //                             {...propsRulesCommercialTerms(
              //                                 'underSupplyGoods'
              //                             )}
              //                             {...propsRulesTypicalConditions(
              //                                 getFieldValue('underSupplyGoods'),
              //                                 'underSupplyGoods',
              //                                 '%'
              //                             )}
              //                         />
              //                     )}
              //                 </ProForm.Item>
              //                 <ProForm.Item
              //                     noStyle
              //                     shouldUpdate={(prevValues, currentValues) =>
              //                         prevValues.underSupplyPromo !==
              //                         currentValues.underSupplyPromo
              //                     }
              //                 >
              //                     {({ getFieldValue }) => (
              //                         <ProFormDigit
              //                             label="Штраф за недопоставку на промо"
              //                             name="underSupplyPromo"
              //                             colProps={{ md: 18, xl: 12 }}
              //                             {...propsRulesCommercialTerms(
              //                                 'underSupplyPromo'
              //                             )}
              //                             {...propsRulesTypicalConditions(
              //                                 getFieldValue('underSupplyPromo'),
              //                                 'underSupplyPromo',
              //                                 '%'
              //                             )}
              //                         />
              //                     )}
              //                 </ProForm.Item>
              //                 <ProForm.Item
              //                     noStyle
              //                     shouldUpdate={(prevValues, currentValues) =>
              //                         prevValues.serviceForOrders !==
              //                         currentValues.serviceForOrders
              //                     }
              //                 >
              //                     {({ getFieldValue }) => (
              //                         <ProFormDigit
              //                             label="Согласованный уровень сервиса по заказам"
              //                             name="serviceForOrders"
              //                             colProps={{ md: 18, xl: 12 }}
              //                             {...propsRulesCommercialTerms(
              //                                 'serviceForOrders'
              //                             )}
              //                             {...propsRulesTypicalConditions(
              //                                 getFieldValue('serviceForOrders'),
              //                                 'serviceForOrders',
              //                                 '%'
              //                             )}
              //                         />
              //                     )}
              //                 </ProForm.Item>
              //                 <ProForm.Item
              //                     noStyle
              //                     shouldUpdate={(prevValues, currentValues) =>
              //                         prevValues.penaltyPaymentPremiums !==
              //                         currentValues.penaltyPaymentPremiums
              //                     }
              //                 >
              //                     {({ getFieldValue }) => (
              //                         <ProFormDigit
              //                             label="Штраф за нарушение поставщиком сроков выплаты согласованных Сторонами премий и услуг"
              //                             name="penaltyPaymentPremiums"
              //                             colProps={{ md: 18, xl: 12 }}
              //                             {...propsRulesCommercialTerms(
              //                                 'penaltyPaymentPremiums'
              //                             )}
              //                             {...propsRulesTypicalConditions(
              //                                 getFieldValue(
              //                                     'penaltyPaymentPremiums'
              //                                 ),
              //                                 'penaltyPaymentPremiums',
              //                                 '%'
              //                             )}
              //                         />
              //                     )}
              //                 </ProForm.Item>
              //                 <ProForm.Item
              //                     noStyle
              //                     shouldUpdate={(prevValues, currentValues) =>
              //                         prevValues.penaltyPaymentGoods !==
              //                         currentValues.penaltyPaymentGoods
              //                     }
              //                 >
              //                     {({ getFieldValue }) => (
              //                         <ProFormDigit
              //                             label="Штраф за нарушение Покупателем сроков оплаты за товар"
              //                             name="penaltyPaymentGoods"
              //                             colProps={{ md: 18, xl: 12 }}
              //                             {...propsRulesCommercialTerms(
              //                                 'penaltyPaymentGoods'
              //                             )}
              //                             {...propsRulesTypicalConditions(
              //                                 getFieldValue(
              //                                     'penaltyPaymentGoods'
              //                                 ),
              //                                 'penaltyPaymentGoods',
              //                                 '%'
              //                             )}
              //                         />
              //                     )}
              //                 </ProForm.Item>
              //                 <ProForm.Item
              //                     noStyle
              //                     shouldUpdate={(prevValues, currentValues) =>
              //                         prevValues.penaltyShipmentAlco !==
              //                         currentValues.penaltyShipmentAlco
              //                     }
              //                 >
              //                     {({ getFieldValue }) => (
              //                         <ProFormDigit
              //                             label="Штраф за не уведомление Покупателя об отгрузке алкогольной продукции"
              //                             name="penaltyShipmentAlco"
              //                             colProps={{ md: 18, xl: 12 }}
              //                             {...propsRulesCommercialTerms(
              //                                 'penaltyShipmentAlco'
              //                             )}
              //                             {...propsRulesTypicalConditions(
              //                                 getFieldValue(
              //                                     'penaltyShipmentAlco'
              //                                 ),
              //                                 'penaltyShipmentAlco',
              //                                 '%'
              //                             )}
              //                         />
              //                     )}
              //                 </ProForm.Item>
              //                 <ProForm.Item
              //                     noStyle
              //                     shouldUpdate={(prevValues, currentValues) =>
              //                         prevValues.penaltyAlcoWarehouse !==
              //                         currentValues.penaltyAlcoWarehouse
              //                     }
              //                 >
              //                     {({ getFieldValue }) => (
              //                         <ProFormDigit
              //                             label="Штраф за не уведомление или просрочку уведомления о складе алкогольной продукции"
              //                             name="penaltyAlcoWarehouse"
              //                             colProps={{ md: 18, xl: 12 }}
              //                             {...propsRulesCommercialTerms(
              //                                 'penaltyAlcoWarehouse'
              //                             )}
              //                             {...propsRulesTypicalConditions(
              //                                 getFieldValue(
              //                                     'penaltyAlcoWarehouse'
              //                                 ),
              //                                 'penaltyAlcoWarehouse',
              //                                 '%'
              //                             )}
              //                         />
              //                     )}
              //                 </ProForm.Item>
              //                 <ProForm.Item
              //                     noStyle
              //                     shouldUpdate={(prevValues, currentValues) =>
              //                         prevValues.penaltyLoadedPallet !==
              //                         currentValues.penaltyLoadedPallet
              //                     }
              //                 >
              //                     {({ getFieldValue }) => (
              //                         <ProFormDigit
              //                             label="Штраф в случае нарушения условий поставлять товары, загруженными на поддон"
              //                             name="penaltyLoadedPallet"
              //                             colProps={{ md: 18, xl: 12 }}
              //                             {...propsRulesCommercialTerms(
              //                                 'penaltyLoadedPallet'
              //                             )}
              //                             {...propsRulesTypicalConditions(
              //                                 getFieldValue(
              //                                     'penaltyLoadedPallet'
              //                                 ),
              //                                 'penaltyLoadedPallet',
              //                                 'руб'
              //                             )}
              //                         />
              //                     )}
              //                 </ProForm.Item>
              //                 <ProForm.Item
              //                     noStyle
              //                     shouldUpdate={(prevValues, currentValues) =>
              //                         prevValues.penaltyWrongDataSupplier !==
              //                         currentValues.penaltyWrongDataSupplier
              //                     }
              //                 >
              //                     {({ getFieldValue }) => (
              //                         <ProFormDigit
              //                             label="Штраф за недостоверные данные в карточке Поставщика"
              //                             name="penaltyWrongDataSupplier"
              //                             colProps={{ md: 18, xl: 12 }}
              //                             {...propsRulesCommercialTerms(
              //                                 'penaltyWrongDataSupplier'
              //                             )}
              //                             {...propsRulesTypicalConditions(
              //                                 getFieldValue(
              //                                     'penaltyWrongDataSupplier'
              //                                 ),
              //                                 'penaltyWrongDataSupplier',
              //                                 'руб'
              //                             )}
              //                         />
              //                     )}
              //                 </ProForm.Item>

              //                 <ProForm.Item
              //                     noStyle
              //                     shouldUpdate={(prevValues, currentValues) =>
              //                         prevValues.penaltyWrongDataGoods !==
              //                         currentValues.penaltyWrongDataGoods
              //                     }
              //                 >
              //                     {({ getFieldValue }) => (
              //                         <ProFormDigit
              //                             label="Штраф за недостоверные данные в карточке товара"
              //                             name="penaltyWrongDataGoods"
              //                             colProps={{ md: 18, xl: 12 }}
              //                             {...propsRulesCommercialTerms(
              //                                 'penaltyWrongDataGoods'
              //                             )}
              //                             {...propsRulesTypicalConditions(
              //                                 getFieldValue(
              //                                     'penaltyWrongDataGoods'
              //                                 ),
              //                                 'penaltyWrongDataGoods',
              //                                 'руб'
              //                             )}
              //                         />
              //                     )}
              //                 </ProForm.Item>
              //                 <ProForm.Item
              //                     noStyle
              //                     shouldUpdate={(prevValues, currentValues) =>
              //                         prevValues.penaltyForgeryGoods !==
              //                         currentValues.penaltyForgeryGoods
              //                     }
              //                 >
              //                     {({ getFieldValue }) => (
              //                         <ProFormDigit
              //                             label="Штраф за подлог товара"
              //                             name="penaltyForgeryGoods"
              //                             colProps={{ md: 18, xl: 12 }}
              //                             {...propsRulesCommercialTerms(
              //                                 'penaltyForgeryGoods'
              //                             )}
              //                             {...propsRulesTypicalConditions(
              //                                 getFieldValue(
              //                                     'penaltyForgeryGoods'
              //                                 ),
              //                                 'penaltyForgeryGoods',
              //                                 'руб'
              //                             )}
              //                         />
              //                     )}
              //                 </ProForm.Item>
              //                 <ProForm.Item
              //                     noStyle
              //                     shouldUpdate={(prevValues, currentValues) =>
              //                         prevValues.priceFixingPeriod !==
              //                         currentValues.priceFixingPeriod
              //                     }
              //                 >
              //                     {({ getFieldValue }) => (
              //                         <ProFormDigit
              //                             label="Сроки по договору поставки. Период фиксирования цен"
              //                             name="priceFixingPeriod"
              //                             colProps={{ md: 18, xl: 12 }}
              //                             {...propsRulesCommercialTerms(
              //                                 'priceFixingPeriod'
              //                             )}
              //                             {...propsRulesTypicalConditions(
              //                                 getFieldValue(
              //                                     'priceFixingPeriod'
              //                                 ),
              //                                 'priceFixingPeriod',
              //                                 'дней'
              //                             )}
              //                         />
              //                     )}
              //                 </ProForm.Item>
              //                 <ProForm.Item
              //                     noStyle
              //                     shouldUpdate={(prevValues, currentValues) =>
              //                         prevValues.periodChangesGoods !==
              //                         currentValues.periodChangesGoods
              //                     }
              //                 >
              //                     {({ getFieldValue }) => (
              //                         <ProFormDigit
              //                             label="Период уведомления об изменении ассортимента поставляемой продукции"
              //                             name="periodChangesGoods"
              //                             colProps={{ md: 18, xl: 12 }}
              //                             {...propsRulesCommercialTerms(
              //                                 'periodChangesGoods'
              //                             )}
              //                             {...propsRulesTypicalConditions(
              //                                 getFieldValue(
              //                                     'periodChangesGoods'
              //                                 ),
              //                                 'periodChangesGoods',
              //                                 'дней'
              //                             )}
              //                         />
              //                     )}
              //                 </ProForm.Item>
              //                 <ProForm.Item
              //                     noStyle
              //                     shouldUpdate={(prevValues, currentValues) =>
              //                         prevValues.periodTerminationContract !==
              //                         currentValues.periodTerminationContract
              //                     }
              //                 >
              //                     {({ getFieldValue }) => (
              //                         <ProFormDigit
              //                             label="Период уведомления о расторжении договора Поставщиком"
              //                             name="periodTerminationContract"
              //                             colProps={{ md: 18, xl: 12 }}
              //                             {...propsRulesCommercialTerms(
              //                                 'periodTerminationContract'
              //                             )}
              //                             {...propsRulesTypicalConditions(
              //                                 getFieldValue(
              //                                     'periodTerminationContract'
              //                                 ),
              //                                 'periodTerminationContract',
              //                                 'дней'
              //                             )}
              //                         />
              //                     )}
              //                 </ProForm.Item>
              //             </>
              //         ) : (
              //             <></>
              //         )}
              //     </StepsForm.StepForm>

              //     <StepsForm.StepForm
              //         name="step4"
              //         title={'Дополнительные документы'}
              //         disabled={props.disabledForm}
              //         scrollToFirstError={true}
              //     >
              //         <ProCard
              //             title="Добавить файлы"
              //             bordered
              //             headerBordered
              //             style={{
              //                 marginBlockEnd: 24,
              //             }}
              //         >
              //             {filesResponse?.data.map((f) => {
              //                 return (
              //                     <ProFormUploadButton
              //                         key={f.code}
              //                         title="Загрузить"
              //                         label={f.title}
              //                         name={['files', f.code]}
              //                         max={1}
              //                         fileList={props.returnFileList(f.code)}
              //                         fieldProps={{
              //                             customRequest: (
              //                                 options: UploadRequestOption<any>
              //                             ) =>
              //                                 props.uploadFile(options, f.code),
              //                             onRemove: props.deleteFile,
              //                         }}
              //                         rules={[{ required: f.required }]}
              //                     />
              //                 )
              //             })}
              //         </ProCard>
              //     </StepsForm.StepForm>