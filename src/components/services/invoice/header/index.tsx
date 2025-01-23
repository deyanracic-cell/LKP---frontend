import { PageHeader } from "@ant-design/pro-layout"
import "./style.css"
import { ReactComponent as FilterIcon } from "icons/btn-filter-icon.svg"
import { ReactComponent as ExcelIcon } from "icons/btn-excel-icon.svg"
import { ReactComponent as RefreshIcon } from "icons/btn-refresh-icon.svg"
import { ReactComponent as ManualIcon } from "icons/btn-instruction-icon.svg"
import { IHeaderComponent } from "types"
import { TitlePage } from "components/ui/titlePage/titlePage"
import { ButtonIcon } from "components/ui/buttonIcon/buttonIcon"

export const InvoiceHeaderComponent: React.FC<IHeaderComponent> = (
    props: IHeaderComponent
) => {
    return (
        <PageHeader
            className="invoice-page-header InvoiceHeaderComponent"
            backIcon={false}
            title={<TitlePage title="Диспетчер документов" />}
            subTitle={
                <div
                    key="invoice-header-subtitle"
                    className="InvoiceHeaderComponent__container"
                >
                    <ButtonIcon
                        title="Фильтры"
                        className="button-filter"
                        icon={<FilterIcon />}
                        onClick={() => {
                            props.setParametersVisible(true)
                        }}
                    />
                    <ButtonIcon
                        title="Обновить"
                        className="refresh button-refresh"
                        icon={<RefreshIcon />}
                        onClick={() => {
                            props.refreshTbls()
                        }}
                    />
                    <ButtonIcon
                        title="Выгрузить"
                        className="excel"
                        icon={<ExcelIcon />}
                        onClick={() => {
                            props.handleClickExcel()
                        }}
                    />
                    {props.instruction ? (
                        <a
                            key="instruction"
                            download
                            target="_blank"
                            rel="noreferrer"
                            href={props.instruction}
                        >
                            <ButtonIcon
                                key="manual"
                                title="Инструкция"
                                icon={<ManualIcon />}
                            />
                        </a>
                    ) : null}
                </div>
            }
        />
    )
}
