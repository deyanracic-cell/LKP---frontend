import { Button, PageHeader, Tooltip} from 'antd'
import './style.css'
import { ReactComponent as FilterIcon } from 'icons/filter.svg'
import { ReactComponent as RefreshIcon } from 'icons/refresh.svg'
import { IHeaderComponent, } from 'types'


export const HeaderComponent: React.FC<IHeaderComponent> = (props:IHeaderComponent) => {
    return (
        <PageHeader
            className="invoice-page-header"
            backIcon={false}
            title="ДИСПЕТЧЕР ДОКУМЕНТОВ"
            subTitle={[
                <Tooltip title="Фильтры" key="filter">
                    <Button
                        // className={props.stateSchedule.checkShops.length !== props.stateSchedule.availableShops.length ? "button-active" : ""}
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
            ]}
        />
    )
}
