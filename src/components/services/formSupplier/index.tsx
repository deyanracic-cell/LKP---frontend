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
import React, { Key, useCallback } from "react";
import { formSupplierApi } from "api/formSupplier/api";
import { getWaresGroupUniqueData } from "api/common/util";
import { Button } from "antd/lib";
import { ValidateStatus } from "antd/lib/form/FormItem";
import { IValueLabelTypical } from "api/formSupplier/types";
import { debounce } from "lodash";
import { useSelector } from "react-redux";
import { IRootState } from "redux/reducers/state";
import { openNotification } from "modules/common";
import { registrationApi } from "api/registrartion/api";

const { Text, Link } = Typography;

export const FormSupplierComponent: React.FC<FromSupplierComponentProps> = (
  props
) => {
  const isQuestionnaireSent = useSelector((state: IRootState) => state.user.questionnaireSent) // если ранее отправлял анкету, блочим поля

  const [modal, contextHolder] = Modal.useModal();

// этот метод пока не доступен
//   const { data: waresGroupsResponse, isFetching: loadingWaresGroup } =
//     commonApi.endpoints.getWaresGroupsComm.useQuery();

    //используем этот метод для получения группы товаров
  const { data: waresGroupsResponse, isFetching: loadingWaresGroup } =
      registrationApi.endpoints.getWaresGroups.useQuery()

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

  const requiredUser = true;
    // const requiredUser = false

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
      const handlePriorityChange = (e: any, index: number) => {
        //получаем текущее значение формы
        const values =
            props.formMapRef.current[0]?.current?.getFieldsValue()
                ?.waresGroups || []

        //обновляем все элементы
        const updatedValues = values.map((item: any, idx: number) => ({
            ...item,
            priority: idx === index ? e.target.checked : false,
        }))

        //устанавливаем обновлённые значения в форму
        props.formMapRef.current[0]?.current?.setFieldsValue({
            waresGroups: updatedValues,
        })

        //логика установка значений для defermentOfPayment и periodChangesGoods

        const hasInitialValues =
            props.formMapRef.current[2]?.current?.getFieldsValue()

        //ищем приоритетную группу
        const waresGroupPriority = updatedValues?.find(
            (e: any) => e?.priority === true
        )
        //если initialValues нету, то устанавливаем initialValue для defermentOfPayment и periodChangesGoods
        // if (!hasInitialValues.defermentOfPayment) {
        // }
        // if (!hasInitialValues.periodChangesGoods) {
        // }

        if (waresGroupPriority) {
            //устанавливаем initialValue для defermentOfPayment
            const paymentDeferment = waresGroupsResponse?.data.find(
                (e) => e.groupId === waresGroupPriority.segmentType
            )
            props.formMapRef.current[2]?.current?.setFieldsValue({
                defermentOfPayment: paymentDeferment
                    ? paymentDeferment.paymentDeferment
                    : 0,
            })
        }

        //устанавливаем initialValue для periodChangesGoods
        if (waresGroupPriority.waresFood === 'Продуктовое направление (FOOD)') {
            const rule = commercialRulesResponse?.data.find(
                (r) => r.name === 'periodChangesGoodsFood'
            )
            props.formMapRef.current[2]?.current?.setFieldsValue({
                periodChangesGoods: rule ? rule.typicalConditionMin : 0,
            })
        } else if (
            waresGroupPriority.waresFood ===
            'Непродуктовое направление (NON FOOD)'
        ) {
            const rule = commercialRulesResponse?.data.find(
                (r) => r.name === 'periodChangesGoodsNonFood'
            )
            props.formMapRef.current[2]?.current?.setFieldsValue({
                periodChangesGoods: rule ? rule.typicalConditionMin : 0,
            })
        }
    }

    const isRulesTypicalConditions = (key: string, value: any) => {
    if (['defermentOfPayment', 'periodChangesGoods'].includes(key)) {
        const formMapRef = props.formMapRef.current
        if (formMapRef && formMapRef[0] && formMapRef[0].current) {
            const waresGroups =
                formMapRef[0].current.getFieldValue('waresGroups')
            if (
                !waresGroups ||
                waresGroups.length === 0 ||
                Object.keys(waresGroups[0]).length === 0
            ) {
                return true
            }

            //вычисляем и устанавливаем типичные условия или нет для defermentOfPayment
            const waresGroupPriority = waresGroups?.find(
                (e: any) => e?.priority === true
            )
            const paymentDeferment = waresGroupsResponse?.data.find(
                (e) => e.groupId === waresGroupPriority?.segmentType
            )

            if (key === 'defermentOfPayment') {
                if (
                    paymentDeferment?.paymentDeferment &&
                    paymentDeferment.paymentDeferment > value
                ) {
                    return false
                } else {
                    return true
                }
            } else if (key === 'periodChangesGoods') {
                if(waresGroupPriority.waresFood === 'Продуктовое направление (FOOD)'){
                    return isRulesCommonTypicalConditions(
                        'periodChangesGoodsFood',
                        value
                    )
                } else if (
                    waresGroupPriority.waresFood ===
                    'Непродуктовое направление (NON FOOD)'
                ) {
                    return isRulesCommonTypicalConditions(
                        'periodChangesGoodsNonFood',
                        value
                    )
                }
            }
        } else {
            // console.warn('formMapRef.current is undefined')
            return true // Возвращаем значение по умолчанию, если ссылка на форму не найдена
        }
    } else {
        return isRulesCommonTypicalConditions(key, value)
    }
    }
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
    let rule

        if (key === 'periodChangesGoods'){
            const periodChangesGoods = commercialRulesResponse?.data.find(
                (r) => r.name === 'periodChangesGoodsFood'
            )
            return { min: periodChangesGoods?.min, max: periodChangesGoods?.max }
        } else {
            rule = commercialRulesResponse?.data.find((r) => r.name === key)
        }
    
      const computedInitialValue =
          rule?.initialValue ??
          (rule?.typicalConditionMin !== null
              ? rule?.typicalConditionMin
              : undefined)

      return {
          ...(rule && {
              min: rule.min !== null ? rule.min : undefined,
              max: rule.max !== null ? rule.max : undefined,
              initialValue: computedInitialValue,
          }),
      }
  }

    const handleWaresFoodChange = (index: number) => {
        const waresGroups = props.formMapRef.current[0]?.current?.getFieldValue('waresGroups')
        //сбрасываем значения при изменении
        props.formMapRef.current[0]?.current?.setFieldsValue({
            waresGroups: [
                ...waresGroups.map((row: any, i: number) =>
                    i === index
                        ? {
                              ...row,
                              groupType: undefined,
                              segmentType: undefined,
                              priority: false,
                          }
                        : row
                ),
            ],
        })
    }

    const handleWaresGroupChange = (index: number) => {
        const waresGroups =
            props.formMapRef.current[0]?.current?.getFieldValue('waresGroups')
        //сбрасываем значения при изменении
        props.formMapRef.current[0]?.current?.setFieldsValue({
            waresGroups: [
                ...waresGroups.map((row: any, i: number) =>
                    i === index
                        ? {
                              ...row,
                              segmentType: undefined,
                              priority: false,
                          }
                        : row
                ),
            ],
        })
    }

    const handleSegmentsChange = (index: number) => {
        const waresGroups =
            props.formMapRef.current[0]?.current?.getFieldValue(
                'waresGroups'
            )
        //сбрасываем значения при изменении
        props.formMapRef.current[0]?.current?.setFieldsValue({
            waresGroups: [
                ...waresGroups.map((row: any, i: number) =>
                    i === index
                        ? {
                                ...row,
                                priority: false,
                            }
                        : row
                ),
            ],
        })
    }

    const debouncedFetch = useCallback(
        debounce((text) => {
            infoByNamePerformFetch(text)
        }, 1000),
        [] 
    )


  return (
      <div className="form-supplier-content">
          <PageHeader
              className="form-supplier-page-header"
              backIcon={false}
              title={`РЕГИСТРАЦИОННАЯ АНКЕТА ПОСТАВЩИКА ${
                  isQuestionnaireSent ? '(РЕЖИМ ПРОСМОТРА)' : ''
              }`}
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
                      if (isQuestionnaireSent) {
                          openNotification(
                              'info',
                              'Анкета уже отправлена',
                              'Изменения в анкете запрещены'
                          )
                          return false
                      }
                      return await props.submitForm(values)
                  }}
                  submitter={{
                      render: (_, dom) => {
                          const buttons = (
                              <Button
                                  disabled={
                                      props.disabledForm || isQuestionnaireSent
                                  }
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
                          if (isQuestionnaireSent) {
                              return true
                          }
                          const success = await props.submitStepRegistration(
                              0,
                              false
                          )
                          return success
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
                              disabled={isQuestionnaireSent}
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
                              //   onSearch={(text) => infoByNamePerformFetch(text)}
                              onSearch={(text) => {
                                  if (text.length > 1) {
                                      debouncedFetch(text)
                                  }
                              }}
                          />
                      </ProFormItem>
                      <ProFormText
                          disabled={isQuestionnaireSent}
                          label="Сокращенное наименование"
                          placeholder={
                              'Название, организационно-правовая форма'
                          }
                          name={'shortName'}
                          rules={[{ required: requiredUser }]}
                      />
                      <ProFormSelect
                          disabled={isQuestionnaireSent}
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
                          disabled={isQuestionnaireSent}
                          label="Наименование холдинга (если поставщик входит в холдинг)"
                          name={'holdingName'}
                          rules={[{ required: false }]}
                      />
                      <ProFormText
                          disabled={isQuestionnaireSent}
                          label="Предыдущее название поставщика (в случае смены юридического лица поставщика)"
                          name={'previousName'}
                          rules={[{ required: false }]}
                      />
                      <ProFormText
                          disabled={isQuestionnaireSent}
                          label="ИНН"
                          colProps={{ md: 18, xl: 12 }}
                          name={'inn'}
                          rules={[
                              {
                                  required: requiredUser,
                                  message: 'ИНН обязателен для заполнения',
                              },
                              () => ({
                                  validator(_, value) {
                                      if (!/^\d+$/.test(value)) {
                                          return Promise.reject(
                                              new Error(
                                                  'ИНН может состоять только из цифр'
                                              )
                                          )
                                      }
                                      if (
                                          !value ||
                                          value.length === 10 ||
                                          value.length === 12
                                      ) {
                                          return Promise.resolve()
                                      }
                                      return Promise.reject(
                                          new Error(
                                              'ИНН должен содержать либо 10 цифр (юр. лицо), либо 12 цифр (физ. лицо)'
                                          )
                                      )
                                  },
                              }),
                          ]}
                      />
                      <ProFormText
                          disabled={isQuestionnaireSent}
                          label="КПП"
                          colProps={{ md: 18, xl: 12 }}
                          name={'kpp'}
                          rules={[
                              {
                                  required: requiredUser,
                                  message: 'КПП обязателен для заполнения',
                              },
                              () => ({
                                  validator(_, value) {
                                      if (!/^\d+$/.test(value)) {
                                          return Promise.reject(
                                              new Error(
                                                  'КПП может состоять только из цифр'
                                              )
                                          )
                                      }
                                      if (value.length <= 9) {
                                          return Promise.resolve()
                                      }
                                      return Promise.reject(
                                          new Error(
                                              'КПП должен состоять из 9 цифр'
                                          )
                                      )
                                  },
                              }),
                          ]}
                      />
                      <ProFormText
                          disabled={isQuestionnaireSent}
                          label="ОГРН"
                          colProps={{ md: 18, xl: 12 }}
                          name={'ogrn'}
                          rules={[
                              {
                                  required: requiredUser,
                                  message: 'ОГРН обязателен для заполнения',
                              },
                              () => ({
                                  validator(_, value) {
                                      if (!/^\d+$/.test(value)) {
                                          return Promise.reject(
                                              new Error(
                                                  'ОГРН может состоять только из цифр'
                                              )
                                          )
                                      }
                                      if (
                                          !value ||
                                          value.length === 13 ||
                                          value.length === 15
                                      ) {
                                          return Promise.resolve()
                                      }
                                      return Promise.reject(
                                          new Error(
                                              'ОГРН должен состоять из 13 или 15 цифр'
                                          )
                                      )
                                  },
                              }),
                          ]}
                      />
                      <ProFormText
                          disabled={isQuestionnaireSent}
                          label="ОКПО"
                          colProps={{ md: 18, xl: 12 }}
                          name={'okpo'}
                          //   rules={[{ required: requiredUser, max: 10 }]}
                          rules={[
                              {
                                  required: requiredUser,
                                  message: 'ОКПО обязателен для заполнения',
                              },
                              () => ({
                                  validator(_, value) {
                                      if (!/^\d+$/.test(value)) {
                                          return Promise.reject(
                                              new Error(
                                                  'ОКПО может состоять только из цифр'
                                              )
                                          )
                                      }
                                      if (
                                          !value ||
                                          value.length === 8 ||
                                          value.length === 10
                                      ) {
                                          return Promise.resolve()
                                      }
                                      return Promise.reject(
                                          new Error(
                                              'ОКПО должен состоять из 8 или 10 цифр'
                                          )
                                      )
                                  },
                              }),
                          ]}
                      />
                      <ProFormSelect
                          disabled={isQuestionnaireSent}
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
                                      disabled={isQuestionnaireSent}
                                      label="Система налогообложения"
                                      name={'taxWay'}
                                      colProps={{ md: 12, xl: 8 }}
                                      rules={[{ required: requiredUser }]}
                                      options={taxSystemsResponse?.data.filter(
                                          (t) =>
                                              t.payerVAT === Boolean(nds) ||
                                              t.payerVAT === null
                                      )}
                                  />
                              )
                          }}
                      </ProFormDependency>
                      <ProFormDatePicker
                          disabled={isQuestionnaireSent}
                          name="companyCreatedDate"
                          fieldProps={{
                              format: DateFormat.toStringDDDot,
                          }}
                          label="Дата создания компании (холдинга)"
                          rules={[{ required: requiredUser }]}
                      />
                      <ProFormText
                          disabled={isQuestionnaireSent}
                          label="Юр. адрес (адрес регистрации)"
                          name={'jurAddr'}
                          placeholder={
                              'Индекс, город, улица, дом, корпус или строение, номер офиса или квартиры'
                          }
                          rules={[{ required: requiredUser }]}
                      />
                      <ProFormText
                          disabled={isQuestionnaireSent}
                          label="Фактическое местонахождение офиса"
                          name={'officeAddr'}
                          placeholder={
                              'Индекс, город, улица, дом, корпус или строение, номер офиса или квартиры'
                          }
                          rules={[{ required: requiredUser }]}
                      />
                      <ProFormText
                          disabled={isQuestionnaireSent}
                          label="Почтовый адрес"
                          name={'postAddr'}
                          placeholder={
                              'Индекс, город, улица, дом, корпус или строение, номер офиса или квартиры'
                          }
                          rules={[{ required: requiredUser }]}
                      />
                      <ProFormText
                          disabled={isQuestionnaireSent}
                          label="Сайт компании"
                          name={'site'}
                          //   rules={[{ required: requiredUser }]}
                          rules={[
                              { required: requiredUser },
                              () => ({
                                  validator(_, value) {
                                      const urlRegex =
                                          /^(https?:\/\/)?([a-z0-9.-]+)\.([a-z]{2,})(:[0-9]{2,5})?(\/.*)?$/i
                                      if (!urlRegex.test(value)) {
                                          return Promise.reject(
                                              new Error(
                                                  'Введите корректный адрес сайта. Пример: https://example.com'
                                              )
                                          )
                                      }
                                      return Promise.resolve()
                                  },
                              }),
                          ]}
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
                                  disabled={isQuestionnaireSent}
                                  label="Основной расчетный счет"
                                  name={'mainCurrentAccount'}
                                  colProps={{ md: 12, xl: 6 }}
                                  rules={[
                                      { required: requiredUser },
                                      () => ({
                                          validator(_, value) {
                                              if (!/^\d+$/.test(value)) {
                                                  return Promise.reject(
                                                      new Error(
                                                          'Расчетный счет может состоять только из цифр'
                                                      )
                                                  )
                                              }
                                              if (
                                                  value.length < 20 ||
                                                  value.length > 20
                                              ) {
                                                  return Promise.reject(
                                                      new Error(
                                                          'Расчетный счет должен состоять из 20 цифр'
                                                      )
                                                  )
                                              }
                                              return Promise.resolve()
                                          },
                                      }),
                                  ]}
                              />
                              <ProFormText
                                  disabled={isQuestionnaireSent}
                                  label="В банке"
                                  name={'bank'}
                                  colProps={{ md: 12, xl: 6 }}
                                  rules={[{ required: requiredUser }]}
                              />
                              <ProFormText
                                  disabled={isQuestionnaireSent}
                                  label="Корреспондентский счет"
                                  name={'correspondentAccount'}
                                  colProps={{ md: 12, xl: 6 }}
                                  rules={[
                                      { required: requiredUser },
                                      () => ({
                                          validator(_, value) {
                                              if (!/^\d+$/.test(value)) {
                                                  return Promise.reject(
                                                      new Error(
                                                          'Корреспондентский счет может состоять только из цифр'
                                                      )
                                                  )
                                              }
                                              if (
                                                  value.length < 20 ||
                                                  value.length > 20
                                              ) {
                                                  return Promise.reject(
                                                      new Error(
                                                          'Корреспондентский счет должен состоять из 20 цифр'
                                                      )
                                                  )
                                              }
                                              return Promise.resolve()
                                          },
                                      }),
                                  ]}
                              />
                              <ProFormText
                                  disabled={isQuestionnaireSent}
                                  label="БИК"
                                  name={'bik'}
                                  colProps={{ md: 12, xl: 6 }}
                                  rules={[
                                      { required: requiredUser },
                                      () => ({
                                          validator(_, value) {
                                              if (!/^\d+$/.test(value)) {
                                                  return Promise.reject(
                                                      new Error(
                                                          'БИК может состоять только из цифр'
                                                      )
                                                  )
                                              }
                                              if (
                                                  value.length < 9 ||
                                                  value.length > 9
                                              ) {
                                                  return Promise.reject(
                                                      new Error(
                                                          'БИК должен состоять из 9 цифр'
                                                      )
                                                  )
                                              }
                                              return Promise.resolve()
                                          },
                                      }),
                                  ]}
                              />
                          </ProFormGroup>
                          <ProFormGroup>
                              <ProFormText
                                  disabled={isQuestionnaireSent}
                                  label="Дополнительный расчетный счет"
                                  colProps={{ md: 12, xl: 8 }}
                                  name="additionalCurrentAccount"
                                  dependencies={[
                                      'additionalBank',
                                      'additionalBik',
                                  ]}
                                  rules={[
                                      ({ getFieldValue }) => ({
                                          validator(_, value) {
                                              const additionalBank =
                                                  getFieldValue(
                                                      'additionalBank'
                                                  )

                                              const additionalBik =
                                                  getFieldValue('additionalBik')
                                              if (
                                                  !value &&
                                                  !additionalBank &&
                                                  !additionalBik
                                              ) {
                                                  return Promise.resolve()
                                              }

                                              if (
                                                  (!value && additionalBank) ||
                                                  (!value && additionalBik)
                                              ) {
                                                  return Promise.reject(
                                                      new Error(
                                                          'Обязателен при заполнении других полей'
                                                      )
                                                  )
                                              }

                                              if (!/^\d+$/.test(value)) {
                                                  return Promise.reject(
                                                      new Error(
                                                          'Дополнительный расчетный счет может состоять только из цифр'
                                                      )
                                                  )
                                              }

                                              if (value.length !== 20) {
                                                  return Promise.reject(
                                                      new Error(
                                                          'Дополнительный расчетный счет должен состоять из 20 цифр'
                                                      )
                                                  )
                                              }

                                              return Promise.resolve()
                                          },
                                      }),
                                  ]}
                              />
                              <ProFormText
                                  disabled={isQuestionnaireSent}
                                  label="В банке"
                                  colProps={{ md: 12, xl: 8 }}
                                  name="additionalBank"
                                  dependencies={[
                                      'additionalCurrentAccount',
                                      'additionalBik',
                                  ]}
                                  rules={[
                                      ({ getFieldValue }) => ({
                                          validator(_, value) {
                                              const additionalCurrentAccount =
                                                  getFieldValue(
                                                      'additionalCurrentAccount'
                                                  )
                                              const additionalBik =
                                                  getFieldValue('additionalBik')

                                              if (
                                                  !value &&
                                                  !additionalCurrentAccount &&
                                                  !additionalBik
                                              ) {
                                                  return Promise.resolve()
                                              }

                                              if (
                                                  (!value &&
                                                      additionalCurrentAccount) ||
                                                  (!value && additionalBik)
                                              ) {
                                                  return Promise.reject(
                                                      new Error(
                                                          'Обязателен при заполнении других полей'
                                                      )
                                                  )
                                              }

                                              return Promise.resolve()
                                          },
                                      }),
                                  ]}
                              />
                              <ProFormText
                                  disabled={isQuestionnaireSent}
                                  label="Дополнительный БИК"
                                  colProps={{ md: 12, xl: 8 }}
                                  name="additionalBik"
                                  dependencies={[
                                      'additionalCurrentAccount',
                                      'additionalBank',
                                  ]}
                                  rules={[
                                      ({ getFieldValue }) => ({
                                          validator(_, value) {
                                              const additionalCurrentAccount =
                                                  getFieldValue(
                                                      'additionalCurrentAccount'
                                                  )
                                              const additionalBank =
                                                  getFieldValue(
                                                      'additionalBank'
                                                  )

                                              if (
                                                  !value &&
                                                  !additionalCurrentAccount &&
                                                  !additionalBank
                                              ) {
                                                  return Promise.resolve()
                                              }

                                              if (
                                                  (!value &&
                                                      additionalCurrentAccount) ||
                                                  (!value && additionalBank)
                                              ) {
                                                  return Promise.reject(
                                                      new Error(
                                                          'Обязателен при заполнении других полей'
                                                      )
                                                  )
                                              }

                                              if (!/^\d+$/.test(value)) {
                                                  return Promise.reject(
                                                      new Error(
                                                          'БИК может состоять только из цифр'
                                                      )
                                                  )
                                              }

                                              if (value.length !== 9) {
                                                  return Promise.reject(
                                                      new Error(
                                                          'БИК должен состоять из 9 цифр'
                                                      )
                                                  )
                                              }

                                              return Promise.resolve()
                                          },
                                      }),
                                  ]}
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
                                  disabled={isQuestionnaireSent}
                                  label="Должность"
                                  colProps={{ md: 10, xl: 6 }}
                                  name={'positionManager'}
                                  rules={[{ required: requiredUser }]}
                              />
                              <ProFormText
                                  disabled={isQuestionnaireSent}
                                  label="ФИО (полностью)"
                                  colProps={{ md: 13, xl: 9 }}
                                  name={'fioManager'}
                                  rules={[{ required: requiredUser }]}
                              />
                              <ProFormText
                                  disabled={isQuestionnaireSent}
                                  label="Действует на основании"
                                  colProps={{ md: 13, xl: 9 }}
                                  name={'documentManager'}
                                  rules={[{ required: requiredUser }]}
                              />
                          </ProFormGroup>
                          <ProFormText
                              disabled={isQuestionnaireSent}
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
                                  disabled={isQuestionnaireSent}
                                  label="Должность"
                                  colProps={{ md: 9, xl: 6 }}
                                  dependencies={[
                                      'fioViceManager',
                                      'documentViceManager',
                                      'dateBeginDover',
                                  ]}
                                  rules={[
                                      ({ getFieldValue }) => ({
                                          validator(_, value) {
                                              const fioViceManager =
                                                  getFieldValue(
                                                      'fioViceManager'
                                                  )
                                              const documentViceManager =
                                                  getFieldValue(
                                                      'documentViceManager'
                                                  )
                                              const dateBeginDover =
                                                  getFieldValue(
                                                      'dateBeginDover'
                                                  )

                                              if (
                                                  !value &&
                                                  !fioViceManager &&
                                                  !documentViceManager &&
                                                  !dateBeginDover
                                              ) {
                                                  return Promise.resolve()
                                              }
                                              if (
                                                  (!value && fioViceManager) ||
                                                  (!value &&
                                                      documentViceManager) ||
                                                  (!value && dateBeginDover)
                                              ) {
                                                  return Promise.reject(
                                                      new Error(
                                                          'Обязателен при заполнении других полей'
                                                      )
                                                  )
                                              }
                                              return Promise.resolve()
                                          },
                                      }),
                                  ]}
                                  name={'positionViceManager'}
                              />
                              <ProFormText
                                  disabled={isQuestionnaireSent}
                                  label="ФИО (полностью)"
                                  colProps={{ md: 11, xl: 8 }}
                                  dependencies={[
                                      'positionViceManager',
                                      'documentViceManager',
                                      'dateBeginDover',
                                  ]}
                                  rules={[
                                      ({ getFieldValue }) => ({
                                          validator(_, value) {
                                              const positionViceManager =
                                                  getFieldValue(
                                                      'positionViceManager'
                                                  )
                                              const documentViceManager =
                                                  getFieldValue(
                                                      'documentViceManager'
                                                  )
                                              const dateBeginDover =
                                                  getFieldValue(
                                                      'dateBeginDover'
                                                  )
                                              if (
                                                  !value &&
                                                  !positionViceManager &&
                                                  !documentViceManager &&
                                                  !dateBeginDover
                                              ) {
                                                  return Promise.resolve()
                                              }
                                              if (
                                                  (!value &&
                                                      positionViceManager) ||
                                                  (!value &&
                                                      documentViceManager) ||
                                                  (!value && dateBeginDover)
                                              ) {
                                                  return Promise.reject(
                                                      new Error(
                                                          'Обязателен при заполнении других полей'
                                                      )
                                                  )
                                              }
                                              return Promise.resolve()
                                          },
                                      }),
                                  ]}
                                  name={'fioViceManager'}
                              />
                              <ProFormText
                                  disabled={isQuestionnaireSent}
                                  label="Действует на основании"
                                  colProps={{ md: 9, xl: 6 }}
                                  dependencies={[
                                      'positionViceManager',
                                      'fioViceManager',
                                      'dateBeginDover',
                                  ]}
                                  rules={[
                                      ({ getFieldValue }) => ({
                                          validator(_, value) {
                                              const positionViceManager =
                                                  getFieldValue(
                                                      'positionViceManager'
                                                  )
                                              const fioViceManager =
                                                  getFieldValue(
                                                      'fioViceManager'
                                                  )
                                              const dateBeginDover =
                                                  getFieldValue(
                                                      'dateBeginDover'
                                                  )
                                              if (
                                                  !value &&
                                                  !positionViceManager &&
                                                  !fioViceManager &&
                                                  !dateBeginDover
                                              ) {
                                                  return Promise.resolve()
                                              }
                                              if (
                                                  (!value &&
                                                      positionViceManager) ||
                                                  (!value && fioViceManager) ||
                                                  (!value && dateBeginDover)
                                              ) {
                                                  return Promise.reject(
                                                      new Error(
                                                          'Обязателен при заполнении других полей'
                                                      )
                                                  )
                                              }
                                              return Promise.resolve()
                                          },
                                      }),
                                  ]}
                                  name={'documentViceManager'}
                              />
                              <ProFormDatePicker
                                  disabled={isQuestionnaireSent}
                                  name="dateBeginDover"
                                  colProps={{ md: 7, xl: 4 }}
                                  fieldProps={{
                                      format: DateFormat.toStringDDDot,
                                  }}
                                  dependencies={[
                                      'positionViceManager',
                                      'fioViceManager',
                                      'documentViceManager',
                                  ]}
                                  rules={[
                                      ({ getFieldValue }) => ({
                                          validator(_, value) {
                                              const positionViceManager =
                                                  getFieldValue(
                                                      'positionViceManager'
                                                  )
                                              const fioViceManager =
                                                  getFieldValue(
                                                      'fioViceManager'
                                                  )
                                              const documentViceManager =
                                                  getFieldValue(
                                                      'documentViceManager'
                                                  )
                                              if (
                                                  !value &&
                                                  !positionViceManager &&
                                                  !fioViceManager &&
                                                  !documentViceManager
                                              ) {
                                                  return Promise.resolve()
                                              }
                                              if (
                                                  (!value &&
                                                      positionViceManager) ||
                                                  (!value && fioViceManager) ||
                                                  (!value &&
                                                      documentViceManager)
                                              ) {
                                                  return Promise.reject(
                                                      new Error(
                                                          'Обязателен при заполнении других полей'
                                                      )
                                                  )
                                              }
                                              return Promise.resolve()
                                          },
                                      }),
                                  ]}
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
                                  const employee =
                                      contactListResponse?.data[index]
                                  const isGroupRequired = employee?.required

                                  return (
                                      <div>
                                          <ProFormGroup size={'small'}>
                                              <ProFormText
                                                  name={'code'}
                                                  hidden
                                              />

                                              <ProFormText
                                                  disabled={isQuestionnaireSent}
                                                  label="Роль"
                                                  colProps={{ md: 3 }}
                                                  name={'post'}
                                                  style={{ margin: '0px' }}
                                                  readonly
                                              >
                                                  <Typography.Text
                                                      style={{
                                                          verticalAlign:
                                                              'center',
                                                      }}
                                                  >
                                                      {employee?.value}
                                                      <span
                                                          style={{
                                                              color: 'red',
                                                          }}
                                                      >{`${
                                                          isGroupRequired
                                                              ? '*'
                                                              : ''
                                                      }`}</span>
                                                  </Typography.Text>
                                              </ProFormText>
                                              <ProFormText
                                                  disabled={isQuestionnaireSent}
                                                  label="Должность"
                                                  colProps={{ flex: 'auto' }}
                                                  name={'job'}
                                                  dependencies={[
                                                      [
                                                          'employees',
                                                          index,
                                                          'fio',
                                                      ],
                                                      [
                                                          'employees',
                                                          index,
                                                          'phone',
                                                      ],
                                                      [
                                                          'employees',
                                                          index,
                                                          'email',
                                                      ],
                                                  ]}
                                                  rules={[
                                                      {
                                                          required:
                                                              isGroupRequired,
                                                          message:
                                                              'Поле обязательно для заполнения',
                                                      },
                                                      ({ getFieldValue }) => ({
                                                          validator(_, value) {
                                                              const fio =
                                                                  getFieldValue(
                                                                      [
                                                                          'employees',
                                                                          index,
                                                                          'fio',
                                                                      ]
                                                                  )
                                                              const phone =
                                                                  getFieldValue(
                                                                      [
                                                                          'employees',
                                                                          index,
                                                                          'phone',
                                                                      ]
                                                                  )
                                                              const email =
                                                                  getFieldValue(
                                                                      [
                                                                          'employees',
                                                                          index,
                                                                          'email',
                                                                      ]
                                                                  )
                                                              if (
                                                                  !value &&
                                                                  !fio &&
                                                                  !phone &&
                                                                  !email
                                                              ) {
                                                                  return Promise.resolve()
                                                              }
                                                              if (
                                                                  (!value &&
                                                                      fio) ||
                                                                  (!value &&
                                                                      phone) ||
                                                                  (!value &&
                                                                      email)
                                                              ) {
                                                                  return Promise.reject(
                                                                      new Error(
                                                                          'Обязателен при заполнении других полей'
                                                                      )
                                                                  )
                                                              }
                                                              return Promise.resolve()
                                                          },
                                                      }),
                                                  ]}
                                              />
                                              <ProFormText
                                                  disabled={isQuestionnaireSent}
                                                  label="ФИО"
                                                  colProps={{ flex: 'auto' }}
                                                  name={'fio'}
                                                  dependencies={[
                                                      [
                                                          'employees',
                                                          index,
                                                          'job',
                                                      ],
                                                      [
                                                          'employees',
                                                          index,
                                                          'phone',
                                                      ],
                                                      [
                                                          'employees',
                                                          index,
                                                          'email',
                                                      ],
                                                  ]}
                                                  rules={[
                                                      {
                                                          required:
                                                              isGroupRequired,
                                                          message:
                                                              'Поле обязательно для заполнения',
                                                      },
                                                      ({ getFieldValue }) => ({
                                                          validator(_, value) {
                                                              const job =
                                                                  getFieldValue(
                                                                      [
                                                                          'employees',
                                                                          index,
                                                                          'job',
                                                                      ]
                                                                  )
                                                              const phone =
                                                                  getFieldValue(
                                                                      [
                                                                          'employees',
                                                                          index,
                                                                          'phone',
                                                                      ]
                                                                  )
                                                              const email =
                                                                  getFieldValue(
                                                                      [
                                                                          'employees',
                                                                          index,
                                                                          'email',
                                                                      ]
                                                                  )
                                                              if (
                                                                  !value &&
                                                                  !job &&
                                                                  !phone &&
                                                                  !email
                                                              ) {
                                                                  return Promise.resolve()
                                                              }
                                                              if (
                                                                  (!value &&
                                                                      job) ||
                                                                  (!value &&
                                                                      phone) ||
                                                                  (!value &&
                                                                      email)
                                                              ) {
                                                                  return Promise.reject(
                                                                      new Error(
                                                                          'Обязателен при заполнении других полей'
                                                                      )
                                                                  )
                                                              }
                                                              return Promise.resolve()
                                                          },
                                                      }),
                                                  ]}
                                              />
                                              <ProFormText
                                                  disabled={isQuestionnaireSent}
                                                  label="Телефон"
                                                  colProps={{ flex: 'auto' }}
                                                  name={'phone'}
                                                  dependencies={[
                                                      [
                                                          'employees',
                                                          index,
                                                          'job',
                                                      ],
                                                      [
                                                          'employees',
                                                          index,
                                                          'fio',
                                                      ],
                                                      [
                                                          'employees',
                                                          index,
                                                          'email',
                                                      ],
                                                  ]}
                                                  rules={[
                                                      {
                                                          required:
                                                              isGroupRequired,
                                                          message:
                                                              'Введите номер телефона',
                                                      },
                                                      {
                                                          pattern: /^\d{10}/,
                                                          message:
                                                              'Номер телефон должен состоять из 10 цифр (без +7)',
                                                      },
                                                      ({ getFieldValue }) => ({
                                                          validator(_, value) {
                                                              const job =
                                                                  getFieldValue(
                                                                      [
                                                                          'employees',
                                                                          index,
                                                                          'job',
                                                                      ]
                                                                  )
                                                              const fio =
                                                                  getFieldValue(
                                                                      [
                                                                          'employees',
                                                                          index,
                                                                          'fio',
                                                                      ]
                                                                  )
                                                              const email =
                                                                  getFieldValue(
                                                                      [
                                                                          'employees',
                                                                          index,
                                                                          'email',
                                                                      ]
                                                                  )
                                                              if (
                                                                  !value &&
                                                                  !job &&
                                                                  !fio &&
                                                                  !email
                                                              ) {
                                                                  return Promise.resolve()
                                                              }
                                                              if (
                                                                  (!value &&
                                                                      job) ||
                                                                  (!value &&
                                                                      fio) ||
                                                                  (!value &&
                                                                      email)
                                                              ) {
                                                                  return Promise.reject(
                                                                      new Error(
                                                                          'Обязателен при заполнении других полей'
                                                                      )
                                                                  )
                                                              }
                                                              const numericValue =
                                                                  value.replace(
                                                                      /\D/g,
                                                                      ''
                                                                  )
                                                              if (
                                                                  numericValue.length >
                                                                  10
                                                              ) {
                                                                  return Promise.reject(
                                                                      new Error(
                                                                          'Номер телефон должен состоять из 10 цифр (без +7)'
                                                                      )
                                                                  )
                                                              }
                                                              return Promise.resolve()
                                                          },
                                                      }),
                                                      //   {
                                                      //       validator: (
                                                      //           _,
                                                      //           value: string
                                                      //       ) => {
                                                      //           const numericValue =
                                                      //               value.replace(
                                                      //                   /\D/g,
                                                      //                   ''
                                                      //               )
                                                      //           if (
                                                      //               numericValue.length >
                                                      //               10
                                                      //           ) {
                                                      //               return Promise.reject(
                                                      //                   new Error(
                                                      //                       'Номер телефон должен состоять из 10 цифр (без +7)'
                                                      //                   )
                                                      //               )
                                                      //           }
                                                      //           return Promise.resolve()
                                                      //       },
                                                      //   },
                                                  ]}
                                              />
                                              <ProFormText
                                                  disabled={isQuestionnaireSent}
                                                  label="Эл.адрес"
                                                  colProps={{ flex: 'auto' }}
                                                  name={'email'}
                                                  dependencies={[
                                                      [
                                                          'employees',
                                                          index,
                                                          'job',
                                                      ],
                                                      [
                                                          'employees',
                                                          index,
                                                          'fio',
                                                      ],
                                                      [
                                                          'employees',
                                                          index,
                                                          'phone',
                                                      ],
                                                  ]}
                                                  rules={[
                                                      {
                                                          required:
                                                              isGroupRequired,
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
                                                              const job =
                                                                  getFieldValue(
                                                                      [
                                                                          'employees',
                                                                          index,
                                                                          'job',
                                                                      ]
                                                                  )
                                                              const phone =
                                                                  getFieldValue(
                                                                      [
                                                                          'employees',
                                                                          index,
                                                                          'phone',
                                                                      ]
                                                                  )
                                                              const fio =
                                                                  getFieldValue(
                                                                      [
                                                                          'employees',
                                                                          index,
                                                                          'fio',
                                                                      ]
                                                                  )
                                                              if (
                                                                  !value &&
                                                                  !job &&
                                                                  !phone &&
                                                                  !fio
                                                              ) {
                                                                  return Promise.resolve()
                                                              }
                                                              if (
                                                                  (!value &&
                                                                      job) ||
                                                                  (!value &&
                                                                      phone) ||
                                                                  (!value &&
                                                                      fio)
                                                              ) {
                                                                  return Promise.reject(
                                                                      new Error(
                                                                          'Обязателен при заполнении других полей'
                                                                      )
                                                                  )
                                                              }
                                                              return Promise.resolve()
                                                          },
                                                      }),
                                                  ]}
                                              />
                                          </ProFormGroup>
                                      </div>
                                  )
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
                              disabled={isQuestionnaireSent}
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
                                                  disabled={isQuestionnaireSent}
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
                                                  disabled={isQuestionnaireSent}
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
                                                  disabled={isQuestionnaireSent}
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
                                                  disabled={isQuestionnaireSent}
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
                                              creatorButtonProps={
                                                  isQuestionnaireSent
                                                      ? false
                                                      : {
                                                            creatorButtonText:
                                                                'Добавить строку',
                                                        }
                                              }
                                              deleteIconProps={
                                                  isQuestionnaireSent
                                                      ? false
                                                      : {
                                                            tooltipText:
                                                                'Удалить строку',
                                                        }
                                              }
                                              copyIconProps={
                                                  isQuestionnaireSent
                                                      ? false
                                                      : {
                                                            tooltipText:
                                                                'Копировать строку',
                                                        }
                                              }

                                              // copyIconProps={false}
                                          >
                                              <ProFormGroup>
                                                  <ProFormText
                                                      disabled={
                                                          isQuestionnaireSent
                                                      }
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
                                                      disabled={
                                                          isQuestionnaireSent
                                                      }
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
                                                      disabled={
                                                          isQuestionnaireSent
                                                      }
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
                              creatorButtonProps={
                                  isQuestionnaireSent
                                      ? false
                                      : { creatorButtonText: 'Добавить строку' }
                              }
                              deleteIconProps={
                                  isQuestionnaireSent
                                      ? false
                                      : {
                                            tooltipText: 'Удалить строку',
                                        }
                              }
                              copyIconProps={
                                  isQuestionnaireSent
                                      ? false
                                      : {
                                            tooltipText: 'Копировать строку',
                                        }
                              }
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
                                          disabled={isQuestionnaireSent}
                                          label="Направление"
                                          colProps={{ flex: 'auto' }}
                                          name={'waresFood'}
                                          rules={[{ required: requiredUser }]}
                                          options={
                                              waresGroupsResponse?.waresType
                                          }
                                          onChange={() =>
                                              handleWaresFoodChange(index)
                                          }
                                      />
                                      <ProFormDependency name={['waresFood']}>
                                          {(depValues) => (
                                              <ProFormSelect
                                                  disabled={isQuestionnaireSent}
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
                                                  onChange={() =>
                                                      handleWaresGroupChange(
                                                          index
                                                      )
                                                  }
                                              />
                                          )}
                                      </ProFormDependency>
                                      <ProFormDependency
                                          name={['waresFood', 'groupType']}
                                      >
                                          {(depValues) => {
                                              return (
                                                  <ProFormSelect
                                                      disabled={
                                                          isQuestionnaireSent
                                                      }
                                                      label="Сегменты"
                                                      colProps={{
                                                          flex: 'auto',
                                                      }}
                                                      name={'segmentType'}
                                                      onChange={(e) =>
                                                          handleSegmentsChange(
                                                              index
                                                          )
                                                      }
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
                                                              key: `${d.groupTypeId}-${index}-segmentType`,
                                                          }))}
                                                      rules={[
                                                          {
                                                              required:
                                                                  requiredUser,
                                                          },
                                                      ]}
                                                  />
                                              )
                                          }}
                                      </ProFormDependency>
                                      <ProFormCheckbox
                                          disabled={isQuestionnaireSent}
                                          name={['priority']}
                                          colProps={{ flex: 'auto' }}
                                          label="Приоритетный"
                                          fieldProps={{
                                              onChange: (e) =>
                                                  handlePriorityChange(
                                                      e,
                                                      index
                                                  ),
                                          }}
                                          tooltip={
                                              'Приоритетная группа в коммерческом предложении. По ней будет определяться основной согласователь КП'
                                          }
                                      />

                                      <ProFormText
                                          disabled={isQuestionnaireSent}
                                          label="Торговые марки"
                                          colProps={{ flex: 'auto' }}
                                          name={'brands'}
                                      />
                                      <ProFormSelect
                                          disabled={isQuestionnaireSent}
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
                                      disabled={isQuestionnaireSent}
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
                          disabled={isQuestionnaireSent}
                          mode={'multiple'}
                          label="Формат торговой сети для поставок (Суперсторы «Самбери, супермаркеты «Самбери /Spar», дискаунтеры «Близкий», минимаркеты «Раз-Два».)"
                          name={'format'}
                          rules={[{ required: requiredUser }]}
                          options={formatsResponse?.data}
                      />

                      <ProFormSelect
                          disabled={isQuestionnaireSent}
                          label="Возможность производства товаров под Собственной торговой маркой (СТМ)"
                          colProps={{ md: 18, xl: 12 }}
                          name={'stm'}
                          rules={[{ required: requiredUser }]}
                          options={YesNoValues}
                      />

                      <ProFormSelect
                          disabled={isQuestionnaireSent}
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
                          disabled={isQuestionnaireSent}
                          label="Возможность электронного обмена документами в системе EDI"
                          name="edi"
                          rules={[{ required: requiredUser }]}
                          options={YesNoValues}
                      />

                      <ProFormSelect
                          disabled={isQuestionnaireSent}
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
                                          disabled={isQuestionnaireSent}
                                          label="Провайдер EDI/ЭДО"
                                          name="providerEdo"
                                          rules={[
                                              { required: edo ? true : false },
                                          ]}
                                          options={providersEdoResponse?.data.map(
                                              (p, index) => ({
                                                  value: p.code,
                                                  label: p.name,
                                                  key: `${p.code}-${index}-providerEdo`,
                                              })
                                          )}
                                      />
                                      <ProFormText
                                          disabled={isQuestionnaireSent}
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
                          disabled={isQuestionnaireSent}
                          label="Наличие возможности печати маркировочных ярлыков с указанием штрих-кодов"
                          name="barcodePossibility"
                          rules={[{ required: requiredUser }]}
                          options={YesNoValues}
                      />

                      <ProFormCheckbox
                          disabled={isQuestionnaireSent}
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
                          schemeTable: [{}, {}],
                          contactOfProviderTable: [{}],
                      }}
                      onFinish={async (values) => {
                          if (isQuestionnaireSent) {
                              return true
                          }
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
                                  disabled={isQuestionnaireSent}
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
                              min={2}
                              creatorButtonProps={
                                  isQuestionnaireSent
                                      ? false
                                      : { creatorButtonText: 'Добавить строку' }
                              }
                              deleteIconProps={
                                  isQuestionnaireSent
                                      ? false
                                      : {
                                            tooltipText: 'Удалить строку',
                                        }
                              }
                              copyIconProps={
                                  isQuestionnaireSent
                                      ? false
                                      : {
                                            tooltipText: 'Копировать строку',
                                        }
                              }
                              // copyIconProps={false}
                          >
                              {(f, index) => {
                                  return (
                                      <ProFormGroup size={'small'}>
                                          <ProFormSelect
                                              disabled={isQuestionnaireSent}
                                              label="Куда"
                                              colProps={{ flex: 'auto' }}
                                              name="where"
                                              rules={[
                                                  { required: requiredUser },
                                              ]}
                                              options={
                                                  citiesResponse?.data
                                                      ? citiesResponse?.data
                                                            ?.filter(
                                                                (c) =>
                                                                    c.presence
                                                            )
                                                            .map(
                                                                (c, index) => ({
                                                                    value: c.id,
                                                                    label: c.value,
                                                                    key: `${c.id}-${index}-where`,
                                                                })
                                                            )
                                                      : []
                                              }
                                              placeholder={`${
                                                  requiredUser
                                                      ? 'обязательно для заполнения'
                                                      : 'не обязательно для заполнения'
                                              }`}
                                          />

                                          <ProForm.Item
                                              noStyle
                                              shouldUpdate={(
                                                  prevValues,
                                                  currentValues
                                              ) =>
                                                  prevValues?.schemeTable[index]
                                                      ?.way !==
                                                      currentValues.schemeTable[
                                                          index
                                                      ]?.way ||
                                                  prevValues.signingStandardForm !==
                                                      currentValues.signingStandardForm
                                              }
                                          >
                                              {({ getFieldValue }) => (
                                                  <ProFormSelect
                                                      disabled={
                                                          isQuestionnaireSent
                                                      }
                                                      label="Способ отправки грузов"
                                                      colProps={{
                                                          flex: 'auto',
                                                      }}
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
                                                      placeholder={`${
                                                          requiredUser
                                                              ? 'обязательно для заполнения'
                                                              : 'не обязательно для заполнения'
                                                      }`}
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
                                                      ?.cond !==
                                                      currentValues.schemeTable[
                                                          index
                                                      ]?.cond ||
                                                  prevValues.signingStandardForm !==
                                                      currentValues.signingStandardForm
                                              }
                                          >
                                              {({ getFieldValue }) => (
                                                  <ProFormSelect
                                                      disabled={
                                                          isQuestionnaireSent
                                                      }
                                                      label="Условия отправки грузов"
                                                      colProps={{
                                                          flex: 'auto',
                                                      }}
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
                                                      placeholder={`${
                                                          requiredUser
                                                              ? 'обязательно для заполнения'
                                                              : 'не обязательно для заполнения'
                                                      }`}
                                                  />
                                              )}
                                          </ProForm.Item>

                                          <ProFormText
                                              disabled={isQuestionnaireSent}
                                              label={
                                                  'Мин. партия отгрузки: в руб./или в транс.ед.'
                                              }
                                              colProps={{ flex: 'auto' }}
                                              name={'min'}
                                              placeholder={
                                                  'Напр. 1 коробка и т.д.'
                                              }
                                          />
                                          <ProFormText
                                              disabled={isQuestionnaireSent}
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
                                              disabled={isQuestionnaireSent}
                                              label={
                                                  'Срок транспортировки груза, дней'
                                              }
                                              colProps={{ flex: 'auto' }}
                                              name={'days'}
                                              rules={[
                                                  { required: requiredUser },
                                                  () => ({
                                                      validator(_, value) {
                                                          if (
                                                              !/^\d+$/.test(
                                                                  value
                                                              )
                                                          ) {
                                                              return Promise.reject(
                                                                  new Error(
                                                                      'Можно указывать только цифры'
                                                                  )
                                                              )
                                                          }
                                                          if (value < 1) {
                                                              return Promise.reject(
                                                                  new Error(
                                                                      'Необходимо указать больше 0 дней'
                                                                  )
                                                              )
                                                          }
                                                          return Promise.resolve()
                                                      },
                                                  }),
                                              ]}
                                              placeholder={`${
                                                  requiredUser
                                                      ? 'обязательно для заполнения'
                                                      : 'не обязательно для заполнения'
                                              }`}
                                          />
                                      </ProFormGroup>
                                  )
                              }}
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
                              creatorButtonProps={
                                  isQuestionnaireSent
                                      ? false
                                      : { creatorButtonText: 'Добавить строку' }
                              }
                              deleteIconProps={
                                  isQuestionnaireSent
                                      ? false
                                      : {
                                            tooltipText: 'Удалить строку',
                                        }
                              }
                              copyIconProps={
                                  isQuestionnaireSent
                                      ? false
                                      : {
                                            tooltipText: 'Копировать строку',
                                        }
                              }
                              // copyIconProps={false}
                          >
                              <ProFormGroup size={'small'}>
                                  <ProFormText
                                      disabled={isQuestionnaireSent}
                                      label={'Производитель'}
                                      colProps={{ flex: 'auto' }}
                                      name={'producer'}
                                      rules={[{ required: requiredUser }]}
                                  />
                                  <ProFormSelect
                                      disabled={isQuestionnaireSent}
                                      label="Сегменты"
                                      colProps={{ flex: 'auto' }}
                                      name="segment"
                                      rules={[{ required: requiredUser }]}
                                      options={
                                          waresGroupsResponse?.data
                                              ? waresGroupsResponse?.data.map(
                                                    (w, index) => ({
                                                        value: w.groupId,
                                                        label: w.groupName,
                                                        key: `${w.groupId}-${index}-segment`,
                                                    })
                                                )
                                              : []
                                      }
                                  />

                                  <ProFormSelect
                                      disabled={isQuestionnaireSent}
                                      label="Города"
                                      colProps={{ flex: 'auto' }}
                                      name="city"
                                      rules={[{ required: requiredUser }]}
                                      options={
                                          citiesResponse?.data
                                              ? citiesResponse?.data
                                                    ?.filter((c) => c.presence)
                                                    .map((c, index) => ({
                                                        value: c.id,
                                                        label: c.value,
                                                        key: `${c.id}-${index}-city`,
                                                    }))
                                              : []
                                      }
                                  />
                                  <ProFormText
                                      disabled={isQuestionnaireSent}
                                      label={'ФИО, должность'}
                                      colProps={{ flex: 'auto' }}
                                      name={'fio'}
                                      rules={[{ required: requiredUser }]}
                                  />
                                  <ProFormText
                                      disabled={isQuestionnaireSent}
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
                                      disabled={isQuestionnaireSent}
                                      name="phone"
                                      label={'Телефон'}
                                      colProps={{ flex: 'auto' }}
                                      //   rules={[
                                      //       {
                                      //           required: requiredUser,
                                      //       },
                                      //   ]}
                                      rules={[
                                          {
                                              required: requiredUser,
                                              message: 'Введите номер телефона',
                                          },
                                          {
                                              pattern: /^\d{10}/,
                                              message:
                                                  'Номер телефон должен состоять из 10 цифр (без +7)',
                                          },
                                          {
                                              validator: (_, value: string) => {
                                                  const numericValue =
                                                      value.replace(/\D/g, '')
                                                  if (
                                                      numericValue.length > 10
                                                  ) {
                                                      return Promise.reject(
                                                          new Error(
                                                              'Номер телефон должен состоять из 10 цифр (без +7)'
                                                          )
                                                      )
                                                  }
                                                  return Promise.resolve()
                                              },
                                          },
                                      ]}
                                  />
                                  <ProFormTimePicker.RangePicker
                                      disabled={isQuestionnaireSent}
                                      name="timeRange"
                                      colProps={{ flex: 'auto' }}
                                      label="Время работы"
                                      rules={[{ required: requiredUser }]}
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
                                      disabled={isQuestionnaireSent}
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
                                          disabled={isQuestionnaireSent}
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
                                      disabled={isQuestionnaireSent}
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
                                                  disabled={isQuestionnaireSent}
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
                                      disabled={isQuestionnaireSent}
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
                                          disabled={isQuestionnaireSent}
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
                          if (isQuestionnaireSent) {
                              return true
                          }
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
                                          disabled={isQuestionnaireSent}
                                          label="Планируемая стартовая отсрочка платежа"
                                          name="defermentOfPayment"
                                          colProps={{ md: 18, xl: 12 }}
                                          //вычисляем значения по дефолту при выборе priority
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
                                          disabled={isQuestionnaireSent}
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
                                  {({ getFieldValue }) => {
                                      return (
                                          <ProFormDigit
                                              disabled={isQuestionnaireSent}
                                              label="Штраф за недопоставку, % от суммы недопоставленного товара"
                                              name="underSupplyGoods"
                                              colProps={{ md: 18, xl: 12 }}
                                              {...propsRulesCommercialTerms(
                                                  'underSupplyGoods'
                                              )}
                                              {...propsRulesTypicalConditions(
                                                  getFieldValue(
                                                      'underSupplyGoods'
                                                  ),
                                                  'underSupplyGoods',
                                                  '%'
                                              )}
                                          />
                                      )
                                  }}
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
                                          disabled={isQuestionnaireSent}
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
                                          disabled={isQuestionnaireSent}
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
                                          disabled={isQuestionnaireSent}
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
                                          disabled={isQuestionnaireSent}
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
                                          disabled={isQuestionnaireSent}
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
                                          disabled={isQuestionnaireSent}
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
                                          disabled={isQuestionnaireSent}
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
                                          disabled={isQuestionnaireSent}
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
                                          disabled={isQuestionnaireSent}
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
                                          disabled={isQuestionnaireSent}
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
                                          disabled={isQuestionnaireSent}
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
                                          disabled={isQuestionnaireSent}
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
                                          disabled={isQuestionnaireSent}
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
                                      disabled={isQuestionnaireSent}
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


