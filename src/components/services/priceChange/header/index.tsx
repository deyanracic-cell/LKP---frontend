import { Button, PageHeader, Space, Switch, Tooltip } from 'antd'
import './style.css'
import { ReactComponent as ExcelIcon } from 'icons/excel.svg'
import { ReactComponent as ManualIcon } from 'icons/manual.svg'
import { IHeaderPriceChangeComponent } from 'types'

export const HeaderPriceChangeComponent: React.FC<IHeaderPriceChangeComponent> = (
    props: IHeaderPriceChangeComponent
) => {
    return (
        <PageHeader
            className="price-change-page-header"
            backIcon={false}
            title="ПЕРЕОЦЕНКА"
            subTitle={[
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
                    id="priceDownloadExcel"
                >

                </a>,
            ]}
            extra={
                <Tooltip title="Показывать неактиные прайс-листы" key="disabled">
                    <Space>
                    <Switch
                    defaultChecked={props.waresGroupDisabled} onChange={props.disabledClick} />Неактивные</Space>
                </Tooltip>
                }
        />
    )
}
