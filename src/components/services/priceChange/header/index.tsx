import { FC } from "react"
import { Space, Tooltip } from "antd"
import { PageHeader } from "@ant-design/pro-layout"
import { Checkbox } from "antd/lib"
import { ReactComponent as ExcelIcon } from "icons/btn-excel.svg"
import { ReactComponent as RefreshIcon } from "icons/btn-refresh.svg"
import { ReactComponent as ManualIcon } from "icons/btn-instruction.svg"
import { ReactComponent as PlusIcon } from "icons/plus.svg"
import { TitlePage } from "components/ui/titlePage/titlePage"
import { ButtonDashed } from "components/ui/buttonDashed/buttonDashed"
import { ButtonIcon } from "components/ui/buttonIcon/buttonIcon"
import "./style.css"

interface IHeaderPriceChangeComponentProps {
    instruction: string | null
    downloadExcel: () => void
    showInactivePriceChange: (checked: boolean) => void
    waresGroupDisabled: boolean
    clickAddApplication: () => void
    reLoad: () => void
}

export const HeaderPriceChangeComponent: FC<
    IHeaderPriceChangeComponentProps
> = ({
    instruction,
    downloadExcel,
    showInactivePriceChange,
    waresGroupDisabled,
    clickAddApplication,
    reLoad,
}) => {
    return (
        <PageHeader
            className="price-change-page-header HeaderPriceChangeComponent"
            backIcon={false}
            title={<TitlePage title="Переоценка" />}
            extra={
                <div
                    key="price-change-header-subtitle"
                    className="HeaderPriceChangeComponent__container"
                >
                    <Tooltip
                        title="Показывать неактивные прайс-листы"
                        key="disabled"
                    >
                        <Space className="HeaderPriceChangeComponent__checkboxContainer">
                            Показать неактивные
                            <Checkbox
                                defaultChecked={waresGroupDisabled}
                                onChange={(e) =>
                                    showInactivePriceChange(e.target.checked)
                                }
                            />
                        </Space>
                    </Tooltip>
                    <Tooltip
                        title="Создать заявку на изменение цен прайса"
                        key="add"
                    >
                        <ButtonDashed
                            width={98}
                            text="Создать"
                            icon={<PlusIcon />}
                            onClick={clickAddApplication}
                        />
                    </Tooltip>
                    <div className="HeaderPriceChangeComponent__btns">
                        <ButtonIcon
                            key="excel"
                            title="Выгрузить"
                            icon={<ExcelIcon />}
                            onClick={downloadExcel}
                        />
                        <ButtonIcon
                            key="refresh"
                            title="Обновить"
                            className="button-refresh"
                            icon={<RefreshIcon />}
                            onClick={reLoad}
                        />

                        {instruction && (
                            <Tooltip title="Инструкция" key="manual">
                                <a
                                    key="instruction"
                                    download
                                    target="_blank"
                                    rel="noreferrer"
                                    href={instruction}
                                >
                                    <ButtonIcon
                                        key="manual"
                                        title="Инструкция"
                                        icon={<ManualIcon />}
                                    />
                                </a>
                            </Tooltip>
                        )}
                    </div>
                </div>
            }
        />
    )
}
