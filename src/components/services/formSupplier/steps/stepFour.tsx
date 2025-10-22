import { FC, memo } from 'react';

import { FileExcelOutlined } from '@ant-design/icons';
import { ProCard, ProFormItem, ProFormUploadButton, StepsForm } from '@ant-design/pro-components';
import { Upload } from 'antd';
import { Button } from 'antd/lib';
import { IFileList } from 'api/formSupplier/types';
import { openNotification } from 'modules/common';
import type { UploadRequestOption } from 'rc-upload/lib/interface';
import { IFormSupplierStepFourProps } from 'types';
import { computeFileHash } from 'utils/computeFileHash';
import { sizeExceedLimit } from 'utils/sizeExceedLimit';

import '../styles.css';

const FORBIDDEN_EXT = ['pptx', 'exe'];

const handleBeforeUploadFile = async (
    file: File,
    fileUploadList: IFileList[],
    onInvalid?: () => void,
) => {
    if (!file) {
        return Upload.LIST_IGNORE;
    }

    if (sizeExceedLimit(file, 10)) {
        openNotification('error', 'Ошибка', `Размер файла не должен превышать 10MB`);
        onInvalid?.();
        return Upload.LIST_IGNORE;
    }

    const extension = file.name?.split('.')?.pop()?.toLowerCase();
    if (extension && FORBIDDEN_EXT.includes(extension)) {
        openNotification(
            'error',
            'Ошибка',
            'Загрузка файлов с расширением PPTX, EXE не допускается. Измените формат прикладываемых файлов',
        );
        onInvalid?.();
        return Upload.LIST_IGNORE;
    }

    const fileHash = await computeFileHash(file);
    const duplicate = fileUploadList.find((f) => f.hash === fileHash);
    if (duplicate) {
        openNotification('error', 'Ошибка', `Файл ${duplicate.fileUserName} уже загружен`);
        onInvalid?.();
        return Upload.LIST_IGNORE;
    }

    return true;
};

export const FormSupplierStepFour: FC<IFormSupplierStepFourProps> = memo((props) => {
    return (
        <StepsForm.StepForm
            className="FormSupplierComponent__step"
            name="step4"
            title="Дополнительные документы"
            disabled={props.disabledForm}
            scrollToFirstError
        >
            <ProFormItem
                label={<p className="FormSupplierComponent__subtitle">Шаблон прайс-листа</p>}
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
                        onClick={() => {
                            openNotification(
                                'info',
                                '',
                                'При заполнении шаблона прайс-листа изменять содержание таблицы не допускается',
                            );
                        }}
                    >
                        cкачать
                    </Button>
                ) : (
                    <Button
                        type="link"
                        rel="noreferrer"
                        icon={<FileExcelOutlined />}
                        color="default"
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
                    const formFieldName = ['files', f.code] as const;

                    return (
                        <ProFormUploadButton
                            className="FormSupplierComponent__downloadButton"
                            disabled={props.blockingFiled}
                            key={f.code}
                            title="Загрузить"
                            label={<p className="FormSupplierComponent__subtitle">{f.title}</p>}
                            name={formFieldName}
                            max={1}
                            fileList={props.returnFileList(f.code) || []}
                            fieldProps={{
                                beforeUpload: (file) =>
                                    handleBeforeUploadFile(file, props.fileUploadList, () => {
                                        props.formMapRef?.current?.[3]?.current?.setFieldValue(
                                            formFieldName,
                                            undefined,
                                        );
                                        props.formMapRef?.current?.[3]?.current?.validateFields([
                                            formFieldName,
                                        ]);
                                    }),
                                customRequest: (options: UploadRequestOption) =>
                                    props.uploadFile(options, f.code),
                                onRemove: props.deleteFile,
                            }}
                            rules={[
                                {
                                    required: f.required,
                                    message: 'Загрузите обязательный файл',
                                },
                            ]}
                        />
                    );
                })}
            </ProCard>
        </StepsForm.StepForm>
    );
});
