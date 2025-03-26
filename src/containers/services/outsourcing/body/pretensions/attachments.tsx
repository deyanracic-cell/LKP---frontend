/* eslint-disable */

import React, { useCallback } from "react"
import { UploadCustomRequestType } from "types"
import { openNotification } from "modules/common"
import { useSelector } from "react-redux"
import { IRootState } from "redux/reducers/state"
import { outsourcingActions } from "redux/actions"
import { fileToBase64 } from "containers/main/excel"
import { useAppDispatch } from "redux/store"
import { isString } from "lodash"
import { AttachmentsComponent } from "components/main/uploadAttachments/attachments"
import { outsourcingApi } from "api/outsourcing/api"

export const OutsourcingAttachmentsContainer: React.FC = () => {
    const dispatch = useAppDispatch()
    const userUuid = useSelector((state: IRootState) => state.user.uuid)
    const outsourcingState = useSelector(
        (state: IRootState) => state.outsourcing
    )

    const { data: response, isFetching: loading } =
        outsourcingApi.endpoints.getAttachments.useQuery(
            outsourcingState.editPretensionId,
            {
                skip:
                    !outsourcingState.viewAddPretension ||
                    !outsourcingState.editPretensionId,
            }
        )

    const [attachmentsDelPerformFetch] =
        outsourcingApi.endpoints.delAttachment.useMutation()

    const [attachmentsPostPerformFetch] =
        outsourcingApi.endpoints.postAttachment.useMutation()

    const uploadFile = async (options: UploadCustomRequestType) => {
        const { file } = options
        await fileToBase64(file)
            .then(async (fileBase64: string | unknown) => {
                if (typeof fileBase64 !== "string") return
                const k = "base64,"
                const i = fileBase64.indexOf(k)
                if (i === -1) return
                const b = file.name.lastIndexOf(".")

                dispatch(outsourcingActions.setLoadingPretension(true))
                try {
                    await attachmentsPostPerformFetch({
                        applicationId: outsourcingState.editPretensionId,
                        name: file.name.slice(0, b),
                        extension: file.name.slice(b + 1),
                        data: fileBase64.slice(i + k.length),
                        userUuid: userUuid,
                    }).unwrap()
                    openNotification("success", "Готово", "Файл загружен")
                } finally {
                    dispatch(outsourcingActions.setLoadingPretension(false))
                }
            })
            .catch((e) => {
                dispatch(outsourcingActions.setLoadingPretension(false))
                if (isString(e)) {
                    //не знаю для каких случаев
                    openNotification("error", "Ошибка", e)
                }
            })
    }

    const deleteFile = useCallback(
        async (fileId: string) => {
            dispatch(outsourcingActions.setLoadingPretension(true))
            try {
                await attachmentsDelPerformFetch({
                    applicationId: outsourcingState.editPretensionId,
                    fileId: fileId,
                }).unwrap()
                openNotification("success", "Готово", "Файл удален")
            } finally {
                dispatch(outsourcingActions.setLoadingPretension(false))
            }
        },
        [
            attachmentsDelPerformFetch,
            dispatch,
            outsourcingState.editPretensionId,
        ]
    )

    return (
        <AttachmentsComponent
            applicationId={outsourcingState.editPretensionId}
            visible={outsourcingState.viewAddPretension}
            uploadFile={uploadFile}
            deleteFile={deleteFile}
            response={response}
            loading={loading}
            accept={[".png", ".jpg", ".jpeg"]}
        />
    )
}
