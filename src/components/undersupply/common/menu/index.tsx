import { Menu, Upload } from 'antd'
import {
    PieChartOutlined,
    SettingOutlined,
    FileExcelOutlined,
    AlertOutlined,
    UploadOutlined,
    DownloadOutlined,
} from '@ant-design/icons'
import React from 'react'
import ParametersContainer from 'containers/services/undersupply/common/menu/parameters'
import { MenuFormPropsType } from 'types'
import './styles.css'

const { SubMenu } = Menu

function MenuForm(props: MenuFormPropsType) {
    return (
        <Menu
            className="undersupply-menu"
            theme="light"
            mode="horizontal"
            onClick={props.handleClick}
        >
            <Menu.Item key="param" icon={<SettingOutlined />}>
                <ParametersContainer
                    parametersVisible={props.parametersVisible}
                    setParametersVisible={props.setParametersVisible}
                />
                Параметры
            </Menu.Item>
            <Menu.Item key="fine" icon={<AlertOutlined />}>
                Реестр штрафов
            </Menu.Item>
            <SubMenu
                disabled={props.excelSubMenuDisabled}
                key="excel"
                icon={<FileExcelOutlined />}
                title="Excel"
            >
                <Menu.Item key="excelUpload">
                    <Upload
                        accept={props.excelMimeTypes.toString()}
                        customRequest={props.uploadExcel}
                        beforeUpload={props.beforeUpload}
                        onChange={props.onChangeUpload}
                        showUploadList={false}
                    >
                        <UploadOutlined />
                        Загрузить
                    </Upload>
                </Menu.Item>
                <Menu.Item key="excelDownload">
                    <DownloadOutlined />
                    Выгрузить
                </Menu.Item>
            </SubMenu>
            <SubMenu
                key="reports"
                icon={<PieChartOutlined />}
                title="Аналитика"
            >
                <Menu.ItemGroup title="Уровень сервиса">
                    <Menu.Item key="serviceLevelFull">Полный</Menu.Item>
                    <Menu.Item key="serviceLevelBrief">Краткий</Menu.Item>
                    <Menu.Item key="serviceLevelFinal">Итоговый</Menu.Item>
                </Menu.ItemGroup>
                <Menu.ItemGroup title="Анализ причин недопоставок">
                    <Menu.Item key="gtrh">График по причинам</Menu.Item>
                    <Menu.Item key="hrth">График причин по сегментам</Menu.Item>
                </Menu.ItemGroup>
            </SubMenu>
            <a
                hidden={true}
                download
                href="#"
                id="undersupplyDownloadExcel"
            ></a>
        </Menu>
    )
}

export default MenuForm
