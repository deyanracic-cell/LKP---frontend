import React, { useEffect, useState } from 'react';

import { PlusOutlined } from '@ant-design/icons';
import type { GetProp, UploadFile, UploadProps } from 'antd';
import { Image, message, Upload } from 'antd';

type FileType = Parameters<GetProp<UploadProps, 'beforeUpload'>>[0];

interface IMerchandiserPhotoFieldProps {
    disabled?: boolean;
    /** уже сохранённое фото (base64) — чтобы показать при редактировании */
    value?: string | null;
    /** отдаём родителю { base64, fileName } или { null, null } при удалении */
    onChange?: (base64: string | null, fileName: string | null) => void;
}

const getBase64 = (file: FileType): Promise<string> =>
    new Promise((resolve, reject) => {
        const reader = new FileReader();
        reader.readAsDataURL(file);
        reader.onload = () =>
            resolve((reader.result as string).replace(/^data:image\/\w+;base64,/, ''));
        reader.onerror = reject;
    });

const MAX_FILE_SIZE_MB = 1;

export const MerchandiserPhotoField = ({
    disabled,
    value,
    onChange,
}: IMerchandiserPhotoFieldProps) => {
    const [fileList, setFileList] = useState<UploadFile[]>([]);
    const [previewOpen, setPreviewOpen] = useState(false);
    const [previewImage, setPreviewImage] = useState('');

    /* редактирование: показать фото, если пришло через prop value */
    useEffect(() => {
        if (value) {
            setFileList([
                {
                    uid: '-1',
                    name: 'photo',
                    status: 'done',
                    url: `data:image/jpeg;base64,${value}`,
                },
            ]);
        } else {
            setFileList([]);
        }
    }, [value]);

    /* ——— превью по клику ——— */
    const handlePreview = async (file: UploadFile) => {
        if (!file.url && !file.preview && file.originFileObj) {
            file.preview = `data:image/jpeg;base64,${await getBase64(
                file.originFileObj as FileType,
            )}`;
        }
        setPreviewImage(file.url || (file.preview as string));
        setPreviewOpen(true);
    };

    /* ——— читаем файл, отдаём base64, но НЕ грузим в сеть ——— */
    const beforeUpload: UploadProps['beforeUpload'] = async (file) => {
        const isAllowedType =
            file.type === 'image/png' ||
            file.type === 'image/jpeg' ||
            /\.(png|jpg|jpeg)$/i.test(file.name);

        if (!isAllowedType) {
            message.error('Можно загружать только файлы PNG или JPG');
            return Upload.LIST_IGNORE;
        }

        // --- размер: не больше 10 МБ ---
        const isSizeOk = file.size <= MAX_FILE_SIZE_MB * 1024 * 1024;

        if (!isSizeOk) {
            message.error(`Размер файла не должен превышать ${MAX_FILE_SIZE_MB} МБ`);
            return Upload.LIST_IGNORE;
        }

        try {
            const b64 = await getBase64(file);
            const dataUrl = `data:${file.type || 'image/jpeg'};base64,${b64}`;

            /* сообщаем наверх */
            onChange?.(b64, file.name); // ←

            /* визуальное превью */
            setFileList([
                {
                    uid: file.uid,
                    name: file.name,
                    status: 'done',
                    url: dataUrl,
                },
            ]);
        } catch {
            message.error('Не удалось прочитать файл');
        }

        return Upload.LIST_IGNORE; // стопим Upload
    };

    /* ——— удаление ——— */
    const onRemove: UploadProps['onRemove'] = () => {
        // ←
        onChange?.(null, null); // очищаем оба поля
        setFileList([]);
        return true;
    };

    /* фиктивный customRequest, чтобы Upload не пытался сделать XHR */
    const dummyRequest: UploadProps['customRequest'] = ({ onSuccess }) => {
        onSuccess?.({}, new XMLHttpRequest());
    };

    const uploadButton = (
        <button style={{ border: 0, background: 'none' }} type="button">
            <PlusOutlined />
            <div style={{ marginTop: 8 }}>Фото</div>
        </button>
    );

    return (
        <>
            <Upload
                listType="picture-card"
                fileList={fileList}
                beforeUpload={beforeUpload}
                customRequest={dummyRequest}
                onPreview={handlePreview}
                onRemove={onRemove}
                maxCount={1}
                multiple={false}
                accept=".png,.jpg,.jpeg,image/png,image/jpeg"
                disabled={disabled}
            >
                {fileList.length ? null : uploadButton}
            </Upload>

            {previewImage && (
                <Image
                    wrapperStyle={{ display: 'none' }}
                    preview={{
                        visible: previewOpen,
                        src: previewImage,
                        onVisibleChange: setPreviewOpen,
                        afterOpenChange: (v) => !v && setPreviewImage(''),
                    }}
                    src={previewImage}
                />
            )}
        </>
    );
};
