import './style.css'
import { Button, PageHeader, Tooltip, Radio} from 'antd'
import { ReactComponent as FilterIcon } from 'icons/filter.svg'
import { ReactComponent as RefreshIcon } from 'icons/refresh.svg'
import { PageHeaderScheduleDeliveryFormPropsType,
    mapPeriodsSchedule } from 'types'


function PageHeaderScheduleDeliveryForm(
    props: PageHeaderScheduleDeliveryFormPropsType
) {
    const options :any = []
    mapPeriodsSchedule().forEach((value, key) => {             
        options.push({label: key.toUpperCase(), value: key})
    })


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
                            props.refreshTableScheduleCommon()
                        }}
                    />
                </Tooltip>,
            ]}
            extra={
                <Radio.Group
                className="ant-page-header-heading-title"
                options={options}
                onChange={props.handleChangeTagsPeriod}
                value={props.selectedTags}
                optionType="button"
                />
            }
        />
    )
}

export default PageHeaderScheduleDeliveryForm
