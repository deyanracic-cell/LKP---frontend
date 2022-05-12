import { Button, PageHeader, Tooltip } from 'antd'
import './style.css'
import { ReactComponent as FilterIcon } from 'icons/filter.svg'
import { ReactComponent as RefreshIcon } from 'icons/refresh.svg'
import { IPageHeaderScheduleDeliveryForm } from 'types'
import { ReactComponent as ExcelIcon } from 'icons/excel.svg'
import { ReactComponent as ManualIcon } from 'icons/manual.svg'
import { SettingOutlined } from '@ant-design/icons'
import { Link } from 'react-router-dom'
import { openNotification } from 'modules/common'

export const PageHeaderScheduleDeliveryForm: React.FC<
    IPageHeaderScheduleDeliveryForm
> = (props) => {
    return (
        <PageHeader
            className="schedule-page-header"
            backIcon={false}
            title="ПОСТАВКА"
            subTitle={[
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
                </Tooltip>,
                props.instruction ? (
                    <Tooltip title="Инструкция" key="manual">
                        <Link to={props.instruction} target="_blank" download>
                            <Button
                                icon={<ManualIcon />}
                                ghost={true}
                                shape="circle"
                            />
                        </Link>
                    </Tooltip>
                ) : (
                    ''
                ),
                // props.activeTab === 'conditions' ?
                <Tooltip title="Настройки" key="settings">
                    <Button
                        icon={<SettingOutlined style={{color: 'var(--COLOR_PRIMARY_BUTTON)'}} />}
                        ghost={true}
                        shape="circle"
                        onClick={() => {
                            if (props.activeTab !== 'conditions'){
                                openNotification("error","Ошибка", "Для выбранной вкладки нет настроек!")

                            }
                            else{
                                props.setSettingsVisible(true)
                            }
                        }}
                    />
                </Tooltip>,
                // :
                // '',
                <a
                    key="ref"
                    hidden={true}
                    download
                    href="# top"
                    id="scheduleDownloadExcel"
                ></a>,
            ]}
        />
    )
}
