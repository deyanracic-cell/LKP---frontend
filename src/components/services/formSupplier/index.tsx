/* eslint-disable */
import React, {
    Dispatch,
    FC,
    memo,
    MutableRefObject,
    SetStateAction,
    useCallback,
    useEffect,
    useMemo,
    useState,
} from "react"
import { useSelector } from "react-redux"
import { Modal, Spin } from "antd"
import {
    PageHeader,
    ProFormInstance,
    StepsForm,
} from "@ant-design/pro-components"
import { formSupplierApi } from "api/formSupplier/api"
import { Button, UploadFile } from "antd/lib"
import { ValidateStatus } from "antd/lib/form/FormItem"
import { debounce } from "lodash"
import {
    CustomValidateErrorEntity,
    IDiadocCounteragent,
    IFilePostData,
    ISaveFormPostSecondStep,
    IValueLabelTypical,
} from "api/formSupplier/types"
import { ISupplierWaresGroup } from "types"
import type { UploadRequestOption } from "rc-upload/lib/interface"
import { IRootState } from "redux/reducers/state"
import { openNotification } from "modules/common"
import { TitlePage } from "components/ui/titlePage/titlePage"
import { renameButton } from "utils/renameButtom"
import { validationRules, validationStepMessage } from "utils/validationRules"
import { NO_NUMBER } from "const/constants"
import { filterRequiredFiles, getInfoPriorityGroup } from "./helpers"
import { FormSupplierStepOne } from "./steps/stepOne"
import { FormSupplierStepTwo } from "./steps/stepTwo"
import { FormSupplierStepThree } from "./steps/stepThree"
import { FormSupplierStepFour } from "./steps/stepFour"
import { useFormSupplierData } from "./useFormSupplierData"
import { useAlcoholLicenseLogic } from "./useAlcoholLicenseLogic"
import { useBankData } from "./useBankData"
import { useBankAdditionalDetailsData } from "./useBankAdditionalDetailsData"
import "./styles.css"

export interface IFormSupplierComponentProps {
    submitStepRegistration: (
        steps: number,
        needSuccessMess: boolean
    ) => Promise<boolean>
    formId: string
    formMapRef: React.MutableRefObject<MutableRefObject<ProFormInstance>[]>
    loading: boolean
    setLoading: Dispatch<SetStateAction<boolean>>
    uploadFile: (
        options: UploadRequestOption,
        codeFile: string
    ) => Promise<void>
    deleteFile: (file: UploadFile<File>) => Promise<boolean>
    fileUploadList: IFilePostData[]
    returnFileList: (codeFile: string) => UploadFile[]
    validateAndsubmitFirstStepRegistration: (step: number) => Promise<void>
    submitForm: (values: any) => Promise<boolean>
    disabledForm: boolean
    statusName: string
    diadocCounteragentsResponse: IDiadocCounteragent[]
    diadocCounteragentsFetch: (inn: string) => void
    isLoadingDiadocCounteragents: boolean
    requiredPriority: boolean
    handlePriorityChangeRequired: (waresGroups: ISupplierWaresGroup[]) => void
    companyType: string
    setCompanyType: Dispatch<SetStateAction<string>>
}

