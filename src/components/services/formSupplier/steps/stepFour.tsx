/* eslint-disable @typescript-eslint/no-explicit-any */
import { FileExcelOutlined } from "@ant-design/icons"
import type { UploadRequestOption } from "rc-upload/lib/interface"
import {
    ProCard,
    ProFormItem,
    ProFormUploadButton,
    StepsForm,
} from "@ant-design/pro-components"
import React, { memo } from "react"
import { Button, UploadFile } from "antd/lib"
import { IFilesSystemsResponse } from "api/formSupplier/types"
import "../styles.css"

interface IFormSupplierStepFourProps {
    disabledForm: boolean
    blockingFiled: boolean | undefined
    priceListTemplateLink: string | null
    filesResponse: IFilesSystemsResponse | undefined
    returnFileList(codeFile: string): UploadFile<any>[]
    uploadFile(options: UploadRequestOption<any>, codeFile: string): void
    deleteFile(file: UploadFile<File>): Promise<boolean | void>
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
                            variant="outlined"
                        >
                            cкачать
                        </Button>
                    ) : (
                        <Button
                            type="link"
                            rel="noreferrer"
                            icon={<FileExcelOutlined />}
                            color="default"
                            variant="outlined"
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
                    {props.filesResponse?.data.map((f) => {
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
                                name={["files", f.code]}
                                max={1}
                                fileList={props.returnFileList(f.code)}
                                fieldProps={{
                                    customRequest: (
                                        options: UploadRequestOption<any>
                                    ) => {
                                        return props.uploadFile(options, f.code)
                                    },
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
