/* eslint-disable */

import React, { useEffect, useState } from "react"
import { PlusOutlined } from "@ant-design/icons"
import { Image, Row, Upload, UploadFile, UploadProps } from "antd"
import { BASE_URL } from "modules/api"
import type { GetProp } from "antd"
import { useAppDispatch } from "redux/store"
import { outsourcingActions } from "redux/actions"
import { FormInstance } from "antd/lib/form"
import { useSelector } from "react-redux"
import { IRootState } from "redux/reducers/state"

type FileType = Parameters<GetProp<UploadProps, "beforeUpload">>[0]

const getBase64 = (file: FileType): Promise<string> =>
    new Promise((resolve, reject) => {
        const reader = new FileReader()
        reader.readAsDataURL(file)
        reader.onload = () => resolve(reader.result as string)
        reader.onerror = (error) => reject(error)
    })

interface UploadPhotoProps {
    isEdit: boolean
    form: FormInstance<any>
    visible: boolean
}

export const UploadPhoto: React.FC<UploadPhotoProps> = ({
    isEdit,
    form,
    visible,
}) => {
    const dispatch = useAppDispatch()
    const [previewOpen, setPreviewOpen] = useState(false)
    const [previewImage, setPreviewImage] = useState<string | undefined>("")
    const [fileList, setFileList] = useState<UploadFile[]>([])
    const { currentEmployeeUpdateGuid, employeePhoto } = useSelector(
        (state: IRootState) => state.outsourcing
    )

    useEffect(() => {
        if (!visible) {
            //очищаем fileList при закрытии модального окна
            setFileList([])
        }
    }, [visible])
    useEffect(() => {
        if (isEdit) {
            //получаем изображение из outsourcing.employeePhoto
            if (employeePhoto) {
                const mimeType = employeePhoto.startsWith("data:image/")
                    ? ""
                    : "data:image/jpeg;base64,"
                setPreviewImage(`${mimeType}${employeePhoto}`)
                //устанавливаем fileList с уже загруженной картинкой
                setFileList([
                    {
                        uid: "-1",
                        name: "photo",
                        status: "done",
                        thumbUrl: `${mimeType}${employeePhoto}`,
                    },
                ])
            }
        }
    }, [isEdit, form, currentEmployeeUpdateGuid, employeePhoto])

    const handlePreview = async (file: UploadFile) => {
        if (!file.url && !file.preview && file.originFileObj) {
            file.preview = await getBase64(file.originFileObj as FileType)
        }
        setPreviewImage(file.url || (file.preview as string))
        setPreviewOpen(true)
    }

    const handleChange: UploadProps["onChange"] = ({
        fileList: newFileList,
        file,
    }) => {
        if (newFileList.length > 0) {
            getBase64(file.originFileObj as FileType).then((result) => {
                dispatch(
                    outsourcingActions.setEmployeePhoto(
                        result.replace(/^data:image\/\w+;base64,/, "")
                    )
                )
            })
        } else {
            dispatch(outsourcingActions.setEmployeePhoto(""))
        }
        setFileList(newFileList)
    }

    const uploadButton = (
        <button style={{ border: 0, background: "none" }} type="button">
            <PlusOutlined />
            <div style={{ marginTop: 8 }}>Фото</div>
        </button>
    )

    return (
        <Row justify={"center"}>
            <Upload
                action={`${BASE_URL}/api/v1.0/outsourcing/employee/upload`}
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

            {previewImage && (
                <Image
                    wrapperStyle={{ display: "none" }}
                    preview={{
                        visible: previewOpen,
                        onVisibleChange: (visible) => setPreviewOpen(visible),
                        afterOpenChange: (visible) =>
                            !visible && setPreviewImage(""),
                    }}
                    src={previewImage}
                />
            )}
        </Row>
    )
}