export const FormSupplierComponent: FC<IFormSupplierComponentProps> = memo(
    (props) => {
        // eslint-disable-next-line @typescript-eslint/no-unused-vars
        const [modal, contextHolder] = Modal.useModal()
        const userState = useSelector((state: IRootState) => {
            return state.user
        })
        const [hasINN, setHasINN] = useState(false)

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

        const {
            waresGroupsResponse,
            loadingWaresGroup,
            citiesTransportSchemeResponse,
            loadingCitiesTransportScheme,
            organizationTypesResponse,
            loadingOrganizationTypes,
            organizationStatusTMResponse,
            loadingOrganizationStatusTM,
            commercialOfferTypesResponse,
            loadingCommercialOfferTypes,
            methodSendingResponse,
            loadingMethodSending,
            transferOfOwnershipResponse,
            loadingTransferOfOwnership,
            conditionsSendingResponse,
            loadingConditionsSending,
            freeDeliveryResponse,
            loadingFreeDelivery,
            tempModesResponse,
            loadingTempModes,
            citiesResponse,
            loadingCities,
            taxSystemsResponse,
            loadingTaxSystems,
            filesResponse,
            loadingFiles,
            contactListResponse,
            loadingContactList,
            commercialRulesResponse,
            loadingCommercialRules,
            formatsResponse,
            loadingFormats,
            standardFormsResponse,
            loadingStandardForms,
        } = useFormSupplierData()

        const filteredRequiredFiles = filterRequiredFiles(
            filesResponse?.data || [],
            props.companyType
        )

        const { isAlco, setIsAlco, optionsDisabledAlco } =
            useAlcoholLicenseLogic(props.formMapRef)

        const { handleBikDataFetch, loadingInfoBankData } = useBankData(
            props.formMapRef
        )

        const { handleAdditionalBikDataFetch, loadingAdditionalInfoBankData } =
            useBankAdditionalDetailsData(props.formMapRef)
        // если ранее отправлял анкету, блочим поля (null || true разрешено) (false блочим)
        const blockingFiled = useMemo(() => {
            if (questionnaireCanEdit === null || questionnaireCanEdit) {
                return false
            } else if (!questionnaireCanEdit) {
                return true
            }
        }, [questionnaireCanEdit])

        useEffect(() => {
            if (userState?.inn && !blockingFiled) {
                infoByNamePerformFetch(userState?.inn)
                setHasINN(true)
            }
        }, [userState?.inn])

        useEffect(() => {
            if (hasINN && infoByName && infoByName?.result?.length > 0) {
                const { data } = infoByName.result[0]
                const companyType = organizationTypesResponse?.data.find(
                    (t) => {
                        return t.code === data?.type
                    }
                )?.value

                props.formMapRef.current[0].current.setFieldsValue({
                    shortName: data?.name.short_with_opf,
                    fullName: data?.name.full_with_opf,
                    type: companyType,
                    inn: data?.inn,
                    kpp: data?.kpp,
                    ogrn: data?.ogrn,
                    okpo: data?.okpo,
                    jurAddr: data?.address.value,
                })
                props.setCompanyType(companyType)
                if (data?.inn) {
                    props.diadocCounteragentsFetch(data?.inn)
                }
                setHasINN(false)
            }
        }, [hasINN, infoByName])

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
            const listSegments = waresGroupsResponse?.data.find((w) => {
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

            return stadardForm?.link ? stadardForm?.link : ""
        }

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
            return {
                ...{
                    rules: [
                        validationRules.required,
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

            return options
                ? options.map((o) => {
                      return {
                          label: o.label,
                          value: o.value,
                          disabled: signingStandardForm
                              ? !o.typicalCondition
                              : false,
                      }
                  })
                : []
        }

        const isRulesCommonTypicalConditions = (
            key: string,
            value: number | undefined
        ) => {
            if (value === undefined) {
                return false
            }
            const rule = commercialRulesResponse?.data.find((r) => {
                return r.name === key
            })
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

        const handleNoNumber = (value: boolean) => {
            props.formMapRef.current[0]?.current?.setFieldsValue({
                documentManagerNumber: value ? "" : NO_NUMBER,
                dateBegin: undefined,
            })
        }
        const handleViceNoNumber = (value: boolean) => {
            props.formMapRef.current[0]?.current?.setFieldsValue({
                documentViceManagerNumber: value ? "" : NO_NUMBER,
                dateBeginDover: undefined,
            })
        }
        const handlePriorityChange = (e: any, index: number) => {
            // получаем текущее значение формы
            const values: ISupplierWaresGroup[] =
                props.formMapRef.current[0]?.current?.getFieldsValue()
                    ?.waresGroups || []

            // обновляем все элементы
            const updatedValues: ISupplierWaresGroup[] = values.map(
                (item: ISupplierWaresGroup, idx: number) => {
                    return {
                        ...item,
                        priority: idx === index ? e.target.checked : false,
                    }
                }
            )
            props.handlePriorityChangeRequired(updatedValues)

            // устанавливаем обновлённые значения в форму
            props.formMapRef.current[0]?.current?.setFieldsValue({
                waresGroups: updatedValues,
            })

            // ищем приоритетную группу
            const waresGroupPriority = updatedValues?.find((e: any) => {
                return e?.priority === true
            })

            if (waresGroupPriority) {
                // устанавливаем initialValue для deferment_of_payment
                const paymentDeferment = waresGroupsResponse?.data.find(
                    (e: any) => {
                        return e.groupId === waresGroupPriority.segmentType
                    }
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
                const rule = commercialRulesResponse?.data.find((r) => {
                    return r.name === "period_changes_goods_food"
                })
                props.formMapRef.current[2]?.current?.setFieldsValue({
                    period_changes_goods: rule ? rule.typicalConditionMin : 0,
                })
            } else if (
                waresGroupPriority?.waresFood ===
                "Непродуктовое направление (NON FOOD)"
            ) {
                const rule = commercialRulesResponse?.data.find((r) => {
                    return r.name === "period_changes_goods_non_food"
                })
                props.formMapRef.current[2]?.current?.setFieldsValue({
                    period_changes_goods: rule ? rule.typicalConditionMin : 0,
                })
            }
        }

        const isRulesTypicalConditions = (
            key: string,
            value: number | undefined
        ) => {
            if (
                ["deferment_of_payment", "period_changes_goods"].includes(key)
            ) {
                const formMapRef = props.formMapRef.current
                if (
                    formMapRef &&
                    formMapRef[0] &&
                    formMapRef[0].current &&
                    waresGroupsResponse?.data
                ) {
                    const {
                        selectedWaresGroupsResponse,
                        waresGroups,
                        waresGroupPriority,
                    } = getInfoPriorityGroup(
                        props.formMapRef.current,
                        waresGroupsResponse.data
                    )

                    if (
                        !waresGroups ||
                        waresGroups.length === 0 ||
                        Object.keys(waresGroups[0]).length === 0
                    ) {
                        return true
                    }

                    if (key === "deferment_of_payment" && value !== undefined) {
                        if (
                            selectedWaresGroupsResponse &&
                            selectedWaresGroupsResponse.paymentDeferment > value
                        ) {
                            return false
                        }
                        return true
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
            value: number | undefined,
            key: string,
            addonAfter: string
        ) => {
            const isTypical = isRulesTypicalConditions(key, value)
            return {
                ...returnPropsTypicalConditions(isTypical, value),
                ...{
                    fieldProps: {
                        addonAfter,
                    },
                },
                ...(value !== undefined && {
                    // hasFeedback: true, //<--- you can set this only to true if result is success

                    fieldProps: {
                        className: "typical-conditions",
                        addonAfter,
                    },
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
                    ...waresGroups.map((row: any, i: number) => {
                        return i === index
                            ? {
                                  ...row,
                                  groupType: undefined,
                                  segmentType: undefined,
                                  priority: false,
                              }
                            : row
                    }),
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
                const schemesRc = updateSchemeTable.filter((scheme) => {
                    return citiesTransportSchemesId?.includes(scheme.where)
                })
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
                    ...waresGroups.map((row: any, i: number) => {
                        return i === index
                            ? {
                                  ...row,
                                  segmentType: undefined,
                                  priority: false,
                              }
                            : row
                    }),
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
                    ...waresGroups.map((row: any, i: number) => {
                        return i === index
                            ? {
                                  ...row,
                                  priority: false,
                              }
                            : row
                    }),
                ],
            })
        }

        const debouncedFetch = useCallback(
            debounce((text: string) => {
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
                        onCurrentChange={() => {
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
                                                        // закоммитил, чтобы не блокировались переходы в режиме просмотра анкеты
                                                        // disabled:
                                                        //     props.disabledForm ||
                                                        //     blockingFiled,
                                                        onClick: async () => {
                                                            try {
                                                                await props.formMapRef.current[
                                                                    _.step
                                                                ].current?.validateFields()
                                                                child.props.onClick?.() // переход к следующему шагу
                                                            } catch (errorInfo) {
                                                                validationStepMessage(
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
                        <FormSupplierStepOne
                            formMapRef={props.formMapRef}
                            disabledForm={props.disabledForm}
                            blockingFiled={blockingFiled}
                            submitStepRegistration={
                                props.submitStepRegistration
                            }
                            infoByName={infoByName}
                            diadocCounteragentsFetch={
                                props.diadocCounteragentsFetch
                            }
                            debouncedFetch={debouncedFetch}
                            handleWaresGroupChange={handleWaresGroupChange}
                            handleWaresFoodChange={handleWaresFoodChange}
                            handleSegmentsChange={handleSegmentsChange}
                            requiredPriority={props.requiredPriority}
                            handlePriorityChange={handlePriorityChange}
                            taxSystemsResponse={taxSystemsResponse}
                            organizationTypesResponse={
                                organizationTypesResponse
                            }
                            contactListResponse={contactListResponse}
                            waresGroupsResponse={waresGroupsResponse}
                            organizationStatusTMResponse={
                                organizationStatusTMResponse
                            }
                            formatsResponse={formatsResponse}
                            diadocCounteragentsResponse={
                                props.diadocCounteragentsResponse
                            }
                            commercialOfferTypesResponse={
                                commercialOfferTypesResponse
                            }
                            optionsDisabledAlco={optionsDisabledAlco}
                            setIsAlco={setIsAlco}
                            isAlco={isAlco}
                            // setIsDocViceManagerNoNumber={setIsDocViceManagerNoNumber}
                            // docViceManagerNoNumber={docViceManagerNoNumber}
                            handleViceNoNumberChange={handleViceNoNumber}
                            handleNoNumberChange={handleNoNumber}
                            handleBikDataFetch={handleBikDataFetch}
                            loadingInfoBankData={loadingInfoBankData}
                            handleAdditionalBikDataFetch={
                                handleAdditionalBikDataFetch
                            }
                            loadingAdditionalInfoBankData={
                                loadingAdditionalInfoBankData
                            }
                            setCompanyType={props.setCompanyType}
                        />
                        <FormSupplierStepTwo
                            disabledForm={props.disabledForm}
                            blockingFiled={blockingFiled}
                            submitStepRegistration={
                                props.submitStepRegistration
                            }
                            handleChangeCitiesTransportSchemes={
                                handleChangeCitiesTransportSchemes
                            }
                            returnStandardFileList={returnStandardFileList}
                            propsTypicalConditions={propsTypicalConditions}
                            optionsDisabled={optionsDisabled}
                            methodSendingResponse={methodSendingResponse}
                            citiesTransportSchemeResponse={
                                citiesTransportSchemeResponse
                            }
                            conditionsSendingResponse={
                                conditionsSendingResponse
                            }
                            waresGroupsResponse={waresGroupsResponse}
                            freeDeliveryResponse={freeDeliveryResponse}
                            citiesResponse={citiesResponse}
                            tempModesResponse={tempModesResponse}
                        />
                        <FormSupplierStepThree
                            formMapRef={props.formMapRef}
                            disabledForm={props.disabledForm}
                            blockingFiled={blockingFiled}
                            submitStepRegistration={
                                props.submitStepRegistration
                            }
                            commercialRulesResponse={commercialRulesResponse}
                            waresGroupsResponse={waresGroupsResponse}
                            propsRulesTypicalConditions={
                                propsRulesTypicalConditions
                            }
                            propsTypicalConditions={propsTypicalConditions}
                            transferOfOwnershipResponse={
                                transferOfOwnershipResponse
                            }
                        />
                        <FormSupplierStepFour
                            formMapRef={props.formMapRef}
                            fileUploadList={props.fileUploadList}
                            disabledForm={props.disabledForm}
                            blockingFiled={blockingFiled}
                            priceListTemplateLink={priceListTemplateLink}
                            returnFileList={props.returnFileList}
                            uploadFile={props.uploadFile}
                            deleteFile={props.deleteFile}
                            filesResponse={filteredRequiredFiles}
                        />
                    </StepsForm>
                </Spin>
                {contextHolder}
            </div>
        )
    }
)
