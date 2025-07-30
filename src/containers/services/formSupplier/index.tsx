/* eslint-disable */

import React, { useCallback, useEffect, useRef, useState } from "react"
import { useSelector, useDispatch } from "react-redux"
import { IRootState } from "redux/reducers/state"
import { FormSupplierComponent } from "components/services/formSupplier"
import { ProFormInstance } from "@ant-design/pro-components"
import { openNotification } from "modules/common"
import { formSupplierApi } from "api/formSupplier/api"
import { DateFormat, ISupplierWaresGroup } from "types"
// eslint-disable-next-line import/no-extraneous-dependencies
import { ExclamationCircleOutlined } from "@ant-design/icons"
import { UploadFile } from "antd/lib"
import {
    IContactOfProviderTable,
    IEmployee,
    IFilePostData,
    ISaveFormPostFirstStep,
    ISaveFormPostFourthStep,
    ISaveFormPostRequest,
    ISaveFormPostSecondStep,
    ISaveFormPostThirdStep,
    SaveFormPost,
    CustomValidateErrorEntity,
} from "api/formSupplier/types"
import dayjs from "dayjs"
import { Modal, Space } from "antd"
import { UploadFileStatus } from "antd/lib/upload/interface"
import { useNavigate } from "react-router-dom"
import { lsToken } from "modules/local_storage/token"
import { authActions } from "redux/actions"
import { registrationApi } from "api/registrartion/api"
import { validationStepMessage } from "utils/validationRules"
import { computeFileHash } from "utils/computeFileHash"
import { sizeExceedLimit } from "utils/sizeExceedLimit"
import { NO_NUMBER } from "const/constants"

