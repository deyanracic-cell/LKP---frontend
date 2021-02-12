import {Menu, Select, Dropdown,  } from 'antd';
import {
    PieChartOutlined,
    SettingOutlined,
    FileExcelOutlined,
    AlertOutlined
} from '@ant-design/icons';
import React, {Fragment} from "react";
import ParametersContainer from "../../../../containers/undersupply/common/menu/parameters";

const {SubMenu} = Menu;
const { Option } = Select;


function MenuForm(props: any) {

    const menu = (
        <Menu onClick={() => {}}>
            <Menu.Item key="1">
                1st menu item
            </Menu.Item>
            <Menu.Item key="2">
                2nd menu item
            </Menu.Item>
            <Menu.Item key="3">
                3rd menu item
            </Menu.Item>
        </Menu>
    );

    return (
        <Menu
            theme="light"
            mode="horizontal"
            onClick={props.handleClick}
        >
            <Menu.Item key="param" icon={<SettingOutlined/>}>
                <ParametersContainer
                    parametersVisible={props.parametersVisible}
                    setParametersVisible={props.setParametersVisible}
                />
                Параметры
            </Menu.Item>
            <SubMenu key="excel" icon={<FileExcelOutlined/>} title="Excel">
                <Menu.Item key="excelLoad">Загрузить</Menu.Item>
                <Menu.Item key="excelSave">Сохранить</Menu.Item>
            </SubMenu>
            <SubMenu key="reports" icon={<PieChartOutlined/>} title="Аналитика">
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
            <Menu.Item key="fine" icon={<AlertOutlined/>}>
                Штрафы
            </Menu.Item>
        </Menu>
    );
}

export default MenuForm;