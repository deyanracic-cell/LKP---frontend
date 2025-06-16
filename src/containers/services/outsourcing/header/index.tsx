import { FC, useCallback } from "react"
import { useSelector } from "react-redux"
import { IRootState } from "redux/reducers/state"
import { useAppDispatch } from "redux/store"
import type { UploadRequestOption } from "rc-upload/lib/interface"
import { PageHeaderOutsourcingForm } from "components/services/outsourcing/header"
import { outsourcingActions } from "redux/actions"
import { openNotification } from "modules/common"
import { outsourcingApi } from "api/outsourcing/api"
import { fileToBase64 } from "containers/main/excel"

interface IPageHeaderOutsourcingContainerProps {
    activeTab: string
    setActiveTab: (activeTab: string) => void
    setParametersVisible: (visible: boolean) => void
}

export const PageHeaderOutsourcingContainer: FC<
    IPageHeaderOutsourcingContainerProps
> = ({ activeTab, setActiveTab, setParametersVisible }) => {
    const dispatch = useAppDispatch()
    const instruction = useSelector(
        (state: IRootState) => state.common.instruction.outsourcing
    )
    const currentSupplier = useSelector(
        (state: IRootState) => state.user.currentSupplier
    )
    const stateCommon = useSelector((state: IRootState) => state.common)

    const handleClickAddEmployee = () => {
        dispatch(outsourcingActions.setViewAddEmployee(true))
    }

    const handleClickAddPretension = () => {
        dispatch(outsourcingActions.setViewAddPretension(true))
    }

    const [postFileEmployeesPerformFetch] =
        outsourcingApi.endpoints.postFileEmployees.useMutation()

    const refreshTables = () => {
        dispatch(outsourcingActions.setReloadAllTables(true))
    }

    const uploadFileEmployees = useCallback(
        async (options: UploadRequestOption<object>) => {
            const { file } = options
            await fileToBase64(file)
                .then(async (fileBase64: string | unknown) => {
                    if (typeof fileBase64 !== "string") return
                    const k = "base64,"
                    const i = fileBase64.indexOf(k)

                    dispatch(outsourcingActions.loading(true))
                    try {
                        const response = await postFileEmployeesPerformFetch({
                            supplierCode: currentSupplier.id,
                            data: fileBase64.slice(i + k.length),
                            stores:
                                stateCommon.checkStores.length !==
                                stateCommon.availableStores.length
                                    ? stateCommon.checkStores
                                          .map((param) => param.id)
                                          .join(",")
                                    : "None",
                        }).unwrap()
                        openNotification(
                            "success",
                            "Готово",
                            `Файл загружен. Добавлено ${response.data.tableContent.length} сотрудников`
                        )
                    } finally {
                        dispatch(outsourcingActions.loading(false))
                    }
                })
                .catch(() => {
                    dispatch(outsourcingActions.loading(false))
                })
        },
        [
            currentSupplier,
            dispatch,
            postFileEmployeesPerformFetch,
            stateCommon.checkStores,
            stateCommon.availableStores,
        ]
    )

    return (
        <PageHeaderOutsourcingForm
            setParametersVisible={setParametersVisible}
            refreshTables={refreshTables}
            activeTab={activeTab}
            setActiveTab={setActiveTab}
            instruction={instruction}
            handleClickAddEmployee={handleClickAddEmployee}
            uploadFileEmployees={uploadFileEmployees}
            handleClickAddPretension={handleClickAddPretension}
        />
    )
}
