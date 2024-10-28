import React, { useEffect, useState } from 'react'
import { PlusOutlined } from '@ant-design/icons'
import { Image, Row, Upload } from 'antd'
import type { GetProp, UploadFile, UploadProps } from 'antd'
import { useAppDispatch } from 'redux/store'
import { outsourcingActions } from 'redux/actions'
import { useSelector } from 'react-redux'
import { IRootState } from 'redux/reducers/state'
import { BASE_URL } from 'modules/api'

type FileType = Parameters<GetProp<UploadProps, 'beforeUpload'>>[0]

const getBase64 = (file: FileType): Promise<string> =>
    new Promise((resolve, reject) => {
        const reader = new FileReader()
        reader.readAsDataURL(file)
        reader.onload = () => resolve(reader.result as string)
        reader.onerror = (error) => reject(error)
    })

const base64Prefix = 'data:image/png;base64,'
const getPreviewData = (data: string): string => {
    return `${base64Prefix}${data}`
}

export const UploadPhoto: React.FC = () => {
    const dispatch = useAppDispatch()
    const state = useSelector((state: IRootState) => state.outsourcing)
    const [previewOpen, setPreviewOpen] = useState(false)
    const [previewImage, setPreviewImage] = useState(state.employeePhoto)
    const [fileList, setFileList] = useState<UploadFile[]>(
        state.employeePhoto
            ? [
                  {
                      uid: '-1',
                      name: 'photo.png',
                      status: 'done',
                      thumbUrl: getPreviewData(state.employeePhoto),
                  },
              ]
            : []
    )

    useEffect(() => {
        if (!state.employeePhoto) setFileList([])
    }, [state])

    const handlePreview = async (file: UploadFile) => {
        if (!file.url && !file.preview && file.originFileObj) {
            file.preview = await getBase64(file.originFileObj as FileType)
        } else {
            file.preview = getPreviewData(state.employeePhoto)
        }

        setPreviewImage(file.url || (file.preview as string))
        setPreviewOpen(true)
    }

    function photoUploadSuccessCallback(result: string) {
        dispatch(
            outsourcingActions.setEmployeePhoto(
                result.replace(base64Prefix, '')
            )
        )
    }

    const handleChange: UploadProps['onChange'] = ({
        fileList: newFileList,
        file,
    }) => {
        if (newFileList.length > 0) {
            getBase64(file.originFileObj as FileType).then(
                photoUploadSuccessCallback
            )
        } else {
            dispatch(outsourcingActions.setEmployeePhoto(''))
        }
        setFileList(newFileList)
    }

    const uploadButton = (
        <button style={{ border: 0, background: 'none' }} type="button">
            <PlusOutlined />
            <div style={{ marginTop: 8 }}>Фото</div>
        </button>
    )

    return (
        <Row justify={"center"}>
            <Upload
                action={`${BASE_URL}/api/v1.0/outsourcing/employee/upload`} //Немного липкого
                listType="picture-card"
                fileList={fileList}
                onPreview={handlePreview}
                onChange={handleChange}
                maxCount={1}
                multiple={false}
                accept=".png,.jpg,.jpeg"
            >
                {fileList.length > 0 ? null : uploadButton}
            </Upload>

            <Image
                wrapperStyle={{ display: 'none' }}
                preview={{
                    visible: previewOpen,
                    onVisibleChange: (visible) => setPreviewOpen(visible),
                    afterOpenChange: (visible) =>
                        !visible && setPreviewImage(''),
                }}
                src={previewImage}
            />
        </Row>
    )
}
