/* eslint-disable */

import "./style.css"
import { Tooltip, DatePicker } from "antd"
import { PageHeader } from "@ant-design/pro-layout"
import { DateFormat, PageHeaderReportSupplierFormPropsType } from "types"
import "dayjs/locale/ru"
import { TitlePage } from "components/ui/titlePage/titlePage"
import { ButtonIcon } from "components/ui/buttonIcon/buttonIcon"
import { ReactComponent as FilterIcon } from "icons/btn-filter-icon.svg"
import { ReactComponent as ManualIcon } from "icons/btn-instruction-icon.svg"
import { BaseButton } from "components/ui/BaseButton/BaseButton"

export const PageHeaderReportSupplierForm: React.FC<
    PageHeaderReportSupplierFormPropsType
> = (props) => {
    const { RangePicker } = DatePicker
    return (
        <PageHeader
            className="undersupplyrep-page-header PageHeaderReportSupplierForm"
            backIcon={false}
            title={<TitlePage title="Уровень сервиса" />}
            extra={
                <div
                    className="PageHeaderReportSupplierForm__container"
                    key="undersupplyrep-header-subtitle"
                >
                    <ButtonIcon
                        title="Фильтры"
                        className="button-filter"
                        icon={<FilterIcon />}
                        onClick={() => {
                            props.setParametersVisible(true)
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
                                    title="Инструкция"
                                    icon={<ManualIcon />}
                                />
                            </a>
                        </Tooltip>
                    ) : null}
                    <Tooltip title="Период" key="period">
                        <RangePicker
                            {...(props.startDate.dayjs && props.endDate.dayjs
                                ? {
                                      defaultValue: [
                                          props.startDate.dayjs,
                                          props.endDate.dayjs,
                                      ],
                                  }
                                : {})}
                            format={DateFormat.toStringDDDot}
                            onChange={props.datePickerOnChangeHandler}
                        />
                    </Tooltip>
                    <Tooltip title="Поиск" key="search">
                        <BaseButton
                            text="Поиск"
                            type="button"
                            onClick={props.refreshTableContent}
                            width={100}
                        />
                    </Tooltip>
                </div>
            }
        />
    )
}
