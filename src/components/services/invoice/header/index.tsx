import { Button, PageHeader, Tooltip } from 'antd'
import './style.css'
import { ReactComponent as FilterIcon } from 'icons/filter.svg'
import { ReactComponent as RefreshIcon } from 'icons/refresh.svg'
import { ReactComponent as ManualIcon } from 'icons/manual.svg'
import { IHeaderComponent } from 'types'
import { ReactComponent as ExcelIcon } from 'icons/excel.svg'

export const HeaderComponent: React.FC<IHeaderComponent> = (
    props: IHeaderComponent
) => {
    return (
        <PageHeader
            className="invoice-page-header"
            backIcon={false}
            title="ДИСПЕТЧЕР ДОКУМЕНТОВ"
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
                // <Tooltip title="Выгрузить" key="excel">
                //     <Button
                //         className="button-excel"
                //         icon={<ExcelIcon />}
                //         ghost={true}
                //         onClick={(e) => {
                //             props.handleClickExcel()
                //         }}
                //         shape="circle"
                //     ></Button>
                // </Tooltip>,
                <a
                    key="ref"
                    hidden={true}
                    download
                    href="# top"
                    id="invoicesDownloadExcel"
                >

                </a>,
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
            ]}
        />
    )
}
