/* eslint-disable */

import { AutoComplete, Modal, Spin, Typography } from "antd"
import "./styles.css"
import { FileExcelOutlined } from "@ant-design/icons"
import type { UploadRequestOption } from "rc-upload/lib/interface"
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
} from "@ant-design/pro-components"
import {
    DateFormat,
    FromSupplierComponentProps,
    ISupplierWaresGroup,
} from "types"
import React, { Key, memo, useCallback, useMemo } from "react"
import { formSupplierApi } from "api/formSupplier/api"
import { getWaresGroupUniqueData } from "api/common/util"
import { Button } from "antd/lib"
import { ValidateStatus } from "antd/lib/form/FormItem"
import {
    CustomValidateErrorEntity,
    ISaveFormPostSecondStep,
    IValueLabelTypical,
} from "api/formSupplier/types"
import { debounce } from "lodash"
import { useSelector } from "react-redux"
import { IRootState } from "redux/reducers/state"
import { openNotification } from "modules/common"
import { registrationApi } from "api/registrartion/api"
import { TitlePage } from "components/ui/titlePage/titlePage"
import { BaseButton } from "components/ui/BaseButton/BaseButton"
import { REQUIRED_FIELDS_USER, YES_NO_VALUES } from "const/constants"
import {} from "containers/services/formSupplier"
import { renameButton } from "utils/renameButtom"
import { handleStepValidationMessage } from "utils/handleStepValidationMessage"

const { Link } = Typography

