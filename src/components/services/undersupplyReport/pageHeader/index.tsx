import './style.css'
import { Button, PageHeader, Tooltip, ConfigProvider, DatePicker } from 'antd'
import { PageHeaderReportSupplierFormPropsType } from 'types'
import { SearchOutlined } from '@ant-design/icons'
import 'moment/locale/ru'
import ruRU from 'antd/lib/locale-provider/ru_RU'
import { ReactComponent as FilterIcon } from 'icons/filter.svg'

export const PageHeaderReportSupplierForm: React.FC<PageHeaderReportSupplierFormPropsType> = (props) => {
    const { RangePicker } = DatePicker
    return (
        <PageHeader
            className="undersupplyrep-page-header"
            backIcon={false}
            title="УРОВЕНЬ СЕРВИСА"
            subTitle={[
                <Tooltip title="Фильтры" key="filter">
                    <Button
                        icon={<FilterIcon />}
                        ghost={true}
                        shape="circle"
                        onClick={() => {
                            props.setParametersVisible(true)
                        }}
                    />
                </Tooltip>,
                <Tooltip title="Период" key="period">
                    <ConfigProvider locale={ruRU}>
                        <RangePicker
                            defaultValue={[props.startDate.moment, props.endDate.moment]}
                            format={'DD.MM.YYYY'}
                            onChange={props.datePickerOnChangeHandler}
                        />
                    </ConfigProvider>
                </Tooltip>,
                <Tooltip title="Поиск" key="filter">
                    <Button
                        type="primary"
                        icon={<SearchOutlined />}
                        onClick={() => {
                            props.refreshTableContent()
                        }}
                    >
                        Поиск
                    </Button>
                </Tooltip>,
            ]}
        />
    )
}
