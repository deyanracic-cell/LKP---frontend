import React, {useState} from "react";
import MenuForm from "components/undersupply/common/menu";
import {message} from "antd";
import api from "modules/api";
import {UNDERSUPPLY_EXCEL_UPLOAD} from "modules/endpoints";
import {undersupplyActions} from "redux/actions";
import {useDispatch} from "react-redux";
import {MenuContainerPropsType, UploadCustomRequestType} from "types";

function MenuContainer(props: MenuContainerPropsType) {

    const dispatch = useDispatch()
    const [parametersVisible, setParametersVisible] = useState(false);

    const excelMimeTypes = [
        'application/vnd.ms-excel',
        'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet'
    ]

    const handleClick = (e: any) => {
        //console.log('click ', e);
        switch (e.key) {
            case 'param':
                if (parametersVisible) return;
                setParametersVisible(true);
                break;
            default:
                break;
        }
    }

    const toBase64 = async (file: any) => new Promise((resolve, reject) => {
        const reader = new FileReader();
        reader.readAsDataURL(file);
        reader.onload = () => resolve(reader.result);
        reader.onerror = error => reject(error);
        return reader
    });

    const beforeUpload = (file: any) => {
        const isExcel = excelMimeTypes.find((item) => item === file.type)
        if (isExcel === undefined) {
            message.error('Указан некорректный формат файла.');
        }
        return isExcel
    }

    const onChange = (info: any) => {
        console.log(typeof info)
        info.fileList.length = 0
    }

    const uploadExcel = async (options: UploadCustomRequestType) => {
        const {file} = options;
        await toBase64(file)
            .then(async (fileBase64: string | unknown) => {
                if (typeof fileBase64 !== 'string') return
                const k = 'base64,';
                const i = fileBase64.indexOf(k)
                if (i === -1) return
                const postParam = {
                    isSupplier: true,
                    data: fileBase64.slice(i + k.length)
                }
                dispatch(undersupplyActions.loading(true))
                await api.fetch(UNDERSUPPLY_EXCEL_UPLOAD, [], postParam)
                    .then((resp) => {
                        if (resp.resultCode === 0) {
                            dispatch(undersupplyActions.getTableContent({
                                supplierCode: props.currentSupplier.id,
                                orderStatus: props.status.id
                            }))
                        } else {
                            dispatch(undersupplyActions.loading(false))
                            message.error(resp.messages.toString())
                        }
                    })
                    .catch(e => {
                        dispatch(undersupplyActions.loading(false))
                        message.error(e)
                    })
            })
            .catch(e => {
                dispatch(undersupplyActions.loading(false))
                message.error(e)
            })
    }

    return (
        <MenuForm
            parametersVisible={parametersVisible}
            setParametersVisible={setParametersVisible}
            handleClick={handleClick}
            beforeUpload={beforeUpload}
            onChange={onChange}
            uploadExcel={uploadExcel}
            excelMimeTypes={excelMimeTypes}
        />
    );
}

export default MenuContainer;