/* eslint-disable */

import {
    IPageHeaderOutsourcingContainerProps,
    UploadCustomRequestType,
} from "types"
import { useSelector } from "react-redux"
import { IRootState } from "redux/reducers/state"
import { useAppDispatch } from "redux/store"
import { PageHeaderOutsourcingForm } from "components/services/outsourcing/header"
import { outsourcingActions } from "redux/actions"
import { openNotification } from "modules/common"
import { outsourcingApi } from "api/outsourcing/api"
import { fileToBase64 } from "containers/main/excel"
import { useCallback } from "react"
import { SERVER } from "modules/api"

export const PageHeaderOutsourcingContainer: React.FC<
    IPageHeaderOutsourcingContainerProps
> = (props) => {
    const employeesTemplateLink = `${SERVER}/docs/Сотрудники.xlsx` //немного треша)
    const dispatch = useAppDispatch()
    const instruction = useSelector(
        (state: IRootState) => state.common.instruction.outsourcing
    )
    const currentSupplier = useSelector(
        (state: IRootState) => state.user.currentSupplier
    )
    const stateCommon = useSelector((state: IRootState) => state.common)
    function handleClickAddEmployee() {
        dispatch(outsourcingActions.setViewAddEmployee(true))
    }
    function handleClickAddPretension() {
        dispatch(outsourcingActions.setViewAddPretension(true))
    }

    const [postFileEmployeesPerformFetch] =
        outsourcingApi.endpoints.postFileEmployees.useMutation()

    const [downloadTemplateEmployeesFetch] =
        outsourcingApi.endpoints.downloadTemplateEmployees.useMutation()

    const downloadFileEmployees = async () => {
        try {
            await downloadTemplateEmployeesFetch({}).unwrap()
        } finally {
        }
    }

    const uploadFileEmployees = useCallback(
        async (options: UploadCustomRequestType) => {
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
                .catch((e) => {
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
            setParametersVisible={props.setParametersVisible}
            refreshTbls={props.refreshTbls}
            stateCommon={stateCommon}
            activeTab={props.activeTab}
            instruction={instruction}
            handleClickAddEmployee={handleClickAddEmployee}
            downloadFileEmployees={downloadFileEmployees}
            uploadFileEmployees={uploadFileEmployees}
            handleClickAddPretension={handleClickAddPretension}
            employeesTemplateLink={employeesTemplateLink}
        />
    )
}

export default PageHeaderOutsourcingContainer
