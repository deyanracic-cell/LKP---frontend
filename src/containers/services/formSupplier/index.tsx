/* eslint-disable */

import {
    MutableRefObject,
    useCallback,
    useEffect,
    useRef,
    useState,
} from "react"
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
    IFileList,
    IFourthStepFormData,
    IFormDataSupplier,
    ISecondStepFormData,
    IThirdStepFormData,
    FormDataSupplier,
    INormalizedFormData,
} from "api/formSupplier/types"
import dayjs from "dayjs"
import { Modal, Space } from "antd"
import { useNavigate } from "react-router-dom"
import { lsToken } from "modules/local_storage/token"
import { authActions } from "redux/actions"
import { registrationApi } from "api/registrartion/api"
import { validationStepMessage } from "utils/validationRules"
import { computeFileHash } from "utils/computeFileHash"
import { sizeExceedLimit } from "utils/sizeExceedLimit"
import {
    checkStatusForShowStatusModal,
    normalizeFormValues,
    returnFileObj,
} from "./utils"
import FormSupplierModal from "../../../components/services/formSupplier/modal/FormSupplierModal"

interface IStatusModalObject {
    statusCode: string
    sentAt: string
}

export const FormSupplierContainer = () => {
    const dispatch = useDispatch()
    const navigate = useNavigate()
    const userState = useSelector((state: IRootState) => state.user)
    const [modal, contextHolder] = Modal.useModal()
    const formMapRef = useRef<MutableRefObject<ProFormInstance>[]>([])
    const [mustFillInRequiredPriority, setMustFillInRequiredPriority] =
        useState(true)
    const [loading, setLoading] = useState(false)
    const [disabledForm, setDisabledForm] = useState(true)
    const [formId, setFormId] = useState("")
    const [fileUploadList, setFileUploadList] = useState([] as IFileList[])
    const [statusName, setStatusName] = useState<string>("")
    const [companyType, setCompanyType] = useState("")
    const [statusModalObject, setStatusModalObject] =
        useState<IStatusModalObject>({ statusCode: "", sentAt: "" })
    const [showStatusModal, setShowStatusModal] = useState(false)
    const [disabledInfoAboutSupplier, useDisabledInfoAboutSupplier] =
        useState<boolean>(false)

    // Запрос для получения данных анкеты поставщика
    const { data: formSupplier, isFetching: isFetchingFormSupplier } =
        formSupplierApi.endpoints.getFormSupplierActive.useQuery(
            { userLogin: userState.login },
            { skip: !userState.login }
        )
    console.log("formSupplier", formSupplier)
    const [
        diadocCounteragentsFetch,
        {
            data: diadocCounteragents,
            isFetching: isFetchingDiadocCounteragents,
        },
    ] = formSupplierApi.endpoints.getDiadocCounteragents.useLazyQuery()

    const { data: waresGroupsList } =
        registrationApi.endpoints.getWaresGroups.useQuery()

    const { data: contactsList } =
        formSupplierApi.endpoints.getContacts.useQuery()

    const [uploadFileToServer] =
        formSupplierApi.endpoints.postFile.useMutation()

    const [fileDelPerformFetch] =
        formSupplierApi.endpoints.delFile.useMutation()
    const [formSaveStepPerformFetch] =
        formSupplierApi.endpoints.saveFormSteps.useMutation()
    const [formSavePerformFetch] =
        formSupplierApi.endpoints.saveForm.useMutation()

    const setFormValues = (formData: INormalizedFormData) => {
        setFormId(formData.formId)

        const { firstStep } = formData
        if (firstStep) {
            const firstStepValues = {
                ...firstStep,
                companyCreatedDate: firstStep.companyCreatedDate
                    ? dayjs(
                          firstStep.companyCreatedDate,
                          DateFormat.toStringDDDot
                      )
                    : undefined,
                dateBegin: firstStep.dateBegin
                    ? dayjs(firstStep.dateBegin, DateFormat.toStringDDDot)
                    : undefined,
                dateBeginDover: firstStep.dateBeginDover
                    ? dayjs(firstStep.dateBeginDover, DateFormat.toStringDDDot)
                    : undefined,
                alcoDateRange: firstStep.alcoDateRange?.map((d) =>
                    dayjs(d, DateFormat.toStringDDDot)
                ),
            }
            formMapRef.current[0].current?.setFieldsValue(firstStepValues)
        }

        const { secondStep } = formData
        if (secondStep) {
            const secondStepValues = {
                ...secondStep,
                contactOfProviderTable: secondStep.contactOfProviderTable.map(
                    (contact) => ({
                        ...contact,
                        timeRange: contact.timeRange?.map((t) =>
                            dayjs(t, "HH:mm")
                        ),
                    })
                ),
            }
            formMapRef.current[1].current?.setFieldsValue(secondStepValues)
        }

        const { thirdStep } = formData
        if (thirdStep) {
            formMapRef.current[2].current?.setFieldsValue(thirdStep)
        }

        const { fourthStep } = formData
        formMapRef.current[3].current?.setFieldsValue({
            files: fourthStep?.fileList?.reduce(
                (acc, file) => ({
                    ...acc,
                    [file.codeFile]: returnFileObj(file),
                }),
                {}
            ),
        })

        setFileUploadList(fourthStep?.fileList ?? [])
    }

    useEffect(() => {
        if (disabledForm) {
            setDisabledForm(false)
        }

        if (formSupplier?.data) {
            const { corportalData, formData, statusName } = formSupplier.data
            const normalizedForm = normalizeFormValues(
                formData,
                waresGroupsList?.data || []
            )
            console.log("formData?.status", formData?.status)

            setStatusModalObject({
                statusCode: "3",
                // sentAt: formData?.sentAt || "",
                sentAt: "2025-05-08T07:25:59.825000",
            })
            setShowStatusModal(true)
            // setShowStatusModal(
            //     checkStatusForShowStatusModal(
            //         formData?.status,
            //         userState.questionnaireCanEdit
            //     )
            // )

            // setStatusQuestionnaire(formData?.status ?? "")

            setStatusName(
                "В рассмотрении коммерческого предложения отказано. Информация о причине отклонения направлена на Ваш электронный адрес"
            )
            // setStatusName(statusName ?? "")
            setCompanyType(formData?.firstStep?.type || "")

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

                if (formData) {
                    setFormValues(normalizedForm)
                }

                setDisabledForm(!corportalData.editable)
                return
            }

            if (!formData) return

            if (userState.questionnaireCanEdit && formData?.status === "1") {
                modal.confirm({
                    title: "Продолжить редактирование ранее созданной анкеты?",
                    centered: true,
                    icon: <ExclamationCircleOutlined rev={undefined} />,
                    okText: "Подтвердить",
                    cancelText: "Начать заново",
                    onOk() {
                        setFormValues(normalizedForm)
                        setMustFillInRequiredPriority(false)

                        const inn = formData?.firstStep?.inn
                        if (inn && !diadocCounteragents) {
                            diadocCounteragentsFetch(inn)
                        }
                    },
                })
            } else {
                setFormValues(normalizedForm)
            }
        }
    }, [
        formSupplier,
        // waresGroupsList,
        // diadocCounteragentsFetch,
        userState.questionnaireCanEdit,
        // setStatusName,
    ])

    useEffect(() => {
        if (contactsList?.data) {
            formMapRef.current[0].current?.setFieldsValue({
                employees: contactsList.data.map((u) => ({
                    post: u.value,
                    code: u.id,
                })),
            })
        }
    }, [contactsList])

    const returnFileList = (codeFile: string) => {
        const userFile = fileUploadList.find((uf) => uf.codeFile === codeFile)
        return userFile ? [returnFileObj(userFile)] : []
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

        const duplicateFile = fileUploadList.find((f) => f.hash === fileHash)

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

        if (userState.login) {
            formData.append("userId", userState.login)
        }

        setLoading(true)
        try {
            const response = await uploadFileToServer({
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
                const newFileList = [
                    ...fileUploadList,
                    { ...response.data, hash: fileHash },
                ]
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

    const deleteFile = async (file: UploadFile<File & { modelId: string }>) => {
        setLoading(true)

        try {
            const id = file?.response?.modelId

            if (!id) {
                return openNotification("error", "Ошибка", "ID файла не найден")
            }

            await fileDelPerformFetch({ id, formId }).unwrap()

            setFileUploadList((prevList) => prevList.filter((f) => f.id !== id))
            openNotification("success", "Готово", "Файл удален")
            return true
        } catch (error) {
            console.error("Ошибка при удалении файла", error)
            return false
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
                        ? diadocCounteragents?.data.find((conteragent) => {
                              return (
                                  conteragent?.boxId ===
                                  firstStepTemp?.diadocCounteragents
                              )
                          })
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
                                ) as ISecondStepFormData,
                        }
                    case 2:
                        return {
                            thirdStep:
                                formMapRef.current[2].current?.getFieldsFormatValue?.(
                                    true
                                ) as IThirdStepFormData,
                        }
                    case 3:
                        return {
                            fourthStep: {
                                fileList: fileUploadList,
                            } as IFourthStepFormData,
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
        [fileUploadList, diadocCounteragents]
    )

    const getValuesForm = useCallback(
        (status: string, steps: number) => {
            const data: IFormDataSupplier = Object.assign(
                {},
                new FormDataSupplier(),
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
            diadocCounteragents,
        ]
    )

    const submitStepRegistration = useCallback(
        async (steps: number, needSuccessMess: boolean = true) => {
            const data: IFormDataSupplier = getValuesForm("1", steps)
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
                        kpp: data?.firstStep?.kpp ? data.firstStep.kpp : null, // если строка пустая - то передаем null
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
                    normilizeData as IFormDataSupplier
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
        [formSavePerformFetch, getValuesForm, diadocCounteragents]
    )

    const updateMustFillInRequiredPriority = (
        waresGroups: ISupplierWaresGroup[]
    ): void => {
        setMustFillInRequiredPriority(!waresGroups.some((g) => g.priority))
    }

    return (
        <div className="FormSupplierContainer">
            <FormSupplierModal
                isOpen={showStatusModal}
                cancelModal={setShowStatusModal}
                statusCode={statusModalObject.statusCode}
                statusName={statusName}
                sentAt={statusModalObject.sentAt}
            />
            <FormSupplierComponent
                statusName={statusName}
                formMapRef={formMapRef}
                loading={loading || isFetchingFormSupplier}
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
                    diadocCounteragents?.data ? diadocCounteragents.data : []
                }
                diadocCounteragentsFetch={diadocCounteragentsFetch}
                isLoadingDiadocCounteragents={isFetchingDiadocCounteragents}
                mustFillInRequiredPriority={mustFillInRequiredPriority}
                updateMustFillInRequiredPriority={
                    updateMustFillInRequiredPriority
                }
                // handleStepValidationError={handleStepValidationError}
                companyType={companyType}
                setCompanyType={setCompanyType}
            />
            {contextHolder}
        </div>
    )
}
