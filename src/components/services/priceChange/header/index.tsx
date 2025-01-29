import { Space, Tooltip } from "antd"
import { PageHeader } from "@ant-design/pro-layout"
import "./style.css"
import { ReactComponent as ExcelIcon } from "icons/btn-excel-icon.svg"
import { ReactComponent as RefreshIcon } from "icons/btn-refresh-icon.svg"
import { ReactComponent as ManualIcon } from "icons/btn-instruction-icon.svg"
import { IHeaderPriceChangeComponent } from "types"
import { ReactComponent as PlusIcon } from "icons/plus-icon.svg"

import { TitlePage } from "components/ui/titlePage/titlePage"
import { ButtonDashed } from "components/ui/buttonDashed/buttonDashed"
import { ButtonIcon } from "components/ui/buttonIcon/buttonIcon"
import { Checkbox } from "antd/lib"

export const HeaderPriceChangeComponent: React.FC<
    IHeaderPriceChangeComponent
> = (props: IHeaderPriceChangeComponent) => {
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
                            {/* <Switch
                                defaultChecked={props.waresGroupDisabled}
                                onChange={props.disabledClick}
                            /> */}
                            <Checkbox
                                defaultChecked={props.waresGroupDisabled}
                                onChange={(e) => {
                                    props.disabledClick(e.target.checked)
                                }}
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
                            onClick={(e) => {
                                props.handleClickAddApplication(e)
                            }}
                        />
                    </Tooltip>
                    <div className="HeaderPriceChangeComponent__btns">
                        <ButtonIcon
                            key="excel"
                            title="Выгрузить"
                            icon={<ExcelIcon />}
                            onClick={(e) => {
                                props.handleClickExcel(e)
                            }}
                        />
                        <ButtonIcon
                            key="refresh"
                            title="Обновить"
                            className="button-refresh"
                            icon={<RefreshIcon />}
                            onClick={() => {
                                props.reLoad()
                            }}
                        />

                        {props.instruction ? (
                            <Tooltip title="Инструкция" key="manual">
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
                            </Tooltip>
                        ) : null}
                    </div>
                </div>
            }
        />
    )
}
