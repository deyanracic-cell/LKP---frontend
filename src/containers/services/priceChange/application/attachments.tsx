/* eslint-disable */

import React, { useCallback } from "react"
import { UploadCustomRequestType } from "types"
import { openNotification } from "modules/common"
import { useSelector } from "react-redux"
import { IRootState } from "redux/reducers/state"
import { priceChangeActions } from "redux/actions"
import { fileToBase64 } from "containers/main/excel"
import { priceChangeApi } from "api/priceChange/api"
import { useAppDispatch } from "redux/store"
import { isString } from "lodash"
import { AttachmentsComponent } from "components/main/uploadAttachments/attachments"

export const AttachmentsContainer: React.FC = () => {
    const dispatch = useAppDispatch()
    const userUuid = useSelector((state: IRootState) => state.user.uuid)
    const priceChangeState = useSelector(
        (state: IRootState) => state.priceChange
    )

    const { data: response, isFetching: loading } =
        priceChangeApi.endpoints.getAttachmentsInPriceChange.useQuery(
            priceChangeState.editApplicationId,
            { skip: !priceChangeState.viewApplicationAdd }
        )

    const [attachmentsDelPerformFetch] =
        priceChangeApi.endpoints.delAttachment.useMutation()

    const [attachmentsPostPerformFetch] =
        priceChangeApi.endpoints.postAttachment.useMutation()

    const uploadFile = async (options: UploadCustomRequestType) => {
        const { file } = options
        await fileToBase64(file)
            .then(async (fileBase64: string | unknown) => {
                if (typeof fileBase64 !== "string") return
                const k = "base64,"
                const i = fileBase64.indexOf(k)
                if (i === -1) return
                const b = file.name.lastIndexOf(".")

                dispatch(priceChangeActions.loadingApplicationModal(true))
                try {
                    await attachmentsPostPerformFetch({
                        applicationId: priceChangeState.editApplicationId,
                        name: file.name.slice(0, b),
                        extension: file.name.slice(b + 1),
                        data: fileBase64.slice(i + k.length),
                        userUuid: userUuid,
                    }).unwrap()
                    openNotification("success", "Готово", "Файл загружен")
                } finally {
                    dispatch(priceChangeActions.loadingApplicationModal(false))
                }
            })
            .catch((e) => {
                dispatch(priceChangeActions.loadingApplicationModal(false))
                if (isString(e)) {
                    //не знаю для каких случаев
                    openNotification("error", "Ошибка", e)
                }
            })
    }

    const deleteFile = useCallback(
        async (fileId: string) => {
            dispatch(priceChangeActions.loadingApplicationModal(true))
            try {
                await attachmentsDelPerformFetch({
                    applicationId: priceChangeState.editApplicationId,
                    fileId: fileId,
                }).unwrap()
                openNotification("success", "Готово", "Файл удален")
            } finally {
                dispatch(priceChangeActions.loadingApplicationModal(false))
            }
        },
        [
            attachmentsDelPerformFetch,
            dispatch,
            priceChangeState.editApplicationId,
        ]
    )

    return (
        <AttachmentsComponent
            applicationId={priceChangeState.editApplicationId}
            visible={priceChangeState.viewApplicationAdd}
            uploadFile={uploadFile}
            deleteFile={deleteFile}
            response={response}
            loading={loading}
        />
    )
}
