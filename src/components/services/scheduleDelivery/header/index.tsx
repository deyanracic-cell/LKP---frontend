import { Button, Dropdown, Menu, PageHeader, Tooltip } from 'antd'
import './style.css'
import { ReactComponent as FilterIcon } from 'icons/filter.svg'
import { ReactComponent as RefreshIcon } from 'icons/refresh.svg'
import { IPageHeaderScheduleDeliveryForm } from 'types'
import { ReactComponent as ExcelIcon } from 'icons/excel.svg'
import { ReactComponent as ManualIcon } from 'icons/manual.svg'
import { SettingOutlined, EditOutlined, PlusOutlined, PlusCircleOutlined    } from '@ant-design/icons'

export const PageHeaderScheduleDeliveryForm: React.FC<
    IPageHeaderScheduleDeliveryForm
> = (props) => {
    // const menu = (
    //     <Menu
    //         onClick={(e) => {
    //             props.handleClickAddConditions(e)
    //         }}   
    //         items={[
    //             {
    //                 label: "Добавить заявку на общие условия",
    //                 key:"common",
    //                 icon: (<EditOutlined  />)
    //             },
    //             {
    //                 label: "Добавить заявку по индивидуальному графику",
    //                 key:"notCommon",
    //                 icon: (<PlusOutlined  />)
    //             }
    //         ]}
    //     />
    // )
    return (
        <PageHeader
            className="schedule-page-header"
            backIcon={false}
            title="ПОСТАВКА"
            subTitle={[
                ['conditions', 'applications'].includes(props.activeTab) ?
                    <Tooltip title="Добавить условия поставки" key="add">
                        {/* <Dropdown overlay={menu} trigger={['click']}> */}
                            <Button
                                onClick={(e) => {
                                    props.handleClickAddConditions(e)
                                }} 
                                icon={<PlusCircleOutlined style={{color: 'var(--COLOR_GREEN_BUTTON)', fontSize: 15, verticalAlign: 'middle'}}   />}
                            >ИЗМЕНИТЬ</Button>
                        {/* </Dropdown> */}
                    </Tooltip>
                :
                '',
                <Tooltip title="Фильтры" key="filter">
                    <Button
                        className={
                            props.stateCommon.checkStores.length !==
                            props.stateCommon.availableStores.length
                                ? 'button-active'
                                : ''
                        }
                        icon={<FilterIcon />}
                        ghost={true}
                        shape="circle"
                        onClick={() => {
                            props.setParametersVisible(true)
                        }}
                    />
                </Tooltip>,
                <Tooltip title="Обновить" key="refresh">
                    <Button
                        className="button-refresh"
                        icon={<RefreshIcon />}
                        ghost={true}
                        shape="circle"
                        onClick={() => {
                            props.refreshTbls()
                        }}
                    />
                </Tooltip>,
                ['conditions', 'schedule'].includes(props.activeTab) ?
                    <Tooltip title="Выгрузить" key="excel">
                        <Button
                            className="button-excel"
                            icon={<ExcelIcon />}
                            ghost={true}
                            onClick={(e) => {
                                props.handleClickExcel(e)
                            }}
                            shape="circle"
                        ></Button>
                    </Tooltip>
                :
                '',
                props.activeTab === 'conditions' ?
                    <Tooltip title="Настройки" key="settings">
                        <Button
                            icon={<SettingOutlined style={{color: 'var(--COLOR_PRIMARY_BUTTON)', fontSize: 21}} />}
                            ghost={true}
                            shape="circle"
                            onClick={() => {
                                    props.setSettingsVisible(true)
                            }}
                        />
                    </Tooltip>
                :
                '',
                props.instruction ? (
                    <Tooltip title="Инструкция" key="manual">
                        <a
                            key="instruction"
                            download
                            target="_blank"
                            rel="noreferrer"
                            href={props.instruction}
                        >
                            <Button
                                icon={<ManualIcon />}
                                ghost={true}
                                shape="circle"
                            />
                        </a>
                    </Tooltip>
                ) : (
                    ''
                ),
                <a
                    key="ref"
                    hidden={true}
                    download
                    href="# top"
                    id="scheduleDownloadExcel"
                >

                </a>,
            ]}
        />
    )
}
