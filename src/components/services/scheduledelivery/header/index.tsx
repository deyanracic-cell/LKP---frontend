import './style.css'
import { Button, PageHeader, Tooltip} from 'antd'
import { ReactComponent as FilterIcon } from 'icons/filter.svg'
import { ReactComponent as RefreshIcon } from 'icons/refresh.svg'
import { PageHeaderScheduleDeliveryFormPropsType } from 'types'

function PageHeaderScheduleDeliveryForm(
    props: PageHeaderScheduleDeliveryFormPropsType
) {
    return (
        <PageHeader
            className="site-page-header"
            backIcon={false}
            title="ГРАФИК ДОСТАВКИ"
            subTitle={[
                <Tooltip title="Фильтры" key="filter">
                    <Button
                        className="button-filter"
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
                            props.refreshTableContent()
                        }}
                    />
                </Tooltip>,
            ]}
        />
    )
}

export default PageHeaderScheduleDeliveryForm
