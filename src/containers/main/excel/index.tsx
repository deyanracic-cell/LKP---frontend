/* eslint-disable */

import { openNotification } from 'modules/common';

export const excelMimeTypes = [
    'application/vnd.ms-excel',
    'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
];

export const base64ToBlob = (b64Data: string, contentType = '', sliceSize = 512) => {
    const byteCharacters = atob(b64Data);
    const byteArrays = [];

    for (let offset = 0; offset < byteCharacters.length; offset += sliceSize) {
        const slice = byteCharacters.slice(offset, offset + sliceSize);

        const byteNumbers = new Array(slice.length);
        for (let i = 0; i < slice.length; i++) {
            byteNumbers[i] = slice.charCodeAt(i);
        }

        const byteArray = new Uint8Array(byteNumbers);
        byteArrays.push(byteArray);
    }
    return new Blob(byteArrays, { type: contentType });
};

export const fileToBase64 = async (file: any) =>
    new Promise((resolve, reject) => {
        const reader = new FileReader();
        reader.readAsDataURL(file);
        // @ts-ignore
        reader.onload = () => resolve(reader.result);
        reader.onerror = (error) => reject(error);
        return reader;
    });

export const downloadFile = (
    data: string,
    contentType: string,
    linkDownload: string,
    funcAfter?: () => void,
) => {
    const blob = base64ToBlob(data, contentType);
    const blobUrl = URL.createObjectURL(blob);
    // const link: any = document.getElementById(hrefDownload);
    const link: any = document.createElement('a');
    if (link === null) return;
    link.href = blobUrl;
    link.download = linkDownload;
    document.body.appendChild(link);
    link.click();
    URL.revokeObjectURL(blobUrl);
    if (funcAfter) {
        funcAfter();
    }
    link.parentNode.removeChild(link);
};

export const downloadBlobFile = (
    blob: any,
    // contentType: string,
    linkDownload: string,
    funcAfter?: () => void,
) => {
    const blobUrl = URL.createObjectURL(blob);
    const link: any = document.createElement('a');
    if (link === null) return;
    link.href = blobUrl;
    link.download = linkDownload;
    document.body.appendChild(link);
    link.click();
    URL.revokeObjectURL(blobUrl);
    if (funcAfter) {
        funcAfter();
    }
    link.parentNode.removeChild(link);
};

export const downloadExcel = (
    data: string | undefined,
    linkDownload: string,
    funcAfter?: () => void,
) => {
    if (!data) {
        openNotification(
            'error',
            'Ошибка',
            'По установленным фильтрам данных для сохранения не обнаружено',
        );
        if (funcAfter) {
            funcAfter();
        }
        return;
    }
    downloadFile(data, excelMimeTypes[1], linkDownload, funcAfter);
};

export const beforeUploadExcel = (file: any) => {
    beforeUploadFile(file, excelMimeTypes);
};

export const beforeUploadFile = (file: any, types: string[] | undefined) => {
    const isRightType = types ? types.find((item: string) => item === file.type) : true;
    if (isRightType === undefined) {
        openNotification('error', 'Ошибка', 'Указан некорректный формат файла.');
    }
    return isRightType;
};

export const onChangeUpload = (info: any) => {
    info.fileList.length = 0;
};
