/* eslint-disable @typescript-eslint/no-explicit-any */
// eslint-disable-next-line import/no-extraneous-dependencies
import { FileExcelOutlined } from "@ant-design/icons"
import { Upload } from "antd"
import type { UploadRequestOption } from "rc-upload/lib/interface"
import {
    ProCard,
    ProFormItem,
    ProFormUploadButton,
    StepsForm,
} from "@ant-design/pro-components"
import React, { memo } from "react"
import { Button } from "antd/lib"
import { IFormSupplierStepFourProps } from "types"
import { openNotification } from "modules/common"
import "../styles.css"

const handleBeforeUploadFile = (file: File, onInvalid?: () => void) => {
    if (!file) {
        return Upload.LIST_IGNORE
    }

    const extension = file.name?.split(".")?.pop()?.toLowerCase()
    const forbiddenExt = ["pptx", "exe"]

    if (extension && forbiddenExt.includes(extension)) {
        openNotification(
            "error",
            "Ошибка",
            "Загрузка файлов с расширением PPTX, EXE не допускается. Измените формат прикладываемых файлов"
        )

        onInvalid?.()
        return Upload.LIST_IGNORE
    }

    return true
}

export const FormSupplierStepFour: React.FC<IFormSupplierStepFourProps> = memo(
    (props) => {
        return (
            <StepsForm.StepForm
                className="FormSupplierComponent__step"
                name="step4"
                title="Дополнительные документы"
                disabled={props.disabledForm}
                scrollToFirstError
            >
                <ProFormItem
                    label={
                        <p className="FormSupplierComponent__subtitle">
                            Шаблон прайс-листа
                        </p>
                    }
                >
                    {props.priceListTemplateLink ? (
                        <Button
                            type="link"
                            href={props.priceListTemplateLink}
                            target="_blank"
                            rel="noreferrer"
                            download
                            icon={<FileExcelOutlined />}
                            color="default"
                            // variant="outlined"
                        >
                            cкачать
                        </Button>
                    ) : (
                        <Button
                            type="link"
                            rel="noreferrer"
                            icon={<FileExcelOutlined />}
                            color="default"
                            // variant="outlined"
                        >
                            отсутствует файл
                        </Button>
                    )}
                </ProFormItem>

                <ProCard
                    title="Добавить файлы"
                    bordered
                    headerBordered
                    className="FormSupplierComponent__download"
                >
                    {props.filesResponse?.map((f) => {
                        const formFieldName = ["files", f.code] as const

                        return (
                            <ProFormUploadButton
                                className="FormSupplierComponent__downloadButton"
                                disabled={props.blockingFiled}
                                key={f.code}
                                title="Загрузить"
                                label={
                                    <p className="FormSupplierComponent__subtitle">
                                        {f.title}
                                    </p>
                                }
                                name={formFieldName}
                                max={1}
                                fileList={props.returnFileList(f.code) || []}
                                fieldProps={{
                                    beforeUpload: (file) =>
                                        handleBeforeUploadFile(file, () => {
                                            props.formMapRef?.current?.[3]?.current?.setFieldValue(
                                                formFieldName,
                                                undefined
                                            )
                                            props.formMapRef?.current?.[3]?.current?.validateFields(
                                                [formFieldName]
                                            )
                                        }),
                                    customRequest: (
                                        options: UploadRequestOption
                                    ) => props.uploadFile(options, f.code),
                                    onRemove: props.deleteFile,
                                }}
                                rules={[
                                    {
                                        required: f.required,
                                        message: "Загрузите обязательный файл",
                                    },
                                ]}
                            />
                        )
                    })}
                </ProCard>
            </StepsForm.StepForm>
        )
    }
)
