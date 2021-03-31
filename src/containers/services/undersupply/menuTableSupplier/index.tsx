import React, { useEffect, useState } from 'react'
import MenuForm from 'components/services/undersupply/menuTableSupplier'
import { message } from 'antd'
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
import { useFetch } from 'hooks'
import { checkFetchResponse, openNotification } from 'modules/common'

const excelMimeTypes = [
    'application/vnd.ms-excel',
    'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
]

const base64ToBlob = (b64Data: string, contentType = '', sliceSize = 512) => {
    const byteCharacters = atob(b64Data)
    const byteArrays = []

    for (let offset = 0; offset < byteCharacters.length; offset += sliceSize) {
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

const fileToBase64 = async (file: any) =>
    new Promise((resolve, reject) => {
        const reader = new FileReader()
        reader.readAsDataURL(file)
        reader.onload = () => resolve(reader.result)
        reader.onerror = (error) => reject(error)
        return reader
    })

function MenuTableSupplierContainer(
    props: MenuTableSupplierContainerPropsType
) {
    const dispatch = useDispatch()
    const [parametersVisible, setParametersVisible] = useState(false)

    const {
        response: excelDownloadResponse,
        performFetch: excelDownloadPerformFetch,
    } = useFetch(UNDERSUPPLY_EXCEL_SUPPLIER_DOWNLOAD)
    const {
        response: excelUploadResponse,
        performFetch: excelUploadPerformFetch,
    } = useFetch(UNDERSUPPLY_EXCEL_UPLOAD)

    useEffect(() => {
        const checkResult = checkFetchResponse(excelDownloadResponse)
        if (checkResult.loading) return
        if (checkResult.error) {
            dispatch(undersupplyActions.loading(false))
            openNotification('error', 'Ошибка', checkResult.message)
            return
        }
        if (checkResult.data === undefined) return
        downloadExcel(checkResult.data)
        dispatch(undersupplyActions.loading(false))
    }, [excelDownloadResponse])

    useEffect(() => {
        const checkResult = checkFetchResponse(excelUploadResponse)
        if (checkResult.loading) return
        if (checkResult.error) {
            dispatch(undersupplyActions.loading(false))
            openNotification('error', 'Ошибка', checkResult.message)
            return
        }
        if (checkResult.data === undefined) return
        dispatch(
            undersupplyActions.getTableContent({
                supplierCode: props.currentSupplier.id,
                orderStatus: props.status.id,
                startDate: props.period.startDate.dateString,
                endDate: props.period.endDate.dateString,
            })
        )
        dispatch(undersupplyActions.loading(false))
    }, [excelUploadResponse])

    const handleClick = (event: any) => {
        //console.log('click ', e.key);
        switch (event.key) {
            case 'param':
                if (parametersVisible) return
                setParametersVisible(true)
                break
            case 'excelDownload':
                dispatch(undersupplyActions.loading(true))
                excelDownloadPerformFetch({
                    parameters: [
                        props.status.id,
                        props.currentSupplier.id,
                        'null',
                        'null',
                        'null',
                        'null',
                    ],
                })
                break
            default:
                break
        }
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

    const downloadExcel = (data: string) => {
        const blob = base64ToBlob(data, excelMimeTypes[1])
        const blobUrl = URL.createObjectURL(blob)
        const link: any = document.getElementById('undersupplyDownloadExcel')
        if (link === null) return
        link.href = blobUrl
        link.download = `Недопоставки_${props.currentSupplier.value}.xlsx`
        link.click()
        URL.revokeObjectURL(blobUrl)
    }

    const uploadExcel = async (options: UploadCustomRequestType) => {
        const { file } = options
        await fileToBase64(file)
            .then(async (fileBase64: string | unknown) => {
                if (typeof fileBase64 !== 'string') return
                const k = 'base64,'
                const i = fileBase64.indexOf(k)
                if (i === -1) return
                dispatch(undersupplyActions.loading(true))
                excelUploadPerformFetch({
                    data: {
                        isSupplier: true,
                        data: fileBase64.slice(i + k.length),
                    },
                })
            })
            .catch((e) => {
                dispatch(undersupplyActions.loading(false))
                openNotification('error', 'Ошибка', e)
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
