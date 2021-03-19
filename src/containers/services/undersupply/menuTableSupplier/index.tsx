import React, { useState } from 'react'
import MenuForm from 'components/services/undersupply/menuTableSupplier'
import { message } from 'antd'
import api from 'modules/api'
import {
    UNDERSUPPLY_EXCEL_SUPPLIER_DOWNLOAD,
    UNDERSUPPLY_EXCEL_UPLOAD,
} from 'modules/endpoints'
import { undersupplyActions } from 'redux/actions'
import { useDispatch } from 'react-redux'
import {
    MenuTableSupplierContainerPropsType,
    UploadCustomRequestType,
} from 'types'
import { NavLink } from 'react-router-dom'

function MenuTableSupplierContainer(
    props: MenuTableSupplierContainerPropsType
) {
    const dispatch = useDispatch()
    const [parametersVisible, setParametersVisible] = useState(false)

    const excelMimeTypes = [
        'application/vnd.ms-excel',
        'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
    ]

    const handleClick = (event: any) => {
        //console.log('click ', e.key);
        switch (event.key) {
            case 'param':
                if (parametersVisible) return
                setParametersVisible(true)
                break
            case 'excelDownload':
                downloadExcel()
                break
            default:
                break
        }
    }

    const fileToBase64 = async (file: any) =>
        new Promise((resolve, reject) => {
            const reader = new FileReader()
            reader.readAsDataURL(file)
            reader.onload = () => resolve(reader.result)
            reader.onerror = (error) => reject(error)
            return reader
        })

    const base64ToBlob = (
        b64Data: string,
        contentType = '',
        sliceSize = 512
    ) => {
        const byteCharacters = atob(b64Data)
        const byteArrays = []

        for (
            let offset = 0;
            offset < byteCharacters.length;
            offset += sliceSize
        ) {
            const slice = byteCharacters.slice(offset, offset + sliceSize)

            const byteNumbers = new Array(slice.length)
            for (let i = 0; i < slice.length; i++) {
                byteNumbers[i] = slice.charCodeAt(i)
            }

            const byteArray = new Uint8Array(byteNumbers)
            byteArrays.push(byteArray)
        }
        return new Blob(byteArrays, { type: contentType })
    }

    const beforeUpload = (file: any) => {
        const isExcel = excelMimeTypes.find((item) => item === file.type)
        if (isExcel === undefined) {
            message.error('Указан некорректный формат файла.')
        }
        return isExcel
    }

    const onChangeUpload = (info: any) => {
        info.fileList.length = 0
    }

    const downloadExcel = async () => {
        const parameters = [
            props.status.id,
            props.currentSupplier.id,
            'null',
            'null',
            'null',
            'null',
        ]
        dispatch(undersupplyActions.loading(true))
        await api
            .fetch(UNDERSUPPLY_EXCEL_SUPPLIER_DOWNLOAD, parameters)
            .then((resp) => {
                if (resp.resultCode === 0) {
                    const blob = base64ToBlob(resp.data, excelMimeTypes[1])
                    const blobUrl = URL.createObjectURL(blob)
                    const link: any = document.getElementById(
                        'undersupplyDownloadExcel'
                    )
                    if (link === null) return
                    link.href = blobUrl
                    link.download = `Недопоставки_${props.currentSupplier.value}.xlsx`
                    link.click()
                    URL.revokeObjectURL(blobUrl)
                } else {
                    message.error(resp.messages.toString())
                }
                dispatch(undersupplyActions.loading(false))
            })
            .catch((e) => {
                dispatch(undersupplyActions.loading(false))
                message.error(e)
            })
    }

    const uploadExcel = async (options: UploadCustomRequestType) => {
        const { file } = options
        await fileToBase64(file)
            .then(async (fileBase64: string | unknown) => {
                if (typeof fileBase64 !== 'string') return
                const k = 'base64,'
                const i = fileBase64.indexOf(k)
                if (i === -1) return
                const postParam = {
                    isSupplier: true,
                    data: fileBase64.slice(i + k.length),
                }
                dispatch(undersupplyActions.loading(true))
                await api
                    .fetch(UNDERSUPPLY_EXCEL_UPLOAD, [], postParam)
                    .then((resp) => {
                        if (resp.resultCode === 0) {
                            dispatch(
                                undersupplyActions.getTableContent({
                                    supplierCode: props.currentSupplier.id,
                                    orderStatus: props.status.id,
                                    startDate: props.startDate.dateString,
                                    endDate: props.endDate.dateString,
                                })
                            )
                        } else {
                            dispatch(undersupplyActions.loading(false))
                            message.error(resp.messages.toString())
                        }
                    })
                    .catch((e) => {
                        dispatch(undersupplyActions.loading(false))
                        message.error(e)
                    })
            })
            .catch((e) => {
                dispatch(undersupplyActions.loading(false))
                message.error(e)
            })
    }

    return (
        <div className="undersupply-menu">
            <MenuForm
                parametersVisible={parametersVisible}
                setParametersVisible={setParametersVisible}
                handleClick={handleClick}
                beforeUpload={beforeUpload}
                onChangeUpload={onChangeUpload}
                uploadExcel={uploadExcel}
                excelMimeTypes={excelMimeTypes}
                downloadExcel={downloadExcel}
                excelSubMenuDisabled={props.status.id !== 'undersupply'}
            />
            <NavLink
                className="undersupply-penalty-info-href"
                to="/services/undersupply/penaltyregistry"
            >
                Реестр штрафов
            </NavLink>
        </div>
    )
}

export default MenuTableSupplierContainer
