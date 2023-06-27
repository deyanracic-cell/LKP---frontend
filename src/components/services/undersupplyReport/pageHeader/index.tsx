import './style.css'
import { Button, Tooltip, DatePicker } from 'antd'
import { PageHeader } from '@ant-design/pro-layout'
import { PageHeaderReportSupplierFormPropsType } from 'types'
import { SearchOutlined } from '@ant-design/icons'
import 'moment/locale/ru'
import { ReactComponent as FilterIcon } from 'icons/filter.svg'
import { ReactComponent as ManualIcon } from 'icons/manual.svg'

export const PageHeaderReportSupplierForm: React.FC<
    PageHeaderReportSupplierFormPropsType
> = (props) => {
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
                <Tooltip title="Период" key="period">
                    <RangePicker
                        defaultValue={[
                            props.startDate.moment,
                            props.endDate.moment,
                        ]}
                        format={'DD.MM.YYYY'}
                        onChange={props.datePickerOnChangeHandler}
                    />
                </Tooltip>,
                <Tooltip title="Поиск" key="search">
                    <Button
                        type="primary"
                        icon={<SearchOutlined rev={undefined} />}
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