export const FormSupplierComponent: React.FC<FromSupplierComponentProps> = memo(
    (props) => {
        const [modal, contextHolder] = Modal.useModal()
        // этот метод пока не доступен
        //   const { data: waresGroupsResponse, isFetching: loadingWaresGroup } =
        //     commonApi.endpoints.getWaresGroupsComm.useQuery();

        // используем этот метод для получения группы товаров
        const { data: waresGroupsResponse, isFetching: loadingWaresGroup } =
            registrationApi.endpoints.getWaresGroups.useQuery()

        const {
            data: citiesTransportSchemeResponse,
            isFetching: loadingCitiesTransportScheme,
        } = formSupplierApi.endpoints.getCitiesTransportScheme.useQuery()

        const {
            data: OrganizationTypesResponse,
            isFetching: loadingOrganizationTypes,
        } = formSupplierApi.endpoints.getOrganizationTypes.useQuery()

        const {
            data: organizationStatusTMResponse,
            isFetching: loadingOrganizationStatusTM,
        } = formSupplierApi.endpoints.getOrganizationStatusTrademark.useQuery()

        const {
            data: commercialOfferTypesResponse,
            isFetching: loadingCommercialOfferTypes,
        } = formSupplierApi.endpoints.getCommercialOfferTypes.useQuery()

        const {
            data: methodSendingResponse,
            isFetching: loadingMethodSending,
        } = formSupplierApi.endpoints.getMethodOfSendingGoods.useQuery()

        const {
            data: transferOfOwnershipResponse,
            isFetching: loadingTransferOfOwnership,
        } = formSupplierApi.endpoints.getTransferOfOwnership.useQuery()

        const {
            data: conditionsSendingResponse,
            isFetching: loadingConditionsSending,
        } = formSupplierApi.endpoints.getConditionsOfSendingGoods.useQuery()

        const { data: freeDeliveryResponse, isFetching: loadingFreeDelivery } =
            formSupplierApi.endpoints.getFreeDeliveryTypes.useQuery()

        const { data: tempModesResponse, isFetching: loadingTempModes } =
            formSupplierApi.endpoints.getTempModes.useQuery()

        const { data: citiesResponse, isFetching: loadingCities } =
            formSupplierApi.endpoints.getCities.useQuery()

        const { data: taxSystemsResponse, isFetching: loadingTaxSystems } =
            formSupplierApi.endpoints.getTaxSystems.useQuery()

        const { data: filesResponse, isFetching: loadingFiles } =
            formSupplierApi.endpoints.getFiles.useQuery()

        const { data: contactListResponse, isFetching: loadingContactList } =
            formSupplierApi.endpoints.getContacts.useQuery()

        const {
            data: commercialRulesResponse,
            isFetching: loadingCommercialRules,
        } = formSupplierApi.endpoints.getCommercialTermsRules.useQuery()

        // const { data: providersEdoResponse, isFetching: loadingProvidersEdo } =
        //     formSupplierApi.endpoints.getProvidersEdo.useQuery()

        const { data: formatsResponse, isFetching: loadingFormats } =
            formSupplierApi.endpoints.getFormats.useQuery()

        const {
            data: standardFormsResponse,
            isFetching: loadingStandardForms,
        } = formSupplierApi.endpoints.getStandardForms.useQuery()

        const [
            infoByNamePerformFetch,
            { data: infoByName, isFetching: loadingInfoByName },
        ] = formSupplierApi.endpoints.getSupplierInfoByName.useLazyQuery()

        const questionnaireCanEdit = useSelector((state: IRootState) => {
            return state.user.questionnaireCanEdit
        })

        const priceListTemplateLink = useSelector((state: IRootState) => {
            return state.common.instruction.priceList
        })
        console.log(priceListTemplateLink)
        // если ранее отправлял анкету, блочим поля (null || true разрешено) (false блочим)
        const blockingFiled = useMemo(() => {
            if (questionnaireCanEdit === null || questionnaireCanEdit) {
                return false
            } else if (!questionnaireCanEdit) {
                return true
            }
        }, [questionnaireCanEdit])

        const returnStandardFileList = () => {
            const waresGroups = props.formMapRef.current.length
                ? props.formMapRef.current[0].current?.getFieldValue(
                      "waresGroups"
                  )
                : undefined
            if (
                !waresGroups ||
                waresGroups.length === 0 ||
                Object.keys(waresGroups[0]).length === 0
            ) {
                return ""
            }
            const segmentValue = waresGroups[0].segmentType
            var listSegments = waresGroupsResponse?.data.find((w) => {
                return w.groupId === segmentValue
            })?.segments[0]

            if (listSegments) {
                var stadardForm = standardFormsResponse?.data.find((f) =>
                    // @ts-ignore
                    f.segments.includes(listSegments)
                )
            }
            if (!stadardForm) {
                stadardForm = standardFormsResponse?.data.find(
                    (f) => !f.segments.length
                )
            }

            // return [
            //   {
            //     uid: "-1",
            //     name: stadardForm?.title ? stadardForm?.title : "",
            //     status: "done" as UploadFileStatus,
            //     url: stadardForm?.link,
            //   },
            // ];
            // console.log('stadardForm', stadardForm?.link ? stadardForm?.link : '')
            return stadardForm?.link ? stadardForm?.link : ""
        }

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
        ]

        const isTypicalConditions = (value: any, options: any) => {
            if (value === undefined) {
                return false
            } else {
                const method = options?.find((m: any) => m.value === value)
                return method?.typicalCondition
            }
        }

        const returnPropsTypicalConditions = (
            isTypical: boolean | undefined,
            value: any
        ) => {
            const signingStandardForm = props.formMapRef.current.length
                ? props.formMapRef.current[1].current?.getFieldValue(
                      "signingStandardForm"
                  )
                : undefined
            // const signingStandardForm = undefined;
            return {
                ...{
                    rules: [
                        {
                            required: REQUIRED_FIELDS_USER,
                        },

                        {
                            validator: (_: any, value: string) => {
                                if (
                                    value === undefined ||
                                    isTypical ||
                                    !signingStandardForm
                                ) {
                                    return Promise.resolve()
                                }
                                return Promise.reject(
                                    new Error(
                                        "Поскольку вы подтвердили согласие заключить типовой договор поставки, мы не можем сохранить Анкету с выбранным нетиповым значением, пожалуйста, выберите типовое значение или отмените согласие на типовой договор"
                                    )
                                )
                            },
                        },
                    ],
                },
                ...(value !== undefined && {
                    // className: "typical-conditions",
                    help: isTypical ? (
                        <span className="typical-conditions">
                            Выбрано типовое условие
                        </span>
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
            }
        }

        const propsTypicalConditions = (value: any, options: any) => {
            const isTypical = isTypicalConditions(value, options)
            return {
                ...returnPropsTypicalConditions(isTypical, value),
                ...(value !== undefined && {
                    className: "typical-conditions",
                }),
            }
        }
        const optionsDisabled = (options: IValueLabelTypical[] | undefined) => {
            const signingStandardForm = props.formMapRef.current.length
                ? props.formMapRef.current[1].current?.getFieldValue(
                      "signingStandardForm"
                  )
                : undefined

            // const signingStandardForm = undefined

            return options
                ? options.map((o) => ({
                      label: o.label,
                      value: o.value,
                      disabled: signingStandardForm
                          ? !o.typicalCondition
                          : false,
                  }))
                : []
        }

        const isRulesCommonTypicalConditions = (key: string, value: any) => {
            if (value === undefined) {
                return false
            } else {
                const rule = commercialRulesResponse?.data.find(
                    (r) => r.name === key
                )
                let bool = false
                if (!rule) {
                    bool = true
                } else if (
                    value >= rule.typicalConditionMin &&
                    value <= rule.typicalConditionMax
                ) {
                    bool = true
                }
                return bool
            }
        }
        const handlePriorityChange = (e: any, index: number) => {
            // получаем текущее значение формы
            const values: ISupplierWaresGroup[] =
                props.formMapRef.current[0]?.current?.getFieldsValue()
                    ?.waresGroups || []

            // обновляем все элементы
            const updatedValues: ISupplierWaresGroup[] = values.map(
                (item: ISupplierWaresGroup, idx: number) => ({
                    ...item,
                    priority: idx === index ? e.target.checked : false,
                })
            )
            props.handlePriorityChangeRequired(updatedValues)

            // устанавливаем обновлённые значения в форму
            props.formMapRef.current[0]?.current?.setFieldsValue({
                waresGroups: updatedValues,
            })

            // логика установка значений для deferment_of_payment и period_changes_goods
            // const hasInitialValues =
            //     props.formMapRef.current[2]?.current?.getFieldsValue()

            // ищем приоритетную группу
            const waresGroupPriority = updatedValues?.find(
                (e: any) => e?.priority === true
            )
            // если initialValues нету, то устанавливаем initialValue для deferment_of_payment и period_changes_goods
            // if (!hasInitialValues.deferment_of_payment) {
            // }
            // if (!hasInitialValues.period_changes_goods) {
            // }

            if (waresGroupPriority) {
                // устанавливаем initialValue для deferment_of_payment
                const paymentDeferment = waresGroupsResponse?.data.find(
                    (e) => e.groupId === waresGroupPriority.segmentType
                )
                props.formMapRef.current[2]?.current?.setFieldsValue({
                    deferment_of_payment: paymentDeferment
                        ? paymentDeferment.paymentDeferment
                        : 0,
                })
            }

            // устанавливаем initialValue для period_changes_goods
            if (
                waresGroupPriority?.waresFood ===
                "Продуктовое направление (FOOD)"
            ) {
                const rule = commercialRulesResponse?.data.find(
                    (r) => r.name === "period_changes_goods_food"
                )
                props.formMapRef.current[2]?.current?.setFieldsValue({
                    period_changes_goods: rule ? rule.typicalConditionMin : 0,
                })
            } else if (
                waresGroupPriority?.waresFood ===
                "Непродуктовое направление (NON FOOD)"
            ) {
                const rule = commercialRulesResponse?.data.find(
                    (r) => r.name === "period_changes_goods_non_food"
                )
                props.formMapRef.current[2]?.current?.setFieldsValue({
                    period_changes_goods: rule ? rule.typicalConditionMin : 0,
                })
            }
        }

        const isRulesTypicalConditions = (key: string, value: any) => {
            if (
                ["deferment_of_payment", "period_changes_goods"].includes(key)
            ) {
                const formMapRef = props.formMapRef.current
                if (formMapRef && formMapRef[0] && formMapRef[0].current) {
                    const waresGroups =
                        formMapRef[0].current.getFieldValue("waresGroups")
                    if (
                        !waresGroups ||
                        waresGroups.length === 0 ||
                        Object.keys(waresGroups[0]).length === 0
                    ) {
                        return true
                    }

                    // вычисляем и устанавливаем типичные условия или нет для deferment_of_payment
                    const waresGroupPriority = waresGroups?.find(
                        (e: any) => e?.priority === true
                    )
                    const paymentDeferment = waresGroupsResponse?.data.find(
                        (e) => e.groupId === waresGroupPriority?.segmentType
                    )

                    if (key === "deferment_of_payment") {
                        if (
                            paymentDeferment?.paymentDeferment &&
                            paymentDeferment.paymentDeferment > value
                        ) {
                            return false
                        } else {
                            return true
                        }
                    } else if (key === "period_changes_goods") {
                        if (
                            waresGroupPriority?.waresFood ===
                            "Продуктовое направление (FOOD)"
                        ) {
                            return isRulesCommonTypicalConditions(
                                "period_changes_goods_food",
                                value
                            )
                        } else if (
                            waresGroupPriority?.waresFood ===
                            "Непродуктовое направление (NON FOOD)"
                        ) {
                            return isRulesCommonTypicalConditions(
                                "period_changes_goods_non_food",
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
            const isTypical = isRulesTypicalConditions(key, value)
            return {
                ...returnPropsTypicalConditions(isTypical, value),
                ...{
                    fieldProps: {
                        addonAfter: addonAfter,
                    },
                },
                ...(value !== undefined && {
                    // hasFeedback: true, //<--- you can set this only to true if result is success

                    fieldProps: {
                        className: "typical-conditions",
                        addonAfter: addonAfter,
                    },
                }),
            }
        }

        const propsRulesCommercialTermsLabel = (key: string) => {
            let rule
            if (key === "period_changes_goods") {
                const period_changes_goods = commercialRulesResponse?.data.find(
                    (r) => r.name === "period_changes_goods_food"
                )
                return {
                    min: period_changes_goods?.min,
                    max: period_changes_goods?.max,
                    label: period_changes_goods?.title,
                }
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
                    label: rule.title,
                }),
            }
        }

        const handleWaresFoodChange = (index: number) => {
            const waresGroups =
                props.formMapRef.current[0]?.current?.getFieldValue(
                    "waresGroups"
                )
            // сбрасываем значения при изменении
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

        const handleChangeCitiesTransportSchemes = useCallback(
            (allValues: Partial<ISaveFormPostSecondStep>) => {
                // получаю выбранные города, иначе пустой массив
                const updateSchemeTable = allValues.schemeTable || []

                const citiesTransportSchemesId =
                    citiesTransportSchemeResponse?.data
                        .filter((c) => {
                            return c.isRc
                        })
                        .map((c) => {
                            return c.id
                        })
                const schemesRc = updateSchemeTable.filter((scheme) =>
                    citiesTransportSchemesId?.includes(scheme.where)
                )
                // если количество ТЦ === количеству всех схем - это значит, что есть выбранные ТЦ, но нет выбранного города
                // по требованию если выбран хотя бы один ТЦ, то обязательно должен быть выбран минимум один город - поэтому требуем заполнение еще и города
                if (
                    schemesRc.length > 0 &&
                    schemesRc.length === updateSchemeTable.length
                ) {
                    updateSchemeTable.push({
                        cond: "",
                        days: "",
                        min: "",
                        percent: "",
                        way: "",
                        where: "",
                    })
                }
                props.formMapRef.current[1].current.setFieldsValue({
                    schemeTable: updateSchemeTable,
                })
            },
            [props.formMapRef, citiesTransportSchemeResponse]
        )

        const handleWaresGroupChange = (index: number) => {
            const waresGroups =
                props.formMapRef.current[0]?.current?.getFieldValue(
                    "waresGroups"
                )
            // сбрасываем значения при изменении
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
                    "waresGroups"
                )
            // сбрасываем значения при изменении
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
            <div className="form-supplier-content FormSupplierComponent">
                <PageHeader
                    className="form-supplier-page-header FormSupplierComponent__header"
                    backIcon={false}
                    title={
                        <>
                            <TitlePage
                                className="font-size-26"
                                title="Регистрационная анкета поставщика"
                            />
                            {props.statusName && (
                                <p className="form-supplier-page-header__title-subtext">
                                    Статус:{" "}
                                    <span className="form-supplier-page-header__title-subtext_status">
                                        {props.statusName}
                                    </span>
                                </p>
                            )}
                        </>
                    }
                />

                <Spin
                    className="FormSupplierComponent__spinner"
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
                        loadingFormats ||
                        loadingStandardForms ||
                        loadingCitiesTransportScheme ||
                        props.isLoadingDiadocCounteragents
                    }
                >
                    <StepsForm
                        formMapRef={props.formMapRef}
                        containerStyle={{ width: "100%" }}
                        onCurrentChange={(current: number) => {
                            document
                                .getElementsByClassName(
                                    "ant-page-header-heading-title"
                                )[0]
                                .scrollIntoView()
                        }}
                        onFinish={async (values) => {
                            if (blockingFiled) {
                                openNotification(
                                    "info",
                                    "Анкета уже отправлена",
                                    "Изменения в анкете запрещены"
                                )
                                return false
                            }
                            return props.submitForm(values)
                        }}
                        submitter={{
                            render: (_, dom) => {
                                const buttons = (
                                    <Button
                                        className="FormSupplierComponent__btn BaseButton"
                                        disabled={
                                            props.disabledForm || blockingFiled
                                        }
                                        onClick={() => {
                                            props.validateAndsubmitFirstStepRegistration(
                                                _.step
                                            )
                                        }}
                                    >
                                        Сохранить
                                    </Button>
                                )
                                return (
                                    <>
                                        {React.Children.map(dom, (child) => {
                                            const isNextButton =
                                                child.key === "next"

                                            if (isNextButton) {
                                                return React.cloneElement(
                                                    child,
                                                    {
                                                        className:
                                                            "FormSupplierComponent__btn BaseButton",
                                                        children: renameButton(
                                                            child.key,
                                                            child.props.children
                                                        ),
                                                        disabled:
                                                            props.disabledForm ||
                                                            blockingFiled,
                                                        onClick: async () => {
                                                            try {
                                                                await props.formMapRef.current[
                                                                    _.step
                                                                ].current?.validateFields()
                                                                child.props.onClick?.() // переход к следующему шагу
                                                            } catch (errorInfo) {
                                                                handleStepValidationMessage(
                                                                    _.step,
                                                                    errorInfo as CustomValidateErrorEntity,
                                                                    "next",
                                                                    props.formMapRef
                                                                )
                                                            }
                                                        },
                                                    }
                                                )
                                            }
                                            return React.cloneElement(child, {
                                                className:
                                                    "FormSupplierComponent__btn BaseButton",
                                                children: renameButton(
                                                    child.key,
                                                    child.props.children
                                                ),
                                                disabled:
                                                    child.key === "submit"
                                                        ? props.disabledForm ||
                                                          blockingFiled
                                                        : false,
                                            })
                                        })}
                                        {buttons}
                                    </>
                                )
                            },
                        }}
                    >
                        <StepsForm.StepForm
                            className="FormSupplierComponent__step"
                            dateFormatter="string"
                            disabled={props.disabledForm}
                            name="step1"
                            scrollToFirstError
                            title="Общие сведения"
                            grid
                            initialValues={{
                                alcoTable: [],
                                waresGroups: [{}],
                            }}
                            onFinish={async (values) => {
                                if (blockingFiled) {
                                    return true
                                }
                                const success =
                                    await props.submitStepRegistration(0, false)
                                return success
                            }}

                            // size="small"
                        >
                            <ProFormItem
                                name="fullName"
                                label={
                                    <p className="FormSupplierComponent__subtitle">
                                        Полное наименование
                                    </p>
                                }
                                style={{ width: "100%" }}
                                rules={[
                                    {
                                        required: REQUIRED_FIELDS_USER,
                                        message:
                                            "Поле обязательно для заполнения",
                                    },
                                ]}
                            >
                                <AutoComplete
                                    disabled={blockingFiled}
                                    placeholder="Организационно-правовая форма, Название"
                                    options={infoByName?.options}
                                    onSelect={(value, option) => {
                                        const data =
                                            infoByName?.result[value].data
                                        props.formMapRef.current[0].current.setFieldsValue(
                                            {
                                                shortName:
                                                    data?.name.short_with_opf,
                                                fullName:
                                                    data?.name.full_with_opf,
                                                type: OrganizationTypesResponse?.data.find(
                                                    (t) => t.code === data?.type
                                                )?.value,
                                                inn: data?.inn,
                                                kpp: data?.kpp,
                                                ogrn: data?.ogrn,
                                                okpo: data?.okpo,
                                                jurAddr: data?.address.value,
                                                // не нашел использование этих полей - пока закоммитил
                                                // boss2: data?.management?.name,
                                                // contactinfo12:
                                                //     data?.management?.name,
                                                // contactinfo11:
                                                //     data?.management?.post,
                                                // boss1: data?.management?.post,
                                            }
                                        )
                                        if (data?.inn) {
                                            props.diadocCounteragentsFetch(
                                                data?.inn
                                            )
                                        }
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
                                disabled={blockingFiled}
                                label={
                                    <p className="FormSupplierComponent__subtitle">
                                        Сокращенное наименование
                                    </p>
                                }
                                placeholder="Название, организационно-правовая форма"
                                name="shortName"
                                rules={[
                                    {
                                        required: REQUIRED_FIELDS_USER,
                                        message:
                                            "Поле обязательно для заполнения",
                                    },
                                ]}
                            />
                            <ProFormSelect
                                disabled={blockingFiled}
                                label={
                                    <p className="FormSupplierComponent__subtitle">
                                        Вид поставщика
                                    </p>
                                }
                                name="type"
                                rules={[
                                    {
                                        required: REQUIRED_FIELDS_USER,
                                        message:
                                            "Поле обязательно для заполнения",
                                    },
                                ]}
                                options={
                                    OrganizationTypesResponse?.data
                                        ? OrganizationTypesResponse.data
                                        : []
                                }
                            />
                            <ProFormText
                                disabled={blockingFiled}
                                label={
                                    <p className="FormSupplierComponent__subtitle">
                                        Наименование холдинга (если поставщик
                                        входит в холдинг)
                                    </p>
                                }
                                name="holdingName"
                                rules={[{ required: false }]}
                            />
                            <ProFormText
                                disabled={blockingFiled}
                                label={
                                    <p className="FormSupplierComponent__subtitle">
                                        Предыдущее название поставщика (в случае
                                        смены юридического лица поставщика)
                                    </p>
                                }
                                name="previousName"
                                rules={[{ required: false }]}
                            />
                            <ProFormText
                                disabled={blockingFiled}
                                label={
                                    <p className="FormSupplierComponent__subtitle">
                                        ИНН
                                    </p>
                                }
                                colProps={{ md: 18, xl: 12 }}
                                name="inn"
                                rules={[
                                    {
                                        required: REQUIRED_FIELDS_USER,
                                        message:
                                            "ИНН обязателен для заполнения",
                                    },
                                    () => ({
                                        validator(_, value) {
                                            if (!value) return Promise.resolve()

                                            if (!/^\d+$/.test(value)) {
                                                return Promise.reject(
                                                    new Error(
                                                        "ИНН может состоять только из цифр"
                                                    )
                                                )
                                            }
                                            if (
                                                value.length < 10 ||
                                                value.length > 12 ||
                                                value.length === 11
                                            ) {
                                                return Promise.reject(
                                                    new Error(
                                                        "ИНН должен содержать либо 10 цифр (юр. лицо), либо 12 цифр (физ. лицо)"
                                                    )
                                                )
                                            }

                                            props.diadocCounteragentsFetch(
                                                value
                                            )
                                            return Promise.resolve()
                                        },
                                    }),
                                ]}
                            />
                            <ProFormDependency name={["type"]}>
                                {({ type }) => {
                                    // поле обязательно, только если указали Юридическое лицо
                                    const isKppRequired =
                                        type === "Юридическое лицо"
                                    return (
                                        <ProFormText
                                            disabled={blockingFiled}
                                            label={
                                                <p className="FormSupplierComponent__subtitle">
                                                    КПП
                                                </p>
                                            }
                                            colProps={{ md: 18, xl: 12 }}
                                            name="kpp"
                                            rules={[
                                                {
                                                    required: isKppRequired,
                                                    message:
                                                        "КПП обязателен для заполнения",
                                                },
                                                () => {
                                                    return {
                                                        validator(_, value) {
                                                            if (!value) {
                                                                return Promise.resolve()
                                                            }
                                                            if (
                                                                !/^\d+$/.test(
                                                                    value
                                                                )
                                                            ) {
                                                                return Promise.reject(
                                                                    new Error(
                                                                        "КПП может состоять только из цифр"
                                                                    )
                                                                )
                                                            }
                                                            if (
                                                                value.length <=
                                                                9
                                                            ) {
                                                                return Promise.resolve()
                                                            }
                                                            return Promise.reject(
                                                                new Error(
                                                                    "КПП должен состоять из 9 цифр"
                                                                )
                                                            )
                                                        },
                                                    }
                                                },
                                            ]}
                                        />
                                    )
                                }}
                            </ProFormDependency>
                            <ProFormText
                                disabled={blockingFiled}
                                label={
                                    <p className="FormSupplierComponent__subtitle">
                                        ОГРН
                                    </p>
                                }
                                colProps={{ md: 18, xl: 12 }}
                                name="ogrn"
                                rules={[
                                    {
                                        required: REQUIRED_FIELDS_USER,
                                        message:
                                            "ОГРН обязателен для заполнения",
                                    },
                                    () => ({
                                        validator(_, value) {
                                            if (!/^\d+$/.test(value)) {
                                                return Promise.reject(
                                                    new Error(
                                                        "ОГРН может состоять только из цифр"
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
                                                    "ОГРН должен состоять из 13 или 15 цифр"
                                                )
                                            )
                                        },
                                    }),
                                ]}
                            />
                            <ProFormText
                                disabled={blockingFiled}
                                label={
                                    <p className="FormSupplierComponent__subtitle">
                                        ОКПО
                                    </p>
                                }
                                colProps={{ md: 18, xl: 12 }}
                                name="okpo"
                                //   rules={[{ required: REQUIRED_FIELDS_USER, max: 10 }]}
                                rules={[
                                    {
                                        required: REQUIRED_FIELDS_USER,
                                        message:
                                            "ОКПО обязателен для заполнения",
                                    },
                                    () => ({
                                        validator(_, value) {
                                            if (!/^\d+$/.test(value)) {
                                                return Promise.reject(
                                                    new Error(
                                                        "ОКПО может состоять только из цифр"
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
                                                    "ОКПО должен состоять из 8 или 10 цифр"
                                                )
                                            )
                                        },
                                    }),
                                ]}
                            />
                            <ProFormSelect
                                disabled={blockingFiled}
                                label={
                                    <p className="FormSupplierComponent__subtitle">
                                        Плательщик НДС
                                    </p>
                                }
                                name="nds"
                                rules={[
                                    {
                                        required: REQUIRED_FIELDS_USER,
                                        message:
                                            "Поле обязательно для заполнения",
                                    },
                                ]}
                                colProps={{ md: 12, xl: 6 }}
                                options={YES_NO_VALUES}
                            />
                            <ProFormDependency name={["nds"]}>
                                {({ nds }) => (
                                    <ProFormSelect
                                        disabled={blockingFiled}
                                        label={
                                            <p className="FormSupplierComponent__subtitle">
                                                Система налогообложения
                                            </p>
                                        }
                                        name="taxWay"
                                        colProps={{ md: 12, xl: 8 }}
                                        rules={[
                                            {
                                                required: REQUIRED_FIELDS_USER,
                                                message:
                                                    "Поле обязательно для заполнения",
                                            },
                                        ]}
                                        options={taxSystemsResponse?.data.filter(
                                            (t) =>
                                                t.payerVAT === Boolean(nds) ||
                                                t.payerVAT === null
                                        )}
                                    />
                                )}
                            </ProFormDependency>
                            <ProFormDatePicker
                                disabled={blockingFiled}
                                name="companyCreatedDate"
                                fieldProps={{
                                    format: DateFormat.toStringDDDot,
                                }}
                                label={
                                    <p className="FormSupplierComponent__subtitle">
                                        Дата создания компании (холдинга)
                                    </p>
                                }
                                rules={[
                                    {
                                        required: REQUIRED_FIELDS_USER,
                                        message:
                                            "Поле обязательно для заполнения",
                                    },
                                ]}
                            />
                            <ProFormText
                                disabled={blockingFiled}
                                label={
                                    <p className="FormSupplierComponent__subtitle">
                                        Юр. адрес (адрес регистрации)
                                    </p>
                                }
                                name="jurAddr"
                                placeholder="Индекс, город, улица, дом, корпус или строение, номер офиса или квартиры"
                                rules={[
                                    {
                                        required: REQUIRED_FIELDS_USER,
                                        message:
                                            "Поле обязательно для заполнения",
                                    },
                                ]}
                            />
                            <ProFormText
                                disabled={blockingFiled}
                                label={
                                    <p className="FormSupplierComponent__subtitle">
                                        Фактическое местонахождение офиса
                                    </p>
                                }
                                name="officeAddr"
                                placeholder="Индекс, город, улица, дом, корпус или строение, номер офиса или квартиры"
                                rules={[
                                    {
                                        required: REQUIRED_FIELDS_USER,
                                        message:
                                            "Поле обязательно для заполнения",
                                    },
                                ]}
                            />
                            <ProFormText
                                disabled={blockingFiled}
                                label={
                                    <p className="FormSupplierComponent__subtitle">
                                        Почтовый адрес
                                    </p>
                                }
                                name="postAddr"
                                placeholder="Индекс, город, улица, дом, корпус или строение, номер офиса или квартиры"
                                rules={[
                                    {
                                        required: REQUIRED_FIELDS_USER,
                                        message:
                                            "Поле обязательно для заполнения",
                                    },
                                ]}
                            />
                            <ProFormText
                                disabled={blockingFiled}
                                label={
                                    <p className="FormSupplierComponent__subtitle">
                                        Сайт компании
                                    </p>
                                }
                                name="site"
                                rules={[
                                    {
                                        required: REQUIRED_FIELDS_USER,
                                        message:
                                            "Поле обязательно для заполнения",
                                    },
                                    () => ({
                                        validator(_, value) {
                                            const urlRegex =
                                                /^(https?:\/\/)?([a-z0-9.-]+)\.([a-z]{2,})(:[0-9]{2,5})?(\/.*)?$/i
                                            if (!urlRegex.test(value)) {
                                                return Promise.reject(
                                                    new Error(
                                                        "Введите корректный адрес сайта. Пример: https://example.com"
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
                                        disabled={blockingFiled}
                                        label={
                                            <p className="FormSupplierComponent__subtitle">
                                                Основной расчетный счет
                                            </p>
                                        }
                                        name="mainCurrentAccount"
                                        colProps={{ md: 12, xl: 6 }}
                                        rules={[
                                            {
                                                required: REQUIRED_FIELDS_USER,
                                                message:
                                                    "Поле обязательно для заполнения",
                                            },
                                            () => ({
                                                validator(_, value) {
                                                    if (!/^\d+$/.test(value)) {
                                                        return Promise.reject(
                                                            new Error(
                                                                "Расчетный счет может состоять только из цифр"
                                                            )
                                                        )
                                                    }
                                                    if (
                                                        value.length < 20 ||
                                                        value.length > 20
                                                    ) {
                                                        return Promise.reject(
                                                            new Error(
                                                                "Расчетный счет должен состоять из 20 цифр"
                                                            )
                                                        )
                                                    }
                                                    return Promise.resolve()
                                                },
                                            }),
                                        ]}
                                    />
                                    <ProFormText
                                        disabled={blockingFiled}
                                        label={
                                            <p className="FormSupplierComponent__subtitle">
                                                В банке
                                            </p>
                                        }
                                        name={"bank"}
                                        colProps={{ md: 12, xl: 6 }}
                                        rules={[
                                            {
                                                required: REQUIRED_FIELDS_USER,
                                                message:
                                                    "Поле обязательно для заполнения",
                                            },
                                        ]}
                                    />
                                    <ProFormText
                                        disabled={blockingFiled}
                                        label={
                                            <p className="FormSupplierComponent__subtitle">
                                                Корреспондентский счет
                                            </p>
                                        }
                                        name="correspondentAccount"
                                        colProps={{ md: 12, xl: 6 }}
                                        rules={[
                                            {
                                                required: REQUIRED_FIELDS_USER,
                                                message:
                                                    "Поле обязательно для заполнения",
                                            },
                                            () => ({
                                                validator(_, value) {
                                                    if (!/^\d+$/.test(value)) {
                                                        return Promise.reject(
                                                            new Error(
                                                                "Корреспондентский счет может состоять только из цифр"
                                                            )
                                                        )
                                                    }
                                                    if (
                                                        value.length < 20 ||
                                                        value.length > 20
                                                    ) {
                                                        return Promise.reject(
                                                            new Error(
                                                                "Корреспондентский счет должен состоять из 20 цифр"
                                                            )
                                                        )
                                                    }
                                                    return Promise.resolve()
                                                },
                                            }),
                                        ]}
                                    />
                                    <ProFormText
                                        disabled={blockingFiled}
                                        label={
                                            <p className="FormSupplierComponent__subtitle">
                                                БИК
                                            </p>
                                        }
                                        name="bik"
                                        colProps={{ md: 12, xl: 6 }}
                                        rules={[
                                            {
                                                required: REQUIRED_FIELDS_USER,
                                                message:
                                                    "Поле обязательно для заполнения",
                                            },
                                            () => ({
                                                validator(_, value) {
                                                    if (!/^\d+$/.test(value)) {
                                                        return Promise.reject(
                                                            new Error(
                                                                "БИК может состоять только из цифр"
                                                            )
                                                        )
                                                    }
                                                    if (
                                                        value.length < 9 ||
                                                        value.length > 9
                                                    ) {
                                                        return Promise.reject(
                                                            new Error(
                                                                "БИК должен состоять из 9 цифр"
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
                                        disabled={blockingFiled}
                                        label={
                                            <p className="FormSupplierComponent__subtitle">
                                                Дополнительный расчетный счет
                                            </p>
                                        }
                                        colProps={{ md: 12, xl: 8 }}
                                        name="additionalCurrentAccount"
                                        dependencies={[
                                            "additionalBank",
                                            "additionalBik",
                                        ]}
                                        rules={[
                                            ({ getFieldValue }) => ({
                                                validator(_, value) {
                                                    const additionalBank =
                                                        getFieldValue(
                                                            "additionalBank"
                                                        )

                                                    const additionalBik =
                                                        getFieldValue(
                                                            "additionalBik"
                                                        )
                                                    if (
                                                        !value &&
                                                        !additionalBank &&
                                                        !additionalBik
                                                    ) {
                                                        return Promise.resolve()
                                                    }

                                                    if (
                                                        (!value &&
                                                            additionalBank) ||
                                                        (!value &&
                                                            additionalBik)
                                                    ) {
                                                        return Promise.reject(
                                                            new Error(
                                                                "Обязателен при заполнении других полей"
                                                            )
                                                        )
                                                    }

                                                    if (!/^\d+$/.test(value)) {
                                                        return Promise.reject(
                                                            new Error(
                                                                "Дополнительный расчетный счет может состоять только из цифр"
                                                            )
                                                        )
                                                    }

                                                    if (value.length !== 20) {
                                                        return Promise.reject(
                                                            new Error(
                                                                "Дополнительный расчетный счет должен состоять из 20 цифр"
                                                            )
                                                        )
                                                    }

                                                    return Promise.resolve()
                                                },
                                            }),
                                        ]}
                                    />
                                    <ProFormText
                                        disabled={blockingFiled}
                                        label={
                                            <p className="FormSupplierComponent__subtitle">
                                                В банке
                                            </p>
                                        }
                                        colProps={{ md: 12, xl: 8 }}
                                        name="additionalBank"
                                        dependencies={[
                                            "additionalCurrentAccount",
                                            "additionalBik",
                                        ]}
                                        rules={[
                                            ({ getFieldValue }) => ({
                                                validator(_, value) {
                                                    const additionalCurrentAccount =
                                                        getFieldValue(
                                                            "additionalCurrentAccount"
                                                        )
                                                    const additionalBik =
                                                        getFieldValue(
                                                            "additionalBik"
                                                        )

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
                                                        (!value &&
                                                            additionalBik)
                                                    ) {
                                                        return Promise.reject(
                                                            new Error(
                                                                "Обязателен при заполнении других полей"
                                                            )
                                                        )
                                                    }

                                                    return Promise.resolve()
                                                },
                                            }),
                                        ]}
                                    />
                                    <ProFormText
                                        disabled={blockingFiled}
                                        label={
                                            <p className="FormSupplierComponent__subtitle">
                                                Дополнительный БИК
                                            </p>
                                        }
                                        colProps={{ md: 12, xl: 8 }}
                                        name="additionalBik"
                                        dependencies={[
                                            "additionalCurrentAccount",
                                            "additionalBank",
                                        ]}
                                        rules={[
                                            ({ getFieldValue }) => ({
                                                validator(_, value) {
                                                    const additionalCurrentAccount =
                                                        getFieldValue(
                                                            "additionalCurrentAccount"
                                                        )
                                                    const additionalBank =
                                                        getFieldValue(
                                                            "additionalBank"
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
                                                        (!value &&
                                                            additionalBank)
                                                    ) {
                                                        return Promise.reject(
                                                            new Error(
                                                                "Обязателен при заполнении других полей"
                                                            )
                                                        )
                                                    }

                                                    if (!/^\d+$/.test(value)) {
                                                        return Promise.reject(
                                                            new Error(
                                                                "БИК может состоять только из цифр"
                                                            )
                                                        )
                                                    }

                                                    if (value.length !== 9) {
                                                        return Promise.reject(
                                                            new Error(
                                                                "БИК должен состоять из 9 цифр"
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
                                        disabled={blockingFiled}
                                        label={
                                            <p className="FormSupplierComponent__subtitle">
                                                Должность
                                            </p>
                                        }
                                        colProps={{ md: 10, xl: 6 }}
                                        name="positionManager"
                                        rules={[
                                            {
                                                required: REQUIRED_FIELDS_USER,
                                                message:
                                                    "Поле обязательно для заполнения",
                                            },
                                        ]}
                                    />
                                    <ProFormText
                                        disabled={blockingFiled}
                                        label={
                                            <p className="FormSupplierComponent__subtitle">
                                                ФИО (полностью)
                                            </p>
                                        }
                                        colProps={{ md: 13, xl: 9 }}
                                        name="fioManager"
                                        rules={[
                                            {
                                                required: REQUIRED_FIELDS_USER,
                                                message:
                                                    "Поле обязательно для заполнения",
                                            },
                                        ]}
                                    />
                                    <ProFormText
                                        disabled={blockingFiled}
                                        label={
                                            <p className="FormSupplierComponent__subtitle">
                                                Действует на основании
                                            </p>
                                        }
                                        colProps={{ md: 13, xl: 9 }}
                                        name="documentManager"
                                        rules={[
                                            {
                                                required: REQUIRED_FIELDS_USER,
                                                message:
                                                    "Поле обязательно для заполнения",
                                            },
                                        ]}
                                    />
                                </ProFormGroup>
                                <ProFormText
                                    disabled={blockingFiled}
                                    label={
                                        <p className="FormSupplierComponent__subtitle">
                                            ФИО Главного бухгалтера (полностью)
                                        </p>
                                    }
                                    name="fioChiefAccountant"
                                    rules={[
                                        {
                                            required: REQUIRED_FIELDS_USER,
                                            message:
                                                "Поле обязательно для заполнения",
                                        },
                                    ]}
                                />
                                <p className="FormSupplierComponent__subtitle FormSupplierComponent__subtitle_italic">
                                    Лицо уполномоченное на подписание договоров
                                    (заполняется в случае если подписывать
                                    Договор будет не Руководитель организации):
                                </p>
                                <ProFormGroup>
                                    <ProFormText
                                        disabled={blockingFiled}
                                        label={
                                            <p className="FormSupplierComponent__subtitle">
                                                Должность
                                            </p>
                                        }
                                        colProps={{ md: 9, xl: 6 }}
                                        dependencies={[
                                            "fioViceManager",
                                            "documentViceManager",
                                            "dateBeginDover",
                                        ]}
                                        rules={[
                                            ({ getFieldValue }) => ({
                                                validator(_, value) {
                                                    const fioViceManager =
                                                        getFieldValue(
                                                            "fioViceManager"
                                                        )
                                                    const documentViceManager =
                                                        getFieldValue(
                                                            "documentViceManager"
                                                        )
                                                    const dateBeginDover =
                                                        getFieldValue(
                                                            "dateBeginDover"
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
                                                        (!value &&
                                                            fioViceManager) ||
                                                        (!value &&
                                                            documentViceManager) ||
                                                        (!value &&
                                                            dateBeginDover)
                                                    ) {
                                                        return Promise.reject(
                                                            new Error(
                                                                "Обязателен при заполнении других полей"
                                                            )
                                                        )
                                                    }
                                                    return Promise.resolve()
                                                },
                                            }),
                                        ]}
                                        name="positionViceManager"
                                    />
                                    <ProFormText
                                        disabled={blockingFiled}
                                        label={
                                            <p className="FormSupplierComponent__subtitle">
                                                ФИО (полностью)
                                            </p>
                                        }
                                        colProps={{ md: 11, xl: 8 }}
                                        dependencies={[
                                            "positionViceManager",
                                            "documentViceManager",
                                            "dateBeginDover",
                                        ]}
                                        rules={[
                                            ({ getFieldValue }) => ({
                                                validator(_, value) {
                                                    const positionViceManager =
                                                        getFieldValue(
                                                            "positionViceManager"
                                                        )
                                                    const documentViceManager =
                                                        getFieldValue(
                                                            "documentViceManager"
                                                        )
                                                    const dateBeginDover =
                                                        getFieldValue(
                                                            "dateBeginDover"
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
                                                        (!value &&
                                                            dateBeginDover)
                                                    ) {
                                                        return Promise.reject(
                                                            new Error(
                                                                "Обязателен при заполнении других полей"
                                                            )
                                                        )
                                                    }
                                                    return Promise.resolve()
                                                },
                                            }),
                                        ]}
                                        name="fioViceManager"
                                    />
                                    <ProFormText
                                        disabled={blockingFiled}
                                        label={
                                            <p className="FormSupplierComponent__subtitle">
                                                Действует на основании
                                            </p>
                                        }
                                        colProps={{ md: 9, xl: 6 }}
                                        dependencies={[
                                            "positionViceManager",
                                            "fioViceManager",
                                            "dateBeginDover",
                                        ]}
                                        rules={[
                                            ({ getFieldValue }) => ({
                                                validator(_, value) {
                                                    const positionViceManager =
                                                        getFieldValue(
                                                            "positionViceManager"
                                                        )
                                                    const fioViceManager =
                                                        getFieldValue(
                                                            "fioViceManager"
                                                        )
                                                    const dateBeginDover =
                                                        getFieldValue(
                                                            "dateBeginDover"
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
                                                        (!value &&
                                                            fioViceManager) ||
                                                        (!value &&
                                                            dateBeginDover)
                                                    ) {
                                                        return Promise.reject(
                                                            new Error(
                                                                "Обязателен при заполнении других полей"
                                                            )
                                                        )
                                                    }
                                                    return Promise.resolve()
                                                },
                                            }),
                                        ]}
                                        name="documentViceManager"
                                    />
                                    <ProFormDatePicker
                                        disabled={blockingFiled}
                                        label={
                                            <p className="FormSupplierComponent__subtitle">
                                                от
                                            </p>
                                        }
                                        name="dateBeginDover"
                                        colProps={{ md: 7, xl: 4 }}
                                        fieldProps={{
                                            format: DateFormat.toStringDDDot,
                                        }}
                                        dependencies={[
                                            "positionViceManager",
                                            "fioViceManager",
                                            "documentViceManager",
                                        ]}
                                        rules={[
                                            ({ getFieldValue }: any) => ({
                                                validator(_: any, value: any) {
                                                    const positionViceManager =
                                                        getFieldValue(
                                                            "positionViceManager"
                                                        )
                                                    const fioViceManager =
                                                        getFieldValue(
                                                            "fioViceManager"
                                                        )
                                                    const documentViceManager =
                                                        getFieldValue(
                                                            "documentViceManager"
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
                                                        (!value &&
                                                            fioViceManager) ||
                                                        (!value &&
                                                            documentViceManager)
                                                    ) {
                                                        return Promise.reject(
                                                            new Error(
                                                                "Обязателен при заполнении других полей"
                                                            )
                                                        )
                                                    }
                                                    return Promise.resolve()
                                                },
                                            }),
                                        ]}
                                    />
                                </ProFormGroup>
                                <ProFormList
                                    name="employees"
                                    creatorButtonProps={false}
                                    deleteIconProps={false}
                                    copyIconProps={false}
                                >
                                    {(f, index) => {
                                        const employee =
                                            contactListResponse?.data[index]
                                        const isGroupRequired =
                                            employee?.required

                                        return (
                                            <div>
                                                <ProFormGroup size="small">
                                                    <ProFormText
                                                        name="code"
                                                        hidden
                                                    />

                                                    <ProFormText
                                                        disabled={blockingFiled}
                                                        label={
                                                            <p className="FormSupplierComponent__subtitle">
                                                                Роль
                                                            </p>
                                                        }
                                                        colProps={{ md: 3 }}
                                                        name="post"
                                                        style={{
                                                            margin: "0px",
                                                        }}
                                                        readonly
                                                    >
                                                        <p className="FormSupplierComponent__subtitle">
                                                            {employee?.value}
                                                            <span
                                                                style={{
                                                                    color: "red",
                                                                }}
                                                            >{`${
                                                                isGroupRequired
                                                                    ? "*"
                                                                    : ""
                                                            }`}</span>
                                                        </p>
                                                        {/* <Typography.Text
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
                                                  </Typography.Text> */}
                                                    </ProFormText>
                                                    <ProFormText
                                                        disabled={blockingFiled}
                                                        label={
                                                            <p className="FormSupplierComponent__subtitle">
                                                                Должность
                                                            </p>
                                                        }
                                                        colProps={{
                                                            flex: "auto",
                                                        }}
                                                        name="job"
                                                        dependencies={[
                                                            [
                                                                "employees",
                                                                index,
                                                                "fio",
                                                            ],
                                                            [
                                                                "employees",
                                                                index,
                                                                "phone",
                                                            ],
                                                            [
                                                                "employees",
                                                                index,
                                                                "email",
                                                            ],
                                                        ]}
                                                        rules={[
                                                            {
                                                                required:
                                                                    isGroupRequired,
                                                                message:
                                                                    "Поле обязательно для заполнения",
                                                            },
                                                            ({
                                                                getFieldValue,
                                                            }) => ({
                                                                validator(
                                                                    _,
                                                                    value
                                                                ) {
                                                                    const fio =
                                                                        getFieldValue(
                                                                            [
                                                                                "employees",
                                                                                index,
                                                                                "fio",
                                                                            ]
                                                                        )
                                                                    const phone =
                                                                        getFieldValue(
                                                                            [
                                                                                "employees",
                                                                                index,
                                                                                "phone",
                                                                            ]
                                                                        )
                                                                    const email =
                                                                        getFieldValue(
                                                                            [
                                                                                "employees",
                                                                                index,
                                                                                "email",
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
                                                                                "Обязателен при заполнении других полей"
                                                                            )
                                                                        )
                                                                    }
                                                                    return Promise.resolve()
                                                                },
                                                            }),
                                                        ]}
                                                    />
                                                    <ProFormText
                                                        disabled={blockingFiled}
                                                        label={
                                                            <p className="FormSupplierComponent__subtitle">
                                                                ФИО
                                                            </p>
                                                        }
                                                        colProps={{
                                                            flex: "auto",
                                                        }}
                                                        name="fio"
                                                        dependencies={[
                                                            [
                                                                "employees",
                                                                index,
                                                                "job",
                                                            ],
                                                            [
                                                                "employees",
                                                                index,
                                                                "phone",
                                                            ],
                                                            [
                                                                "employees",
                                                                index,
                                                                "email",
                                                            ],
                                                        ]}
                                                        rules={[
                                                            {
                                                                required:
                                                                    isGroupRequired,
                                                                message:
                                                                    "Поле обязательно для заполнения",
                                                            },
                                                            ({
                                                                getFieldValue,
                                                            }) => ({
                                                                validator(
                                                                    _,
                                                                    value
                                                                ) {
                                                                    const job =
                                                                        getFieldValue(
                                                                            [
                                                                                "employees",
                                                                                index,
                                                                                "job",
                                                                            ]
                                                                        )
                                                                    const phone =
                                                                        getFieldValue(
                                                                            [
                                                                                "employees",
                                                                                index,
                                                                                "phone",
                                                                            ]
                                                                        )
                                                                    const email =
                                                                        getFieldValue(
                                                                            [
                                                                                "employees",
                                                                                index,
                                                                                "email",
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
                                                                                "Обязателен при заполнении других полей"
                                                                            )
                                                                        )
                                                                    }
                                                                    return Promise.resolve()
                                                                },
                                                            }),
                                                        ]}
                                                    />
                                                    <ProFormText
                                                        disabled={blockingFiled}
                                                        label={
                                                            <p className="FormSupplierComponent__subtitle">
                                                                Телефон
                                                            </p>
                                                        }
                                                        colProps={{
                                                            flex: "auto",
                                                        }}
                                                        name="phone"
                                                        dependencies={[
                                                            [
                                                                "employees",
                                                                index,
                                                                "job",
                                                            ],
                                                            [
                                                                "employees",
                                                                index,
                                                                "fio",
                                                            ],
                                                            [
                                                                "employees",
                                                                index,
                                                                "email",
                                                            ],
                                                        ]}
                                                        rules={[
                                                            {
                                                                required:
                                                                    isGroupRequired,
                                                                message:
                                                                    "Введите номер телефона",
                                                            },
                                                            {
                                                                pattern:
                                                                    /^\d{10}/,
                                                                message:
                                                                    "Номер телефон должен состоять из 10 цифр (без +7)",
                                                            },
                                                            ({
                                                                getFieldValue,
                                                            }) => ({
                                                                validator(
                                                                    _,
                                                                    value
                                                                ) {
                                                                    const job =
                                                                        getFieldValue(
                                                                            [
                                                                                "employees",
                                                                                index,
                                                                                "job",
                                                                            ]
                                                                        )
                                                                    const fio =
                                                                        getFieldValue(
                                                                            [
                                                                                "employees",
                                                                                index,
                                                                                "fio",
                                                                            ]
                                                                        )
                                                                    const email =
                                                                        getFieldValue(
                                                                            [
                                                                                "employees",
                                                                                index,
                                                                                "email",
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
                                                                                "Обязателен при заполнении других полей"
                                                                            )
                                                                        )
                                                                    }
                                                                    const numericValue =
                                                                        value.replace(
                                                                            /\D/g,
                                                                            ""
                                                                        )
                                                                    if (
                                                                        numericValue.length >
                                                                        10
                                                                    ) {
                                                                        return Promise.reject(
                                                                            new Error(
                                                                                "Номер телефон должен состоять из 10 цифр (без +7)"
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
                                                        disabled={blockingFiled}
                                                        label={
                                                            <p className="FormSupplierComponent__subtitle">
                                                                Эл.адрес
                                                            </p>
                                                        }
                                                        colProps={{
                                                            flex: "auto",
                                                        }}
                                                        name="email"
                                                        dependencies={[
                                                            [
                                                                "employees",
                                                                index,
                                                                "job",
                                                            ],
                                                            [
                                                                "employees",
                                                                index,
                                                                "fio",
                                                            ],
                                                            [
                                                                "employees",
                                                                index,
                                                                "phone",
                                                            ],
                                                        ]}
                                                        rules={[
                                                            {
                                                                required:
                                                                    isGroupRequired,
                                                                message:
                                                                    "Поле обязательно для заполнения",
                                                            },
                                                            {
                                                                type: "email",
                                                                message:
                                                                    "Пожалуйста, введите корректный E-mail!",
                                                            },
                                                            ({
                                                                getFieldValue,
                                                            }) => ({
                                                                validator(
                                                                    _,
                                                                    value
                                                                ) {
                                                                    const job =
                                                                        getFieldValue(
                                                                            [
                                                                                "employees",
                                                                                index,
                                                                                "job",
                                                                            ]
                                                                        )
                                                                    const phone =
                                                                        getFieldValue(
                                                                            [
                                                                                "employees",
                                                                                index,
                                                                                "phone",
                                                                            ]
                                                                        )
                                                                    const fio =
                                                                        getFieldValue(
                                                                            [
                                                                                "employees",
                                                                                index,
                                                                                "fio",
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
                                                                                "Обязателен при заполнении других полей"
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
                                    disabled={blockingFiled}
                                    label={
                                        <p className="FormSupplierComponent__subtitle">
                                            Наличие алкогольной лицензии
                                        </p>
                                    }
                                    name="alcoIs"
                                    rules={[
                                        {
                                            required: REQUIRED_FIELDS_USER,
                                            message:
                                                "Поле обязательно для заполнения",
                                        },
                                    ]}
                                    colProps={{ md: 12, xl: 8 }}
                                    options={YES_NO_VALUES}
                                />
                                <ProFormDependency name={["alcoIs"]}>
                                    {({ alcoIs }) =>
                                        alcoIs ? (
                                            <>
                                                <ProFormGroup>
                                                    <ProFormText
                                                        disabled={blockingFiled}
                                                        label={
                                                            <p className="FormSupplierComponent__subtitle">
                                                                Серия
                                                            </p>
                                                        }
                                                        name="alcoLicensingSeries"
                                                        colProps={{
                                                            md: 12,
                                                            xl: 8,
                                                        }}
                                                        rules={[
                                                            {
                                                                required:
                                                                    REQUIRED_FIELDS_USER,
                                                                message:
                                                                    "Поле обязательно для заполнения",
                                                                max: 8,
                                                            },
                                                        ]}
                                                    />

                                                    <ProFormText
                                                        disabled={blockingFiled}
                                                        label={
                                                            <p className="FormSupplierComponent__subtitle">
                                                                Номер
                                                            </p>
                                                        }
                                                        name={
                                                            "alcoLicensingNumber"
                                                        }
                                                        colProps={{
                                                            md: 12,
                                                            xl: 8,
                                                        }}
                                                        rules={[
                                                            {
                                                                required:
                                                                    REQUIRED_FIELDS_USER,
                                                                message:
                                                                    "Поле обязательно для заполнения",
                                                                max: 12,
                                                            },
                                                        ]}
                                                    />
                                                </ProFormGroup>
                                                <ProFormGroup>
                                                    <ProFormText
                                                        disabled={blockingFiled}
                                                        label={
                                                            <p className="FormSupplierComponent__subtitle">
                                                                Лицензионный
                                                                орган
                                                            </p>
                                                        }
                                                        name="alcoLicensingAuth"
                                                        colProps={{
                                                            md: 18,
                                                            xl: 12,
                                                        }}
                                                        rules={[
                                                            {
                                                                required:
                                                                    REQUIRED_FIELDS_USER,
                                                                message:
                                                                    "Поле обязательно для заполнения",
                                                            },
                                                        ]}
                                                    />
                                                    <ProFormDateRangePicker
                                                        disabled={blockingFiled}
                                                        label={
                                                            <p className="FormSupplierComponent__subtitle">
                                                                Период действия
                                                            </p>
                                                        }
                                                        fieldProps={{
                                                            format: DateFormat.toStringDDDot,
                                                        }}
                                                        name="alcoDateRange"
                                                        colProps={{
                                                            md: 18,
                                                            xl: 12,
                                                        }}
                                                        rules={[
                                                            {
                                                                required:
                                                                    REQUIRED_FIELDS_USER,
                                                                message:
                                                                    "Поле обязательно для заполнения",
                                                            },
                                                        ]}
                                                    />
                                                </ProFormGroup>
                                                <p className="FormSupplierComponent__subtitle FormSupplierComponent__subtitle_italic">
                                                    Обособленные подразделения
                                                    (Перечислить обособленные
                                                    подразделения, указанные в
                                                    лицензии на продажу
                                                    алкогольной продукции)
                                                </p>
                                                <ProFormList
                                                    name="alcoTable"
                                                    min={1}
                                                    creatorButtonProps={
                                                        blockingFiled
                                                            ? false
                                                            : {
                                                                  creatorButtonText:
                                                                      "Добавить строку",
                                                              }
                                                    }
                                                    deleteIconProps={
                                                        blockingFiled
                                                            ? false
                                                            : {
                                                                  tooltipText:
                                                                      "Удалить строку",
                                                              }
                                                    }
                                                    copyIconProps={
                                                        blockingFiled
                                                            ? false
                                                            : {
                                                                  tooltipText:
                                                                      "Копировать строку",
                                                              }
                                                    }

                                                    // copyIconProps={false}
                                                >
                                                    <ProFormGroup>
                                                        <ProFormText
                                                            disabled={
                                                                blockingFiled
                                                            }
                                                            label="Адрес"
                                                            colProps={{
                                                                md: 16,
                                                                xl: 12,
                                                            }}
                                                            placeholder="Индекс, город, улица, дом, корпус или строение, номер офиса или квартиры"
                                                            name="adr"
                                                            rules={[
                                                                {
                                                                    required:
                                                                        REQUIRED_FIELDS_USER,
                                                                    message:
                                                                        "Поле обязательно для заполнения",
                                                                },
                                                            ]}
                                                        />
                                                        <ProFormText
                                                            disabled={
                                                                blockingFiled
                                                            }
                                                            label="КПП ОП"
                                                            colProps={{
                                                                md: 10,
                                                                xl: 6,
                                                            }}
                                                            placeholder="_ _ _ _ _ _ _ _ _ (9 цифр)"
                                                            name="kpp"
                                                            rules={[
                                                                {
                                                                    required:
                                                                        REQUIRED_FIELDS_USER,
                                                                    message:
                                                                        "Поле обязательно для заполнения",
                                                                    max: 9,
                                                                },
                                                            ]}
                                                        />
                                                        <ProFormText
                                                            disabled={
                                                                blockingFiled
                                                            }
                                                            label="Площадь"
                                                            colProps={{
                                                                md: 10,
                                                                xl: 6,
                                                            }}
                                                            placeholder="Например, 10,1 кв.м."
                                                            name="square"
                                                            rules={[
                                                                {
                                                                    required:
                                                                        REQUIRED_FIELDS_USER,
                                                                    message:
                                                                        "Поле обязательно для заполнения",
                                                                },
                                                            ]}
                                                        />
                                                    </ProFormGroup>
                                                </ProFormList>
                                            </>
                                        ) : (
                                            <></>
                                        )
                                    }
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
                                    name="waresGroups"
                                    min={1}
                                    creatorButtonProps={
                                        blockingFiled
                                            ? false
                                            : {
                                                  creatorButtonText:
                                                      "Добавить строку",
                                              }
                                    }
                                    deleteIconProps={
                                        blockingFiled
                                            ? false
                                            : {
                                                  tooltipText: "Удалить строку",
                                              }
                                    }
                                    copyIconProps={
                                        blockingFiled
                                            ? false
                                            : {
                                                  tooltipText:
                                                      "Копировать строку",
                                              }
                                    }
                                    // copyIconProps={false}
                                    rules={[
                                        {
                                            validator: async (
                                                _,
                                                waresGroups
                                            ) => {
                                                const hasPriority =
                                                    waresGroups?.some(
                                                        (item: any) =>
                                                            item.priority ===
                                                            true
                                                    )
                                                if (!hasPriority) {
                                                    throw new Error(
                                                        "Необходимо выбрать одну группу товаров как приоритетную"
                                                    )
                                                }
                                            },
                                        },
                                    ]}
                                >
                                    {(f, index) => (
                                        <ProFormGroup size="small">
                                            <ProFormSelect
                                                disabled={blockingFiled}
                                                label={
                                                    <p className="FormSupplierComponent__subtitle">
                                                        Направление
                                                    </p>
                                                }
                                                colProps={{ flex: "auto" }}
                                                name="waresFood"
                                                rules={[
                                                    {
                                                        required:
                                                            REQUIRED_FIELDS_USER,
                                                        message:
                                                            "Поле обязательно для заполнения",
                                                    },
                                                ]}
                                                options={
                                                    waresGroupsResponse?.waresType
                                                }
                                                onChange={() =>
                                                    handleWaresFoodChange(index)
                                                }
                                            />
                                            <ProFormDependency
                                                name={["waresFood"]}
                                            >
                                                {(depValues) => (
                                                    <ProFormSelect
                                                        disabled={blockingFiled}
                                                        label={
                                                            <p className="FormSupplierComponent__subtitle">
                                                                Группа
                                                            </p>
                                                        }
                                                        colProps={{
                                                            flex: "auto",
                                                        }}
                                                        name="groupType"
                                                        rules={[
                                                            {
                                                                required:
                                                                    REQUIRED_FIELDS_USER,
                                                                message:
                                                                    "Поле обязательно для заполнения",
                                                            },
                                                        ]}
                                                        options={getWaresGroupUniqueData(
                                                            waresGroupsResponse?.data.filter(
                                                                (d) =>
                                                                    d.waresType ===
                                                                    depValues.waresFood
                                                            ),
                                                            "groupTypeId",
                                                            "groupTypeName"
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
                                                name={[
                                                    "waresFood",
                                                    "groupType",
                                                ]}
                                            >
                                                {(depValues) => (
                                                    <ProFormSelect
                                                        disabled={blockingFiled}
                                                        label={
                                                            <p className="FormSupplierComponent__subtitle">
                                                                Сегменты
                                                            </p>
                                                        }
                                                        colProps={{
                                                            flex: "auto",
                                                        }}
                                                        name="segmentType"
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
                                                                    REQUIRED_FIELDS_USER,
                                                                message:
                                                                    "Поле обязательно для заполнения",
                                                            },
                                                        ]}
                                                    />
                                                )}
                                            </ProFormDependency>
                                            <ProFormCheckbox
                                                disabled={blockingFiled}
                                                label={
                                                    <p className="FormSupplierComponent__subtitle">
                                                        Приоритетный
                                                    </p>
                                                }
                                                name={["priority"]}
                                                rules={[
                                                    {
                                                        required:
                                                            props.requiredPriority,
                                                        message:
                                                            "Необходимо выбрать одну группу товаров как приоритетную",
                                                    },
                                                ]}
                                                colProps={{ flex: "auto" }}
                                                fieldProps={{
                                                    onChange: (e) =>
                                                        handlePriorityChange(
                                                            e,
                                                            index
                                                        ),
                                                }}
                                                tooltip="Приоритетная группа в коммерческом предложении. По ней будет определяться основной согласователь КП"
                                            />

                                            <ProFormText
                                                disabled={blockingFiled}
                                                label={
                                                    <p className="FormSupplierComponent__subtitle">
                                                        Торговые марки
                                                    </p>
                                                }
                                                colProps={{ flex: "auto" }}
                                                name="brands"
                                            />
                                            <ProFormSelect
                                                disabled={blockingFiled}
                                                label={
                                                    <p className="FormSupplierComponent__subtitle">
                                                        Статус в отношении
                                                        категории или ТМ
                                                    </p>
                                                }
                                                colProps={{ flex: "auto" }}
                                                name="status"
                                                rules={[
                                                    {
                                                        required:
                                                            REQUIRED_FIELDS_USER,
                                                        message:
                                                            "Поле обязательно для заполнения",
                                                    },
                                                ]}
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
                            <ProFormDependency name={["waresGroups"]}>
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
                                            disabled={blockingFiled}
                                            //   label={
                                            //       <Space>
                                            //           GUID (хозяйствующего субъекта, а
                                            //           не площадки) поставщика в базе
                                            //           Меркурий (обязателен для некоторых
                                            //           групп товаров)
                                            //           <Link
                                            //               href={
                                            //                   'https://cerberus.vetrf.ru/cerberus/hs/'
                                            //               }
                                            //               target="_blank"
                                            //           >
                                            //               Цербер
                                            //           </Link>
                                            //       </Space>
                                            //   }
                                            label={
                                                <p className="FormSupplierComponent__subtitle">
                                                    GUID (хозяйствующего
                                                    субъекта, а не площадки)
                                                    поставщика в базе Меркурий
                                                    (обязателен для некоторых
                                                    групп товаров)
                                                    <Link
                                                        href="https://cerberus.vetrf.ru/cerberus/hs/"
                                                        target="_blank"
                                                    >
                                                        Цербер
                                                    </Link>
                                                </p>
                                            }
                                            name="mercuryGuid"
                                            rules={[
                                                {
                                                    required:
                                                        REQUIRED_FIELDS_USER,
                                                    message:
                                                        "Поле обязательно для заполнения",
                                                },
                                            ]}
                                        />
                                    ) : (
                                        <></>
                                    )
                                }}
                            </ProFormDependency>

                            <ProFormSelect
                                disabled={blockingFiled}
                                mode="multiple"
                                label={
                                    <p className="FormSupplierComponent__subtitle">
                                        Формат торговой сети для поставок
                                        (суперсторы Самбери, супермаркеты
                                        "Самбери", "Еврофреш", дискаунтеры
                                        "Ценохит", "Близкий", минимаркеты
                                        "Раз-Два".)
                                    </p>
                                }
                                name="format"
                                rules={[
                                    {
                                        required: REQUIRED_FIELDS_USER,
                                        message:
                                            "Поле обязательно для заполнения",
                                    },
                                ]}
                                options={formatsResponse?.data}
                            />

                            <ProFormSelect
                                disabled={blockingFiled}
                                label={
                                    <p className="FormSupplierComponent__subtitle">
                                        Возможность производства товаров под
                                        Собственной торговой маркой (СТМ)
                                    </p>
                                }
                                colProps={{ md: 18, xl: 12 }}
                                name="stm"
                                rules={[
                                    {
                                        required: REQUIRED_FIELDS_USER,
                                        message:
                                            "Поле обязательно для заполнения",
                                    },
                                ]}
                                options={YES_NO_VALUES}
                            />

                            <ProFormSelect
                                disabled={blockingFiled}
                                label={
                                    <p className="FormSupplierComponent__subtitle">
                                        Вид коммерческого предложения * (Статус
                                        договора)
                                    </p>
                                }
                                colProps={{ md: 18, xl: 12 }}
                                name="commercialOffer"
                                rules={[
                                    {
                                        required: REQUIRED_FIELDS_USER,
                                        message:
                                            "Поле обязательно для заполнения",
                                    },
                                ]}
                                options={
                                    commercialOfferTypesResponse?.data
                                        ? commercialOfferTypesResponse?.data
                                        : []
                                }
                            />

                            <ProFormSelect
                                disabled={blockingFiled}
                                label={
                                    <p className="FormSupplierComponent__subtitle">
                                        Возможность электронного обмена
                                        документами в системе EDI
                                    </p>
                                }
                                name="edi"
                                rules={[
                                    {
                                        required: REQUIRED_FIELDS_USER,
                                        message:
                                            "Поле обязательно для заполнения",
                                    },
                                ]}
                                options={YES_NO_VALUES}
                            />

                            <ProFormSelect
                                disabled={blockingFiled}
                                label={
                                    <p className="FormSupplierComponent__subtitle">
                                        Подтверждаю возможность работы с
                                        юридически значимыми документами по ЭДО
                                    </p>
                                }
                                name="edo"
                                rules={[
                                    {
                                        required: REQUIRED_FIELDS_USER,
                                        message:
                                            "Поле обязательно для заполнения",
                                    },
                                    {
                                        validator: (_, value) => {
                                            const isListEmpty =
                                                props
                                                    .diadocCounteragentsResponse
                                                    ?.length === 0
                                            // если спиок ЭДО пуст и выбран, что есть ЭДО
                                            if (isListEmpty && value === 1) {
                                                return Promise.reject(
                                                    new Error(
                                                        "Отсуствует возможность электронного документооборота. Снимите галочку, для заполнения анкеты"
                                                    )
                                                )
                                            }
                                            return Promise.resolve()
                                        },
                                    },
                                ]}
                                options={YES_NO_VALUES}
                            />

                            <ProFormDependency name={["edo", "inn"]}>
                                {({ edo, inn }) => {
                                    if (!edo) {
                                        return null
                                    }
                                    return (
                                        <>
                                            <ProFormSelect
                                                disabled={blockingFiled}
                                                label={
                                                    <div className="FormSupplierComponent__flex-sb">
                                                        <p className="FormSupplierComponent__subtitle">
                                                            Выберите провайдера
                                                            и ваш ID в системе
                                                            ЭДО
                                                        </p>
                                                        <BaseButton
                                                            text="Обновить данные"
                                                            type="button"
                                                            width={145}
                                                            onClick={() => {
                                                                if (inn) {
                                                                    props.diadocCounteragentsFetch(
                                                                        inn
                                                                    )
                                                                } else {
                                                                    openNotification(
                                                                        "info",
                                                                        "ИНН",
                                                                        "Заполните поле ИНН"
                                                                    )
                                                                }
                                                                // очищаем ранее выбранное значение
                                                                props.formMapRef.current[0].current.setFieldValue(
                                                                    "diadocCounteragents"
                                                                )
                                                            }}
                                                        />
                                                    </div>
                                                }
                                                name="diadocCounteragents"
                                                rules={[
                                                    {
                                                        required:
                                                            REQUIRED_FIELDS_USER,
                                                        message:
                                                            "Поле обязательно для заполнения",
                                                    },
                                                    {
                                                        validator: async (
                                                            _,
                                                            value
                                                        ) => {
                                                            console.log(
                                                                value,
                                                                _
                                                            )
                                                            const selected =
                                                                props.diadocCounteragentsResponse?.find(
                                                                    (item) => {
                                                                        return (
                                                                            item.boxId ===
                                                                            value
                                                                        )
                                                                    }
                                                                )
                                                            if (
                                                                selected?.error
                                                            ) {
                                                                throw new Error(
                                                                    selected?.message
                                                                        ? selected?.message
                                                                        : "Ошибка выбора провайдера"
                                                                )
                                                            }
                                                            return Promise.resolve()
                                                        },
                                                    },
                                                ]}
                                                options={props.diadocCounteragentsResponse?.map(
                                                    (conteragent) => ({
                                                        value: conteragent.boxId,
                                                        label: `${conteragent.title} / ${conteragent.fnsParticipantId}`,
                                                        key: `${conteragent.boxId}-${conteragent.fnsParticipantId}`,
                                                    })
                                                )}
                                            />
                                        </>
                                    )
                                }}
                            </ProFormDependency>

                            <ProFormSelect
                                disabled={blockingFiled}
                                label={
                                    <p className="FormSupplierComponent__subtitle">
                                        Наличие возможности печати маркировочных
                                        ярлыков с указанием штрих-кодов
                                    </p>
                                }
                                name="barcodePossibility"
                                rules={[
                                    {
                                        required: REQUIRED_FIELDS_USER,
                                        message:
                                            "Поле обязательно для заполнения",
                                    },
                                ]}
                                options={YES_NO_VALUES}
                            />

                            <ProFormCheckbox
                                disabled={blockingFiled}
                                name="personalAgree"
                                rules={[
                                    {
                                        required: REQUIRED_FIELDS_USER,
                                        message:
                                            "Поле обязательно для заполнения",
                                    },
                                ]}
                            >
                                <p className="FormSupplierComponent__subtitle">
                                    Настоящим при размещении (вводе) своих
                                    персональных данных на Интернет-сайте
                                    lkp-new.samberi.com я даю свое СОГЛАСИЕ на
                                    обработку своих персональных данных,
                                    указанных в настоящей Анкете, и подтверждаю,
                                    что даю такое согласие, действуя в своей
                                    воле и в своем интересе.
                                </p>
                            </ProFormCheckbox>
                        </StepsForm.StepForm>

                        <StepsForm.StepForm
                            className="FormSupplierComponent__step"
                            name="step2"
                            title="Технические условия сотрудничества"
                            disabled={props.disabledForm}
                            scrollToFirstError
                            dateFormatter="string"
                            grid
                            initialValues={{
                                schemeTable: [{}],
                                contactOfProviderTable: [{}],
                            }}
                            onFinish={async (values) => {
                                if (blockingFiled) {
                                    return true
                                }
                                return await props.submitStepRegistration(
                                    1,
                                    false
                                )
                            }}
                            onValuesChange={(
                                _,
                                allValues: Partial<ISaveFormPostSecondStep>
                            ) => {
                                handleChangeCitiesTransportSchemes(allValues)
                            }}
                        >
                            <p className="FormSupplierComponent__subtitle FormSupplierComponent__subtitle_italic FormSupplierComponent__subtitle_fs-16">
                                Если ниже будут выбраны типовые условия
                                сотрудничества, вам будет предложено заключить
                                типовой договор поставки с возможностью его
                                подписания в ЭДО в течение 3 рабочих дней. Если
                                условия будут выбраны нетиповые или вы выберите
                                возможность составления листа разногласий к
                                договору поставки, то срок согласования может
                                составить не менее 10 рабочих дней
                            </p>
                            <ProCard
                                title="Типовая форма договора поставки Покупателя"
                                bordered
                                headerBordered
                                style={{
                                    marginBlockEnd: 24,
                                    marginBlockStart: 24,
                                }}
                            >
                                <ProFormGroup size="small">
                                    <ProFormSelect
                                        disabled={blockingFiled}
                                        label={
                                            <p className="FormSupplierComponent__subtitle">
                                                Подтвердить согласие на
                                                подписание{" "}
                                                <Link
                                                    className="FormSupplierComponent__subtitle-link"
                                                    href={returnStandardFileList()}
                                                    target="_blank"
                                                >
                                                    типовой формы договора
                                                    поставки Покупателя
                                                </Link>
                                            </p>
                                        }
                                        colProps={{ md: 18, xl: 12 }}
                                        name="signingStandardForm"
                                        rules={[
                                            {
                                                required: REQUIRED_FIELDS_USER,
                                                message:
                                                    "Поле обязательно для заполнения",
                                            },
                                        ]}
                                        options={[
                                            {
                                                value: 1,
                                                label: "Подтверждаю",
                                            },
                                            {
                                                value: 0,
                                                label: "Отказаться",
                                            },
                                        ]}
                                    />
                                </ProFormGroup>
                            </ProCard>
                            <ProCard
                                title="Предлагаемая транспортная схема поставок в города присутствия магазинов сети"
                                bordered
                                headerBordered
                                //   style={{
                                //       marginBlockEnd: 24,
                                //       marginBlockStart: 24,
                                //   }}
                            >
                                <ProFormList
                                    name="schemeTable"
                                    min={1}
                                    creatorButtonProps={
                                        blockingFiled
                                            ? false
                                            : {
                                                  creatorButtonText:
                                                      "Добавить строку",
                                              }
                                    }
                                    deleteIconProps={
                                        blockingFiled
                                            ? false
                                            : {
                                                  tooltipText: "Удалить строку",
                                              }
                                    }
                                    copyIconProps={
                                        blockingFiled
                                            ? false
                                            : {
                                                  tooltipText:
                                                      "Копировать строку",
                                              }
                                    }
                                    // copyIconProps={false}
                                >
                                    {(f, index) => (
                                        <ProFormGroup size="small">
                                            <ProFormSelect
                                                disabled={blockingFiled}
                                                label={
                                                    <p className="FormSupplierComponent__subtitle">
                                                        Куда
                                                    </p>
                                                }
                                                colProps={{ flex: "auto" }}
                                                name="where"
                                                rules={[
                                                    {
                                                        required:
                                                            REQUIRED_FIELDS_USER,
                                                        message:
                                                            "Поле обязательно для заполнения",
                                                    },
                                                ]}
                                                options={
                                                    citiesTransportSchemeResponse?.data
                                                        ? citiesTransportSchemeResponse?.data?.map(
                                                              (c) => ({
                                                                  value: c.id,
                                                                  label: c.value,
                                                                  key: `${c.id}`,
                                                              })
                                                          )
                                                        : []
                                                }
                                                // options={
                                                //     citiesResponse?.data
                                                //         ? citiesResponse?.data
                                                //               ?.filter(
                                                //                   (c) => c.presence
                                                //               )
                                                //               .map((c, index) => ({
                                                //                   value: c.id,
                                                //                   label: c.value,
                                                //                   key: `${c.id}-${index}-where`,
                                                //               }))
                                                //         : []
                                                // }
                                                placeholder={`${
                                                    REQUIRED_FIELDS_USER
                                                        ? "обязательно для заполнения"
                                                        : "не обязательно для заполнения"
                                                }`}
                                            />

                                            <ProForm.Item
                                                noStyle
                                                shouldUpdate={(
                                                    prevValues: any,
                                                    currentValues: any
                                                ) =>
                                                    prevValues?.schemeTable[
                                                        index
                                                    ]?.way !==
                                                        currentValues
                                                            .schemeTable[index]
                                                            ?.way ||
                                                    prevValues.signingStandardForm !==
                                                        currentValues.signingStandardForm
                                                }
                                            >
                                                {({ getFieldValue }: any) => (
                                                    <ProFormSelect
                                                        disabled={blockingFiled}
                                                        label={
                                                            <p className="FormSupplierComponent__subtitle">
                                                                Способ отправки
                                                                грузов
                                                            </p>
                                                        }
                                                        colProps={{
                                                            flex: "auto",
                                                        }}
                                                        name="way"
                                                        // избавляемся от onChange, потому что при проставлении ранее сохраненнлй формы, событие не вызывается (политика ant)
                                                        // onChange={(v) => props.onChangeTypicalConditions("way", v)}
                                                        {...propsTypicalConditions(
                                                            getFieldValue([
                                                                "schemeTable",
                                                                index,
                                                                "way",
                                                            ]),
                                                            methodSendingResponse?.data
                                                        )}
                                                        options={optionsDisabled(
                                                            methodSendingResponse?.data
                                                        )}
                                                        placeholder={`${
                                                            REQUIRED_FIELDS_USER
                                                                ? "обязательно для заполнения"
                                                                : "не обязательно для заполнения"
                                                        }`}
                                                        rules={[
                                                            {
                                                                required:
                                                                    REQUIRED_FIELDS_USER,
                                                                message:
                                                                    "Поле обязательно для заполнения",
                                                            },
                                                        ]}
                                                    />
                                                )}
                                            </ProForm.Item>

                                            <ProForm.Item
                                                noStyle
                                                shouldUpdate={(
                                                    prevValues: any,
                                                    currentValues: any
                                                ) =>
                                                    prevValues.schemeTable[
                                                        index
                                                    ]?.cond !==
                                                        currentValues
                                                            .schemeTable[index]
                                                            ?.cond ||
                                                    prevValues.signingStandardForm !==
                                                        currentValues.signingStandardForm
                                                }
                                            >
                                                {({ getFieldValue }: any) => (
                                                    <ProFormSelect
                                                        disabled={blockingFiled}
                                                        label={
                                                            <p className="FormSupplierComponent__subtitle">
                                                                Условия отправки
                                                                грузов
                                                            </p>
                                                        }
                                                        colProps={{
                                                            flex: "auto",
                                                        }}
                                                        name="cond"
                                                        {...propsTypicalConditions(
                                                            getFieldValue([
                                                                "schemeTable",
                                                                index,
                                                                "cond",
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
                                                            REQUIRED_FIELDS_USER
                                                                ? "обязательно для заполнения"
                                                                : "не обязательно для заполнения"
                                                        }`}
                                                        rules={[
                                                            {
                                                                required:
                                                                    REQUIRED_FIELDS_USER,
                                                                message:
                                                                    "Поле обязательно для заполнения",
                                                            },
                                                        ]}
                                                    />
                                                )}
                                            </ProForm.Item>

                                            <ProFormText
                                                disabled={blockingFiled}
                                                label={
                                                    <p className="FormSupplierComponent__subtitle">
                                                        Мин. партия отгрузки: в
                                                        руб./или в транс.ед.
                                                    </p>
                                                }
                                                colProps={{ flex: "auto" }}
                                                name="min"
                                                placeholder="Напр. 1 коробка и т.д."
                                            />
                                            <ProFormText
                                                disabled={blockingFiled}
                                                label={
                                                    <p className="FormSupplierComponent__subtitle">
                                                        % трансп. затрат от
                                                        суммы отгрузки
                                                    </p>
                                                }
                                                colProps={{ flex: "auto" }}
                                                name="percent"
                                                placeholder="если доставка за свой счет указать % собств.затрат)"
                                            />
                                            <ProFormText
                                                disabled={blockingFiled}
                                                label={
                                                    <p className="FormSupplierComponent__subtitle">
                                                        Срок транспортировки
                                                        груза, дней
                                                    </p>
                                                }
                                                colProps={{ flex: "auto" }}
                                                name="days"
                                                rules={[
                                                    {
                                                        required:
                                                            REQUIRED_FIELDS_USER,
                                                        message:
                                                            "Поле обязательно для заполнения",
                                                    },
                                                    () => ({
                                                        validator(_, value) {
                                                            if (
                                                                !/^\d+$/.test(
                                                                    value
                                                                )
                                                            ) {
                                                                return Promise.reject(
                                                                    new Error(
                                                                        "Можно указывать только цифры"
                                                                    )
                                                                )
                                                            }
                                                            if (value < 1) {
                                                                return Promise.reject(
                                                                    new Error(
                                                                        "Необходимо указать больше 0 дней"
                                                                    )
                                                                )
                                                            }
                                                            return Promise.resolve()
                                                        },
                                                    }),
                                                ]}
                                                placeholder={`${
                                                    REQUIRED_FIELDS_USER
                                                        ? "обязательно для заполнения"
                                                        : "не обязательно для заполнения"
                                                }`}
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
                                    name="contactOfProviderTable"
                                    min={1}
                                    creatorButtonProps={
                                        blockingFiled
                                            ? false
                                            : {
                                                  creatorButtonText:
                                                      "Добавить строку",
                                              }
                                    }
                                    deleteIconProps={
                                        blockingFiled
                                            ? false
                                            : {
                                                  tooltipText: "Удалить строку",
                                              }
                                    }
                                    copyIconProps={
                                        blockingFiled
                                            ? false
                                            : {
                                                  tooltipText:
                                                      "Копировать строку",
                                              }
                                    }
                                    // copyIconProps={false}
                                >
                                    <ProFormGroup size="small">
                                        <ProFormText
                                            disabled={blockingFiled}
                                            label={
                                                <p className="FormSupplierComponent__subtitle">
                                                    Производитель
                                                </p>
                                            }
                                            colProps={{ flex: "auto" }}
                                            name="producer"
                                            rules={[
                                                {
                                                    required:
                                                        REQUIRED_FIELDS_USER,
                                                    message:
                                                        "Поле обязательно для заполнения",
                                                },
                                            ]}
                                        />
                                        <ProFormSelect
                                            disabled={blockingFiled}
                                            label={
                                                <p className="FormSupplierComponent__subtitle">
                                                    Сегменты
                                                </p>
                                            }
                                            colProps={{ flex: "auto" }}
                                            name="segment"
                                            rules={[
                                                {
                                                    required:
                                                        REQUIRED_FIELDS_USER,
                                                    message:
                                                        "Поле обязательно для заполнения",
                                                },
                                            ]}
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
                                            disabled={blockingFiled}
                                            label={
                                                <p className="FormSupplierComponent__subtitle">
                                                    Города
                                                </p>
                                            }
                                            colProps={{ flex: "auto" }}
                                            name="city"
                                            rules={[
                                                {
                                                    required:
                                                        REQUIRED_FIELDS_USER,
                                                    message:
                                                        "Поле обязательно для заполнения",
                                                },
                                            ]}
                                            options={
                                                citiesTransportSchemeResponse?.data
                                                    ? citiesTransportSchemeResponse?.data?.map(
                                                          (c) => ({
                                                              value: c.id,
                                                              label: c.value,
                                                              key: `${c.id}`,
                                                          })
                                                      )
                                                    : []
                                            }
                                        />
                                        <ProFormText
                                            disabled={blockingFiled}
                                            label={
                                                <p className="FormSupplierComponent__subtitle">
                                                    ФИО, должность
                                                </p>
                                            }
                                            colProps={{ flex: "auto" }}
                                            name="fio"
                                            rules={[
                                                {
                                                    required:
                                                        REQUIRED_FIELDS_USER,
                                                    message:
                                                        "Поле обязательно для заполнения",
                                                },
                                            ]}
                                        />
                                        <ProFormText
                                            disabled={blockingFiled}
                                            label={
                                                <p className="FormSupplierComponent__subtitle">
                                                    Эл.адрес
                                                </p>
                                            }
                                            colProps={{ flex: "auto" }}
                                            name="email"
                                            rules={[
                                                {
                                                    required:
                                                        REQUIRED_FIELDS_USER,
                                                    message:
                                                        "Поле обязательно для заполнения",
                                                },
                                                {
                                                    type: "email",
                                                    message:
                                                        "Пожалуйста, ведите корректный E-mail!",
                                                },
                                            ]}
                                        />
                                        <ProFormText
                                            disabled={blockingFiled}
                                            name="phone"
                                            label={
                                                <p className="FormSupplierComponent__subtitle">
                                                    Телефон
                                                </p>
                                            }
                                            colProps={{ flex: "auto" }}
                                            rules={[
                                                {
                                                    required:
                                                        REQUIRED_FIELDS_USER,
                                                    message:
                                                        "Введите номер телефона",
                                                },
                                                {
                                                    pattern: /^\d{10}/,
                                                    message:
                                                        "Номер телефон должен состоять из 10 цифр (без +7)",
                                                },
                                                {
                                                    validator: (
                                                        _,
                                                        value: string
                                                    ) => {
                                                        const numericValue =
                                                            value.replace(
                                                                /\D/g,
                                                                ""
                                                            )
                                                        if (
                                                            numericValue.length >
                                                            10
                                                        ) {
                                                            return Promise.reject(
                                                                new Error(
                                                                    "Номер телефон должен состоять из 10 цифр (без +7)"
                                                                )
                                                            )
                                                        }
                                                        return Promise.resolve()
                                                    },
                                                },
                                            ]}
                                        />
                                        <ProFormTimePicker.RangePicker
                                            disabled={blockingFiled}
                                            label={
                                                <p className="FormSupplierComponent__subtitle">
                                                    Время работы
                                                </p>
                                            }
                                            name="timeRange"
                                            colProps={{ flex: "auto" }}
                                            rules={[
                                                {
                                                    required:
                                                        REQUIRED_FIELDS_USER,
                                                    message:
                                                        "Поле обязательно для заполнения",
                                                },
                                            ]}
                                            fieldProps={{
                                                format: "HH:mm",
                                            }}
                                            tooltip="Время для приемки заказов по часовому поясу Покупателя"
                                        />
                                    </ProFormGroup>
                                </ProFormList>
                            </ProCard>

                            <ProFormGroup size="small">
                                <ProForm.Item
                                    noStyle
                                    shouldUpdate={(
                                        prevValues: any,
                                        currentValues: any
                                    ) =>
                                        prevValues.freeDelivery !==
                                            currentValues.freeDelivery ||
                                        prevValues.signingStandardForm !==
                                            currentValues.signingStandardForm
                                    }
                                >
                                    {({ getFieldValue }: any) => (
                                        <ProFormSelect
                                            disabled={blockingFiled}
                                            label={
                                                <p className="FormSupplierComponent__subtitle">
                                                    Бесплатная доставка
                                                    поставщика до
                                                </p>
                                            }
                                            colProps={{ md: 18, xl: 12 }}
                                            name="freeDelivery"
                                            {...propsTypicalConditions(
                                                getFieldValue("freeDelivery"),
                                                freeDeliveryResponse?.data
                                            )}
                                            options={optionsDisabled(
                                                freeDeliveryResponse?.data
                                            )}
                                            rules={[
                                                {
                                                    required:
                                                        REQUIRED_FIELDS_USER,
                                                    message:
                                                        "Поле обязательно для заполнения",
                                                },
                                            ]}
                                            // options={
                                            //   freeDeliveryResponse?.data
                                            //     ? freeDeliveryResponse?.data
                                            //     : []
                                            // }
                                        />
                                    )}
                                </ProForm.Item>
                                <ProFormDependency name={["freeDelivery"]}>
                                    {({ freeDelivery }) => {
                                        const needCity =
                                            freeDeliveryResponse?.data.find(
                                                (d) => d.value === freeDelivery
                                            )?.needCity
                                        return needCity ? (
                                            <ProFormSelect
                                                disabled={blockingFiled}
                                                label={
                                                    <p className="FormSupplierComponent__subtitle">
                                                        Указать в каком городе
                                                    </p>
                                                }
                                                colProps={{ flex: "auto" }}
                                                name="deliveryCity"
                                                rules={[
                                                    {
                                                        required:
                                                            REQUIRED_FIELDS_USER,
                                                        message:
                                                            "Поле обязательно для заполнения",
                                                    },
                                                ]}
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

                            <ProFormGroup size="small">
                                <ProForm.Item
                                    noStyle
                                    shouldUpdate={(
                                        prevValues: any,
                                        currentValues: any
                                    ) =>
                                        prevValues.pallet !==
                                            currentValues.pallet ||
                                        prevValues.signingStandardForm !==
                                            currentValues.signingStandardForm
                                    }
                                >
                                    {({ getFieldValue }: any) => (
                                        <ProFormSelect
                                            disabled={blockingFiled}
                                            label={
                                                <p className="FormSupplierComponent__subtitle">
                                                    Осуществляется ли
                                                    поставщиком доставка товара
                                                    на поддонах?
                                                </p>
                                            }
                                            name="pallet"
                                            colProps={{ md: 18, xl: 12 }}
                                            {...propsTypicalConditions(
                                                getFieldValue("pallet"),
                                                YesNoValuesTypical(true)
                                            )}
                                            // options={YesNoValuesTypical(true)}
                                            options={optionsDisabled(
                                                YesNoValuesTypical(true)
                                            )}
                                            rules={[
                                                {
                                                    required:
                                                        REQUIRED_FIELDS_USER,
                                                    message:
                                                        "Поле обязательно для заполнения",
                                                },
                                            ]}
                                        />
                                    )}
                                </ProForm.Item>
                                <ProFormDependency name={["pallet"]}>
                                    {({ pallet }) =>
                                        pallet ? (
                                            <ProForm.Item
                                                noStyle
                                                shouldUpdate={(
                                                    prevValues: any,
                                                    currentValues: any
                                                ) =>
                                                    prevValues.palletsReturn !==
                                                        currentValues.palletsReturn ||
                                                    prevValues.signingStandardForm !==
                                                        currentValues.signingStandardForm
                                                }
                                            >
                                                {({ getFieldValue }: any) => (
                                                    <ProFormSelect
                                                        disabled={blockingFiled}
                                                        label={
                                                            <p className="FormSupplierComponent__subtitle">
                                                                Являются ли
                                                                поддоны
                                                                возвратной тарой
                                                            </p>
                                                        }
                                                        name="palletsReturn"
                                                        colProps={{
                                                            md: 18,
                                                            xl: 12,
                                                        }}
                                                        {...propsTypicalConditions(
                                                            getFieldValue(
                                                                "palletsReturn"
                                                            ),
                                                            YesNoValuesTypical(
                                                                false
                                                            )
                                                        )}
                                                        // options={YesNoValuesTypical(false)}
                                                        options={optionsDisabled(
                                                            YesNoValuesTypical(
                                                                false
                                                            )
                                                        )}
                                                        rules={[
                                                            {
                                                                required:
                                                                    REQUIRED_FIELDS_USER,
                                                                message:
                                                                    "Поле обязательно для заполнения",
                                                            },
                                                        ]}
                                                    />
                                                )}
                                            </ProForm.Item>
                                        ) : (
                                            <></>
                                        )
                                    }
                                </ProFormDependency>
                            </ProFormGroup>

                            <ProFormGroup size="small">
                                <ProForm.Item
                                    noStyle
                                    shouldUpdate={(
                                        prevValues: any,
                                        currentValues: any
                                    ) =>
                                        prevValues.temperature !==
                                            currentValues.temperature ||
                                        prevValues.signingStandardForm !==
                                            currentValues.signingStandardForm
                                    }
                                >
                                    {({ getFieldValue }: any) => (
                                        <ProFormSelect
                                            disabled={blockingFiled}
                                            label={
                                                <p className="FormSupplierComponent__subtitle">
                                                    Рекомендуемый температурный
                                                    режим для грузов
                                                </p>
                                            }
                                            colProps={{ md: 18, xl: 12 }}
                                            name="temperature"
                                            {...propsTypicalConditions(
                                                getFieldValue("temperature"),
                                                tempModesResponse?.data
                                            )}
                                            options={optionsDisabled(
                                                tempModesResponse?.data
                                            )}
                                            rules={[
                                                {
                                                    required:
                                                        REQUIRED_FIELDS_USER,
                                                    message:
                                                        "Поле обязательно для заполнения",
                                                },
                                            ]}
                                            // options={
                                            //   tempModesResponse?.data ? tempModesResponse?.data : []
                                            // }
                                        />
                                    )}
                                </ProForm.Item>
                                <ProFormDependency name={["temperature"]}>
                                    {({ temperature }) => {
                                        const needDetail =
                                            tempModesResponse?.data.find(
                                                (d) => d.value === temperature
                                            )?.needDetail
                                        return needDetail ? (
                                            <ProFormText
                                                disabled={blockingFiled}
                                                label={
                                                    <p className="FormSupplierComponent__subtitle">
                                                        Укажите режим хранения и
                                                        для каких видов товаров
                                                    </p>
                                                }
                                                rules={[
                                                    {
                                                        required:
                                                            REQUIRED_FIELDS_USER,
                                                        message:
                                                            "Поле обязательно для заполнения",
                                                    },
                                                ]}
                                                colProps={{ flex: "auto" }}
                                                name="temperatureDetail"
                                            />
                                        ) : (
                                            <></>
                                        )
                                    }}
                                </ProFormDependency>
                            </ProFormGroup>
                        </StepsForm.StepForm>

                        <StepsForm.StepForm
                            className="FormSupplierComponent__step FormSupplierComponent__step_three"
                            name="step3"
                            title="Коммерческие условия"
                            disabled={props.disabledForm}
                            scrollToFirstError
                            grid
                            onFinish={async (values) => {
                                if (blockingFiled) {
                                    return true
                                }
                                return await props.submitStepRegistration(
                                    2,
                                    false
                                )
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
                                        shouldUpdate={(
                                            prevValues: any,
                                            currentValues: any
                                        ) =>
                                            prevValues.deferment_of_payment !==
                                            currentValues.deferment_of_payment
                                        }
                                    >
                                        {({ getFieldValue }: any) => (
                                            <ProFormDigit
                                                disabled={blockingFiled}
                                                name="deferment_of_payment"
                                                colProps={{ md: 18, xl: 12 }}
                                                // вычисляем значения по дефолту при выборе priority
                                                {...propsRulesCommercialTermsLabel(
                                                    "deferment_of_payment"
                                                )}
                                                {...propsRulesTypicalConditions(
                                                    getFieldValue(
                                                        "deferment_of_payment"
                                                    ),
                                                    "deferment_of_payment",
                                                    "дней"
                                                )}
                                            />
                                        )}
                                    </ProForm.Item>
                                    <ProForm.Item
                                        noStyle
                                        shouldUpdate={(
                                            prevValues: any,
                                            currentValues: any
                                        ) =>
                                            prevValues.transfer_of_ownership !==
                                            currentValues.transfer_of_ownership
                                        }
                                    >
                                        {({ getFieldValue }: any) => (
                                            <ProFormSelect
                                                colProps={{ md: 18, xl: 12 }}
                                                disabled={blockingFiled}
                                                label={
                                                    <p className="FormSupplierComponent__subtitle">
                                                        Переход права
                                                        собственности
                                                    </p>
                                                }
                                                name="transfer_of_ownership"
                                                {...propsTypicalConditions(
                                                    getFieldValue(
                                                        "transfer_of_ownership"
                                                    ),
                                                    transferOfOwnershipResponse?.data
                                                )}
                                                options={
                                                    transferOfOwnershipResponse?.data
                                                        ? transferOfOwnershipResponse?.data
                                                        : []
                                                }
                                                rules={[
                                                    {
                                                        required:
                                                            REQUIRED_FIELDS_USER,
                                                        message:
                                                            "Поле обязательно для заполнения",
                                                    },
                                                ]}
                                            />
                                        )}
                                    </ProForm.Item>
                                    <ProForm.Item
                                        noStyle
                                        shouldUpdate={(
                                            prevValues: any,
                                            currentValues: any
                                        ) =>
                                            prevValues.goods !==
                                            currentValues.goods
                                        }
                                    >
                                        {({ getFieldValue }: any) => (
                                            <ProFormDigit
                                                disabled={blockingFiled}
                                                name="goods"
                                                colProps={{ md: 18, xl: 12 }}
                                                {...propsRulesCommercialTermsLabel(
                                                    "goods"
                                                )}
                                                {...propsRulesTypicalConditions(
                                                    getFieldValue("goods"),
                                                    "goods",
                                                    "%"
                                                )}
                                            />
                                        )}
                                    </ProForm.Item>
                                    <ProForm.Item
                                        noStyle
                                        shouldUpdate={(
                                            prevValues: any,
                                            currentValues: any
                                        ) =>
                                            prevValues.promo !==
                                            currentValues.promo
                                        }
                                    >
                                        {({ getFieldValue }: any) => (
                                            <ProFormDigit
                                                disabled={blockingFiled}
                                                name="promo"
                                                colProps={{ md: 18, xl: 12 }}
                                                {...propsRulesCommercialTermsLabel(
                                                    "promo"
                                                )}
                                                {...propsRulesTypicalConditions(
                                                    getFieldValue("promo"),
                                                    "promo",
                                                    "%"
                                                )}
                                            />
                                        )}
                                    </ProForm.Item>
                                    <ProForm.Item
                                        noStyle
                                        shouldUpdate={(
                                            prevValues: any,
                                            currentValues: any
                                        ) =>
                                            prevValues.service_for_orders !==
                                            currentValues.service_for_orders
                                        }
                                    >
                                        {({ getFieldValue }: any) => (
                                            <ProFormDigit
                                                disabled={blockingFiled}
                                                name="service_for_orders"
                                                colProps={{ md: 18, xl: 12 }}
                                                {...propsRulesCommercialTermsLabel(
                                                    "service_for_orders"
                                                )}
                                                {...propsRulesTypicalConditions(
                                                    getFieldValue(
                                                        "service_for_orders"
                                                    ),
                                                    "service_for_orders",
                                                    "%"
                                                )}
                                            />
                                        )}
                                    </ProForm.Item>
                                    <ProForm.Item
                                        noStyle
                                        shouldUpdate={(
                                            prevValues: any,
                                            currentValues: any
                                        ) =>
                                            prevValues.payment_premiums !==
                                            currentValues.payment_premiums
                                        }
                                    >
                                        {({ getFieldValue }: any) => (
                                            <ProFormDigit
                                                disabled={blockingFiled}
                                                name="payment_premiums"
                                                colProps={{ md: 18, xl: 12 }}
                                                {...propsRulesCommercialTermsLabel(
                                                    "payment_premiums"
                                                )}
                                                {...propsRulesTypicalConditions(
                                                    getFieldValue(
                                                        "payment_premiums"
                                                    ),
                                                    "payment_premiums",
                                                    "%"
                                                )}
                                            />
                                        )}
                                    </ProForm.Item>
                                    <ProForm.Item
                                        noStyle
                                        shouldUpdate={(
                                            prevValues: any,
                                            currentValues: any
                                        ) =>
                                            prevValues.payment_goods !==
                                            currentValues.payment_goods
                                        }
                                    >
                                        {({ getFieldValue }: any) => (
                                            <ProFormDigit
                                                disabled={blockingFiled}
                                                name="payment_goods"
                                                colProps={{ md: 18, xl: 12 }}
                                                {...propsRulesCommercialTermsLabel(
                                                    "payment_goods"
                                                )}
                                                {...propsRulesTypicalConditions(
                                                    getFieldValue(
                                                        "payment_goods"
                                                    ),
                                                    "payment_goods",
                                                    "%"
                                                )}
                                            />
                                        )}
                                    </ProForm.Item>
                                    <ProForm.Item
                                        noStyle
                                        shouldUpdate={(
                                            prevValues: any,
                                            currentValues: any
                                        ) =>
                                            prevValues.shipment_alco !==
                                            currentValues.shipment_alco
                                        }
                                    >
                                        {({ getFieldValue }: any) => (
                                            <ProFormDigit
                                                disabled={blockingFiled}
                                                name="shipment_alco"
                                                colProps={{ md: 18, xl: 12 }}
                                                {...propsRulesCommercialTermsLabel(
                                                    "shipment_alco"
                                                )}
                                                {...propsRulesTypicalConditions(
                                                    getFieldValue(
                                                        "shipment_alco"
                                                    ),
                                                    "shipment_alco",
                                                    "руб"
                                                )}
                                            />
                                        )}
                                    </ProForm.Item>
                                    <ProForm.Item
                                        noStyle
                                        shouldUpdate={(
                                            prevValues: any,
                                            currentValues: any
                                        ) =>
                                            prevValues.alco_warehouse !==
                                            currentValues.alco_warehouse
                                        }
                                    >
                                        {({ getFieldValue }: any) => (
                                            <ProFormDigit
                                                disabled={blockingFiled}
                                                name="alco_warehouse"
                                                colProps={{ md: 18, xl: 12 }}
                                                {...propsRulesCommercialTermsLabel(
                                                    "alco_warehouse"
                                                )}
                                                {...propsRulesTypicalConditions(
                                                    getFieldValue(
                                                        "alco_warehouse"
                                                    ),
                                                    "alco_warehouse",
                                                    "%"
                                                )}
                                            />
                                        )}
                                    </ProForm.Item>
                                    <ProForm.Item
                                        noStyle
                                        shouldUpdate={(
                                            prevValues: any,
                                            currentValues: any
                                        ) =>
                                            prevValues.loaded_pallet !==
                                            currentValues.loaded_pallet
                                        }
                                    >
                                        {({ getFieldValue }: any) => (
                                            <ProFormDigit
                                                disabled={blockingFiled}
                                                name="loaded_pallet"
                                                colProps={{ md: 18, xl: 12 }}
                                                {...propsRulesCommercialTermsLabel(
                                                    "loaded_pallet"
                                                )}
                                                {...propsRulesTypicalConditions(
                                                    getFieldValue(
                                                        "loaded_pallet"
                                                    ),
                                                    "loaded_pallet",
                                                    "руб"
                                                )}
                                            />
                                        )}
                                    </ProForm.Item>
                                    <ProForm.Item
                                        noStyle
                                        shouldUpdate={(
                                            prevValues: any,
                                            currentValues: any
                                        ) =>
                                            prevValues.wrong_data_supplier !==
                                            currentValues.wrong_data_supplier
                                        }
                                    >
                                        {({ getFieldValue }: any) => (
                                            <ProFormDigit
                                                disabled={blockingFiled}
                                                name="wrong_data_supplier"
                                                colProps={{ md: 18, xl: 12 }}
                                                {...propsRulesCommercialTermsLabel(
                                                    "wrong_data_supplier"
                                                )}
                                                {...propsRulesTypicalConditions(
                                                    getFieldValue(
                                                        "wrong_data_supplier"
                                                    ),
                                                    "wrong_data_supplier",
                                                    "руб"
                                                )}
                                            />
                                        )}
                                    </ProForm.Item>

                                    <ProForm.Item
                                        noStyle
                                        shouldUpdate={(
                                            prevValues: any,
                                            currentValues: any
                                        ) =>
                                            prevValues.wrong_data_goods !==
                                            currentValues.wrong_data_goods
                                        }
                                    >
                                        {({ getFieldValue }: any) => (
                                            <ProFormDigit
                                                disabled={blockingFiled}
                                                name="wrong_data_goods"
                                                colProps={{ md: 18, xl: 12 }}
                                                {...propsRulesCommercialTermsLabel(
                                                    "wrong_data_goods"
                                                )}
                                                {...propsRulesTypicalConditions(
                                                    getFieldValue(
                                                        "wrong_data_goods"
                                                    ),
                                                    "wrong_data_goods",
                                                    "руб"
                                                )}
                                            />
                                        )}
                                    </ProForm.Item>
                                    <ProForm.Item
                                        noStyle
                                        shouldUpdate={(
                                            prevValues: any,
                                            currentValues: any
                                        ) =>
                                            prevValues.forgery_goods !==
                                            currentValues.forgery_goods
                                        }
                                    >
                                        {({ getFieldValue }: any) => (
                                            <ProFormDigit
                                                disabled={blockingFiled}
                                                name="forgery_goods"
                                                colProps={{ md: 18, xl: 12 }}
                                                {...propsRulesCommercialTermsLabel(
                                                    "forgery_goods"
                                                )}
                                                {...propsRulesTypicalConditions(
                                                    getFieldValue(
                                                        "forgery_goods"
                                                    ),
                                                    "forgery_goods",
                                                    "%"
                                                )}
                                            />
                                        )}
                                    </ProForm.Item>
                                    <ProForm.Item
                                        noStyle
                                        shouldUpdate={(
                                            prevValues: any,
                                            currentValues: any
                                        ) =>
                                            prevValues.price_fixing_period !==
                                            currentValues.price_fixing_period
                                        }
                                    >
                                        {({ getFieldValue }: any) => (
                                            <ProFormDigit
                                                disabled={blockingFiled}
                                                name="price_fixing_period"
                                                colProps={{ md: 18, xl: 12 }}
                                                {...propsRulesCommercialTermsLabel(
                                                    "price_fixing_period"
                                                )}
                                                {...propsRulesTypicalConditions(
                                                    getFieldValue(
                                                        "price_fixing_period"
                                                    ),
                                                    "price_fixing_period",
                                                    "дней"
                                                )}
                                            />
                                        )}
                                    </ProForm.Item>
                                    <ProForm.Item
                                        noStyle
                                        shouldUpdate={(
                                            prevValues: any,
                                            currentValues: any
                                        ) =>
                                            prevValues.period_changes_goods !==
                                            currentValues.period_changes_goods
                                        }
                                    >
                                        {({ getFieldValue }: any) => (
                                            <ProFormDigit
                                                disabled={blockingFiled}
                                                name="period_changes_goods"
                                                colProps={{ md: 18, xl: 12 }}
                                                {...propsRulesCommercialTermsLabel(
                                                    "period_changes_goods"
                                                )}
                                                {...propsRulesTypicalConditions(
                                                    getFieldValue(
                                                        "period_changes_goods"
                                                    ),
                                                    "period_changes_goods",
                                                    "дней"
                                                )}
                                            />
                                        )}
                                    </ProForm.Item>
                                    <ProForm.Item
                                        noStyle
                                        shouldUpdate={(
                                            prevValues: any,
                                            currentValues: any
                                        ) =>
                                            prevValues.period_termination_contract !==
                                            currentValues.period_termination_contract
                                        }
                                    >
                                        {({ getFieldValue }: any) => (
                                            <ProFormDigit
                                                disabled={blockingFiled}
                                                name="period_termination_contract"
                                                colProps={{ md: 18, xl: 12 }}
                                                {...propsRulesCommercialTermsLabel(
                                                    "period_termination_contract"
                                                )}
                                                {...propsRulesTypicalConditions(
                                                    getFieldValue(
                                                        "period_termination_contract"
                                                    ),
                                                    "period_termination_contract",
                                                    "дней"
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
                            className="FormSupplierComponent__step"
                            name="step4"
                            title="Дополнительные документы"
                            disabled={props.disabledForm}
                            scrollToFirstError
                        >
                            <ProFormItem
                                label={
                                    <p className="FormSupplierComponent__subtitle">
                                        Шаблон прайс-листа
                                    </p>
                                }
                            >
                                {priceListTemplateLink ? (
                                    <Button
                                        type="link"
                                        href={priceListTemplateLink}
                                        target="_blank"
                                        rel="noreferrer"
                                        download
                                        icon={<FileExcelOutlined />}
                                        color="default"
                                        variant="outlined"
                                    >
                                        cкачать
                                    </Button>
                                ) : (
                                    <Button
                                        type="link"
                                        rel="noreferrer"
                                        icon={<FileExcelOutlined />}
                                        color="default"
                                        variant="outlined"
                                    >
                                        отсутствует файл
                                    </Button>
                                )}
                            </ProFormItem>

                            <ProCard
                                title="Добавить файлы"
                                bordered
                                headerBordered
                                className="FormSupplierComponent__download"
                            >
                                {filesResponse?.data.map((f) => (
                                    <ProFormUploadButton
                                        className="FormSupplierComponent__downloadButton"
                                        disabled={blockingFiled}
                                        key={f.code}
                                        title="Загрузить"
                                        label={
                                            <p className="FormSupplierComponent__subtitle">
                                                {f.title}
                                            </p>
                                        }
                                        name={["files", f.code]}
                                        max={1}
                                        fileList={props.returnFileList(f.code)}
                                        fieldProps={{
                                            customRequest: (
                                                options: UploadRequestOption<any>
                                            ) =>
                                                props.uploadFile(
                                                    options,
                                                    f.code
                                                ),
                                            onRemove: props.deleteFile,
                                        }}
                                        rules={[
                                            {
                                                required: f.required,
                                                message:
                                                    "Загрузите обязательный файл",
                                            },
                                        ]}
                                    />
                                ))}
                            </ProCard>
                        </StepsForm.StepForm>
                    </StepsForm>
                </Spin>

                {contextHolder}
            </div>
        )
    }
)
