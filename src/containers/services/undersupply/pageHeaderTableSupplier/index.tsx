/* eslint-disable */

import React, { useCallback } from "react"
import { PageHeaderTableSupplierForm } from "components/services/undersupply/pageHeaderTableSupplier"
import {
    PageHeaderTableSupplierContainerPropsType,
    UploadCustomRequestType,
} from "types"
import { openNotification } from "modules/common"
import { undersupplyActions } from "redux/actions"
import { excelMimeTypes, fileToBase64 } from "containers/main/excel"
import { undersupplyApi } from "api/undersupply/api"
import { useAppDispatch } from "redux/store"

export const PageHeaderTableSupplierContainer: React.FC<
    PageHeaderTableSupplierContainerPropsType
> = (props) => {
    const dispatch = useAppDispatch()
    const [excelBlobDownloadPerformFetch] =
        undersupplyApi.endpoints.excelDownloadBlob.useMutation()
    const [excelUploadPerformFetch] =
        undersupplyApi.endpoints.excelUpload.useLazyQuery()

    const handleClickExcel = useCallback(
        async (event: any) => {
            switch (event.key) {
                case "excelDownload":
                    dispatch(undersupplyActions.loading(true))
                    try {
                        await excelBlobDownloadPerformFetch({
                            orderStatus: props.status.id,
                            currentSupplier: props.currentSupplier,
                            storeCode: "null",
                            itemCode: "null",
                            orderNumber: "null",
                            orderDate: "null",
                        }).unwrap()
                        // downloadBlobFile( response.data, excelMimeTypes[1], `Недопоставки_${props.currentSupplier.value}.xlsx`, () => dispatch(undersupplyActions.loading(false)));
                        // downloadExcel(
                        //   response.data,
                        //   `Недопоставки_${props.currentSupplier.value}.xlsx`,
                        //   () => dispatch(undersupplyActions.loading(false))
                        // );
                    } finally {
                        dispatch(undersupplyActions.loading(false))
                    }
                    break
                default:
                    break
            }
        },
        [
            dispatch,
            excelBlobDownloadPerformFetch,
            props.currentSupplier,
            props.status.id,
        ]
    )

    const beforeUpload = (file: any) => {
        const isExcel = excelMimeTypes.find((item) => item === file.type)
        if (isExcel === undefined) {
            openNotification(
                "error",
                "Ошибка",
                "Указан некорректный формат файла."
            )
        }
        return isExcel
    }

    const onChangeUpload = (info: any) => {
        info.fileList.length = 0
    }

    const uploadExcel = async (options: UploadCustomRequestType) => {
        const { file } = options
        await fileToBase64(file).then(async (fileBase64: string | unknown) => {
            if (typeof fileBase64 !== "string") return
            const k = "base64,"
            const i = fileBase64.indexOf(k)
            if (i === -1) return
            dispatch(undersupplyActions.loading(true))
            try {
                await excelUploadPerformFetch({
                    isSupplier: true,
                    data: fileBase64.slice(i + k.length),
                }).unwrap()
                props.refreshTableContent()
            } finally {
                dispatch(undersupplyActions.loading(false))
            }
        })
    }

    return (
        <PageHeaderTableSupplierForm
            setParametersVisible={props.setParametersVisible}
            refreshTableContent={props.refreshTableContent}
            handleClickExcel={handleClickExcel}
            beforeUpload={beforeUpload}
            onChangeUpload={onChangeUpload}
            uploadExcel={uploadExcel}
            excelMimeTypes={excelMimeTypes}
            excelSubMenuDisabled={props.status.id !== "undersupply"}
            user={props.user}
            instruction={props.instruction}
        />
    )
}