export const FormSupplierContainer: React.FC = () => {
    const dispatch = useDispatch()
    const navigate = useNavigate()
    const [modal, contextHolder] = Modal.useModal()
    const userState = useSelector((state: IRootState) => {
        return state.user
    })
    const [requiredPriority, setRequiredPriority] = useState(true)

    const [loading, setLoading] = useState(false)
    const [disabledForm, setDisabledForm] = useState(false)
    const [formId, setFormId] = useState("")
    const [fileUploadList, setFileUploadList] = useState([] as IFilePostData[])
    const [statusName, setStatusName] = useState<string>("")
    const [companyType, setCompanyType] = useState("")
    const [
        diadocCounteragentsFetch,
        {
            data: diadocCounteragentsResponse,
            isFetching: isLoadingDiadocCounteragents,
        },
    ] = formSupplierApi.endpoints.getDiadocCounteragents.useLazyQuery()
    const { data: waresGroupsResponse } =
        registrationApi.endpoints.getWaresGroups.useQuery()

    const formMapRef = useRef<React.MutableRefObject<ProFormInstance>[]>([])

    const [filePostPerformFetch] =
        formSupplierApi.endpoints.postFile.useMutation()

    const [fileDelPerformFetch] =
        formSupplierApi.endpoints.delFile.useMutation()
    const [formSaveStepPerformFetch] =
        formSupplierApi.endpoints.saveFormSteps.useMutation()
    const [formSavePerformFetch] =
        formSupplierApi.endpoints.saveForm.useMutation()

    const { data: contactListResponse } =
        formSupplierApi.endpoints.getContacts.useQuery()

    const { data: formActiveResponse, isFetching: loadingFormActive } =
        formSupplierApi.endpoints.getFormSupplierActive.useQuery(
            {
                userLogin: userState.login,
                // currentSupplier: userState.currentSupplier.id,
            },
            {
                skip: !userState.login,
            }
        )

    const setFormValues = useCallback((formData: ISaveFormPostRequest) => {
        setFormId(formData.formId)
        const firstStepValues = formData.firstStep
        formMapRef.current[0].current?.setFieldsValue(
            Object.assign({}, firstStepValues, {
                companyCreatedDate: firstStepValues.companyCreatedDate
                    ? dayjs(
                          firstStepValues.companyCreatedDate,
                          DateFormat.toStringDDDot
                      )
                    : undefined,
                dateBegin: firstStepValues.dateBegin
                    ? dayjs(firstStepValues.dateBegin, DateFormat.toStringDDDot)
                    : undefined,
                dateBeginDover: firstStepValues.dateBeginDover
                    ? dayjs(
                          firstStepValues.dateBeginDover,
                          DateFormat.toStringDDDot
                      )
                    : undefined,
                alcoDateRange: firstStepValues.alcoDateRange?.map((d) =>
                    dayjs(d, DateFormat.toStringDDDot)
                ),
            })
        )
        const secondStepValues = formData.secondStep
        if (secondStepValues) {
            formMapRef.current[1].current?.setFieldsValue(
                Object.assign({}, secondStepValues, {
                    contactOfProviderTable:
                        secondStepValues.contactOfProviderTable.map((c) => {
                            var data = Object.assign({}, c, {
                                timeRange: c.timeRange?.map((t) =>
                                    dayjs(t, "HH:mm")
                                ),
                            })
                            return data
                        }),
                })
            )
        }
        const thirdStepValues = formData.thirdStep
        if (thirdStepValues) {
            formMapRef.current[2].current?.setFieldsValue(thirdStepValues)
        }

        formMapRef.current[3].current?.setFieldsValue({
            files: formData.fourthStep?.fileList?.reduce(
                (obj, cur) => ({ ...obj, [cur.codeFile]: returnFileObj(cur) }),
                {}
            ),
        })

        setFileUploadList(
            formData.fourthStep?.fileList ? formData.fourthStep.fileList : []
        )
    }, [])

    // нормализация полей, если анкета была ранее отправлена/сохранена
    const normizeFormValues = (formData: any) => {
        const waresGroupPriority = formData?.firstStep?.waresGroups.find(
            (e: any) => {
                return e.priority === true
            }
        )
        const deferment_of_payment = waresGroupsResponse?.data.find((e) => {
            return e.groupId === waresGroupPriority.segmentType
        })
        let firstStep = {}
        if (formData && formData?.firstStep) {
            firstStep = {
                ...formData.firstStep,
                edi: formData.firstStep.edi ? 1 : 0,
                edo: formData.firstStep.edo ? 1 : 0,
                alcoIs: formData.firstStep.alcoIs ? 1 : 0,
                documentManagerNoNumber:
                    formData.firstStep.documentManagerNumber === NO_NUMBER
                        ? 1
                        : 0,
                documentViceManagerNoNumber:
                    formData.firstStep.documentViceManagerNumber === NO_NUMBER
                        ? 1
                        : 0,
                barcodePossibility: formData.firstStep.barcodePossibility
                    ? 1
                    : 0,
                nds: formData.firstStep.nds ? 1 : 0,
                personalAgree: formData.firstStep.personalAgree ? 1 : 0,
                stm: formData.firstStep.stm ? 1 : 0,
                diadocCounteragents: formData.firstStep.diadocCounteragents
                    ?.boxId
                    ? formData.firstStep.diadocCounteragents?.boxId
                    : null,
                documentViceManagerNumber:
                    formData.firstStep.documentViceManagerNumber,
                documentManagerNumber: formData.firstStep.documentManagerNumber,
                dateBeginDover: formData.firstStep.dateBeginDover,
                dateBegin: formData.firstStep.dateBegin,
            }
        }

        if (formData && formData?.secondStep && !formData?.thirdStep) {
            return {
                ...formData,
                firstStep,
                secondStep: {
                    ...formData.secondStep,
                    signingStandardForm: formData.secondStep.signingStandardForm
                        ? 1
                        : 0,
                },
                thirdStep: {
                    ...formData.thirdStep,
                    deferment_of_payment: deferment_of_payment
                        ? deferment_of_payment.paymentDeferment
                        : 0,
                },
            }
        } else if (formData && formData?.secondStep && formData?.thirdStep) {
            return {
                ...formData,
                firstStep,
                secondStep: {
                    ...formData.secondStep,
                    signingStandardForm: formData.secondStep.signingStandardForm
                        ? 1
                        : 0,
                },
            }
        }
        return {
            ...formData,
            firstStep,
            thirdStep: {
                ...formData.thirdStep,
                deferment_of_payment: deferment_of_payment
                    ? deferment_of_payment.paymentDeferment
                    : 0,
            },
        }
    }

    useEffect(() => {
        setFormId("")
        setFileUploadList([])
        // вызываем только при необходимости
        if (disabledForm) {
            setDisabledForm(false)
        }
        if (formActiveResponse?.data) {
            const corportalData = formActiveResponse?.data.corportalData
            setStatusName(formActiveResponse?.data?.statusName)

            const formData = formActiveResponse?.data.formData

            if (corportalData) {
                modal.info({
                    title: corportalData.status,
                    content: corportalData.errorDetails ? (
                        <Space direction="vertical">
                            {Object.values(corportalData.errorDetails)}
                        </Space>
                    ) : (
                        ""
                    ),
                    centered: true,
                })
                setDisabledForm(!corportalData.editable)
                if (formData) {
                    setFormValues(normizeFormValues(formData))
                }
            } else if (formData) {
                if (userState.questionnaireCanEdit) {
                    modal.confirm({
                        title: "Продолжить редактирование ранее созданной анкеты?",
                        centered: true,
                        icon: <ExclamationCircleOutlined rev={undefined} />,
                        okText: "Подтвердить",
                        cancelText: "Начать заново",
                        onOk() {
                            setFormValues(normizeFormValues(formData))
                            setRequiredPriority(false)
                            if (
                                formData?.firstStep?.inn &&
                                !diadocCounteragentsResponse
                            ) {
                                diadocCounteragentsFetch(
                                    formData?.firstStep?.inn
                                )
                            }
                        },
                    })
                } else {
                    setFormValues(normizeFormValues(formData))
                }
            }

            setCompanyType(formData?.firstStep?.type || "")
        }
    }, [
        formActiveResponse,
        waresGroupsResponse,
        diadocCounteragentsFetch,
        setDisabledForm,
        setRequiredPriority,
        setFormValues,
        setStatusName,
        setFormId,
        setFileUploadList,
    ])

    useEffect(() => {
        if (contactListResponse?.data) {
            formMapRef.current[0].current?.setFieldsValue({
                employees: contactListResponse.data.map((u) => {
                    return {
                        post: u.value,
                        code: u.id,
                    }
                }),
            })
        }
    }, [contactListResponse])

    const returnFileObj = (data: IFilePostData) => {
        return {
            uid: data.id,
            response: { modelId: data.id },
            name: data.fileUserName,
            status: "done" as UploadFileStatus,
            url: data.pathAbs,
        }
    }

    const returnFileList = (codeFile: string) => {
        const userFile = fileUploadList.find((uf) => {
            return uf.codeFile === codeFile
        })
        const file = userFile ? [returnFileObj(userFile)] : []
        return file
    }

    const uploadFile = async (options: any, codeFile: string) => {
        const { file, onSuccess, onError } = options
        const fileHash = await computeFileHash(file)

        if (sizeExceedLimit(file, 10)) {
            openNotification(
                "error",
                "Ошибка",
                `Размер файла не должен превышать 10MB`
            )
            onError()
            return
        }

        const duplicateFile = fileUploadList.find((f) => {
            return f.hash === fileHash
        })
        if (duplicateFile) {
            openNotification(
                "error",
                "Ошибка",
                `Файл ${duplicateFile.fileUserName} уже загружен`
            )
            onError()
            return
        }
        const formData = new FormData()
        formData.append("file", file)
        formData.append("codeFile", codeFile)
        formData.append("formId", formId)
        formData.append("supplierId", userState.currentSupplier?.id)
        formData.append("hash", fileHash)
        if (userState.login) formData.append("userId", userState.login)
        setLoading(true)
        try {
            const response = await filePostPerformFetch({
                formData: formData,
            }).unwrap()
            if (response.data.id) {
                openNotification("success", "Готово", "Файл загружен")
                const data = {
                    path: response.data.pathAbs,
                    status: "done",
                    name: file.name,
                    modelId: response.data.id,
                    hash: fileHash,
                }
                const newFileList = [...fileUploadList]
                newFileList.push({ ...response.data, hash: fileHash })
                setFileUploadList(newFileList)
                onSuccess(data, file)
            } else {
                onError()
            }
        } catch {
            onError()
        } finally {
            setLoading(false)
        }
    }

    const deleteFile = async (file: UploadFile<File>) => {
        setLoading(true)
        try {
            // @ts-ignore
            var id = file.response.modelId
            await fileDelPerformFetch({ id: id, formId: formId }).unwrap()

            var newFileList = [...fileUploadList]
            newFileList = newFileList.filter((f) => f.id !== id)
            setFileUploadList(newFileList)
            openNotification("success", "Готово", "Файл удален")
            return Promise.resolve(true)
        } catch {
            return Promise.reject(false)
        } finally {
            setLoading(false)
        }
    }

    const returnStepValues = useCallback(
        (steps: number) => {
            function switcherData(step: number) {
                const firstStepTemp =
                    formMapRef.current[0].current?.getFieldsFormatValue?.(true)

                // сотрудники могут и не быть, если есть то возвращаем только тех у кого все заполнено
                const firstStepEmployees = () => {
                    if (
                        firstStepTemp?.employees &&
                        firstStepTemp.employees.length > 0
                    ) {
                        return firstStepTemp.employees.filter(
                            (emp: IEmployee) => {
                                return (
                                    emp.email && emp.fio && emp.phone && emp.job
                                )
                            }
                        )
                    }
                    return []
                }
                // если edo false отправляем null
                const fistStepSelectedDiadocCounteragent =
                    formMapRef.current[0].current?.getFieldValue("edo")
                        ? diadocCounteragentsResponse?.data.find(
                              (conteragent) => {
                                  return (
                                      conteragent?.boxId ===
                                      firstStepTemp?.diadocCounteragents
                                  )
                              }
                          )
                        : null

                // если kpp пустое поле отправляем null
                const fistStepKpp =
                    formMapRef.current[0].current?.getFieldValue("kpp")
                        ? formMapRef.current[0].current?.getFieldValue("kpp")
                        : null

                switch (step) {
                    case 0:
                        return {
                            firstStep: {
                                ...firstStepTemp,
                                employees: firstStepEmployees(),
                                diadocCounteragents:
                                    fistStepSelectedDiadocCounteragent,
                                kpp: fistStepKpp,
                            },
                        }
                    case 1:
                        return {
                            secondStep:
                                formMapRef.current[1].current?.getFieldsFormatValue?.(
                                    true
                                ) as ISaveFormPostSecondStep,
                        }
                    case 2:
                        return {
                            thirdStep:
                                formMapRef.current[2].current?.getFieldsFormatValue?.(
                                    true
                                ) as ISaveFormPostThirdStep,
                        }
                    case 3:
                        return {
                            fourthStep: {
                                fileList: fileUploadList,
                            } as ISaveFormPostFourthStep,
                        }
                    default:
                        return {}
                }
            }
            return [...Array(steps + 1).keys()].reduce(
                (prev, curr) => ({ ...prev, ...switcherData(curr) }),
                {}
            )
        },
        [fileUploadList, diadocCounteragentsResponse]
    )

    const getValuesForm = useCallback(
        (status: string, steps: number) => {
            const data: ISaveFormPostRequest = Object.assign(
                {},
                new SaveFormPost(),
                {
                    currentSupplier: userState.currentSupplier?.id,
                    userLogin: userState.login,
                    status: status,
                    formId: formId,
                },
                { ...returnStepValues(steps) }
            )
            return data
        },
        [
            formId,
            returnStepValues,
            userState.currentSupplier?.id,
            userState.login,
            diadocCounteragentsResponse,
        ]
    )

    const submitStepRegistration = useCallback(
        async (steps: number, needSuccessMess: boolean = true) => {
            const data: ISaveFormPostRequest = getValuesForm("1", steps)
            setLoading(true)
            try {
                const response = await formSaveStepPerformFetch(data).unwrap()
                if (response.data.formId) {
                    setFormId(response.data.formId)
                    if (needSuccessMess) {
                        openNotification(
                            "success",
                            "Выполнено",
                            "Анкета сохранена"
                        )
                    }
                    return true
                }
                return false
            } catch (error) {
                return false
            } finally {
                setLoading(false)
            }
        },
        [formSaveStepPerformFetch, getValuesForm]
    )

    const validateAndsubmitFirstStepRegistration = useCallback(
        async (step: number) => {
            try {
                // считаем, если перешагнули на другой шаг, то предыдущие данные провалидированы
                formMapRef.current[step].current
                    ?.validateFieldsReturnFormatValue?.()
                    .then(async (values) => {
                        await submitStepRegistration(step)
                    })
                    .catch((error) => {
                        validationStepMessage(step, error, "save", formMapRef)
                    })
            } catch (error) {
                console.error("Ошибка валидации", error)
            }
        },
        [submitStepRegistration]
    )

    const getMeInfo = () => {
        const tokens = lsToken()

        if (!tokens || !tokens.data) {
            console.error("Отсуствуют токены или некорректны")
            return
        }

        dispatch(
            authActions.setAuthInfo({
                ...tokens.data,
                tokenIsRefresh: false,
            })
        )
    }

    const submitForm = useCallback(
        async (values: any) => {
            setLoading(true)
            try {
                const data = getValuesForm("2", formMapRef.current.length - 1)

                const normilizeData = {
                    ...data,
                    firstStep: {
                        ...data.firstStep,
                        kpp: data.firstStep.kpp ? data.firstStep.kpp : null, // если строка пустая - то передаем null
                    },
                    secondStep: {
                        ...data.secondStep,
                        contactOfProviderTable:
                            data?.secondStep?.contactOfProviderTable?.map(
                                (
                                    contactOfProvider: IContactOfProviderTable
                                ) => {
                                    return {
                                        ...contactOfProvider,
                                        timeRange:
                                            contactOfProvider?.timeRange?.map(
                                                (time: string) => {
                                                    return dayjs(time).format(
                                                        "HH:mm"
                                                    )
                                                }
                                            ),
                                    }
                                }
                            ),
                    },
                }
                const response = await formSavePerformFetch(
                    normilizeData as ISaveFormPostRequest
                ).unwrap()
                if (response.data.formId) {
                    setFormId("")
                    openNotification(
                        "success",
                        "Выполнено",
                        "Анкета зарегистрирована"
                    )
                    getMeInfo()
                    navigate("/", { replace: true })
                    return Promise.resolve(true)
                }
                return Promise.reject(false)
            } catch {
                return Promise.reject(false)
            } finally {
                setLoading(false)
            }
        },
        [formSavePerformFetch, getValuesForm, diadocCounteragentsResponse]
    )

    const handlePriorityChangeRequired = useCallback(
        (waresGroups: ISupplierWaresGroup[]): void => {
            const isPriorityRequired = waresGroups.some((g) => {
                return g.priority === true
            })
            setRequiredPriority(!isPriorityRequired)
        },
        [setRequiredPriority]
    )

    return (
        <div className="FormSupplierContainer">
            <FormSupplierComponent
                statusName={statusName}
                formMapRef={formMapRef}
                formId={formId}
                loading={loading || loadingFormActive}
                setLoading={setLoading}
                submitStepRegistration={submitStepRegistration}
                uploadFile={uploadFile}
                deleteFile={deleteFile}
                fileUploadList={fileUploadList}
                returnFileList={returnFileList}
                validateAndsubmitFirstStepRegistration={
                    validateAndsubmitFirstStepRegistration
                }
                submitForm={submitForm}
                disabledForm={disabledForm}
                diadocCounteragentsResponse={
                    diadocCounteragentsResponse?.data
                        ? diadocCounteragentsResponse.data
                        : []
                }
                diadocCounteragentsFetch={diadocCounteragentsFetch}
                isLoadingDiadocCounteragents={isLoadingDiadocCounteragents}
                requiredPriority={requiredPriority}
                handlePriorityChangeRequired={handlePriorityChangeRequired}
                // handleStepValidationError={handleStepValidationError}
                companyType={companyType}
                setCompanyType={setCompanyType}
            />
            {contextHolder}
        </div>
    )
}
