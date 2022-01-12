import './style.css'
import { Button, PageHeader, Tooltip, ConfigProvider, DatePicker } from 'antd'
import { PageHeaderReportSupplierFormPropsType } from 'types'
import { SearchOutlined } from '@ant-design/icons'
import 'moment/locale/ru'
import ruRU from 'antd/lib/locale-provider/ru_RU'

function PageHeaderReportSupplierForm(
    props: PageHeaderReportSupplierFormPropsType
) {
    const { RangePicker } = DatePicker
    return (
        <PageHeader
            className="undersupplyrep-page-header"
            backIcon={false}
            title="Уровень сервиса"
            subTitle={[
                <Tooltip title="Период" key="filter">
                    <ConfigProvider locale={ruRU}>
                        <RangePicker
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

export default PageHeaderReportSupplierForm
