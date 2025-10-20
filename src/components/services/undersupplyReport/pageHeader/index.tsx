import { FC } from 'react';
import { useNavigate } from 'react-router-dom';

import { PageHeader } from '@ant-design/pro-layout';
import { DatePicker, Tooltip } from 'antd';
import { BaseButton } from 'components/ui/BaseButton/BaseButton';
import { ButtonIcon } from 'components/ui/buttonIcon/buttonIcon';
import { TitlePage } from 'components/ui/titlePage/titlePage';
import { ReactComponent as FilterIcon } from 'icons/btn-filter.svg';
import { ReactComponent as ManualIcon } from 'icons/btn-instruction.svg';
import { DateFormat, PageHeaderReportSupplierFormPropsType } from 'types';

import { ButtonDashed } from '../../../ui/buttonDashed/buttonDashed';

import './style.css';

import 'dayjs/locale/ru';

export const PageHeaderReportSupplierForm: FC<PageHeaderReportSupplierFormPropsType> = (props) => {
    const navigate = useNavigate();
    const { RangePicker } = DatePicker;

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
                            props.setParametersVisible(true);
                        }}
                    />
                    {props.instruction && (
                        <Tooltip title="Инструкция" key="manual">
                            <a
                                key="instruction"
                                download
                                target="_blank"
                                rel="noreferrer"
                                href={props.instruction}
                            >
                                <ButtonIcon title="Инструкция" icon={<ManualIcon />} />
                            </a>
                        </Tooltip>
                    )}
                    <Tooltip title="Период" key="period">
                        <RangePicker
                            {...(props.startDate.dayjs && props.endDate.dayjs
                                ? {
                                      defaultValue: [props.startDate.dayjs, props.endDate.dayjs],
                                  }
                                : {})}
                            format={DateFormat.toStringDDDot}
                            onChange={props.datePickerOnChangeHandler}
                        />
                    </Tooltip>
                    <div className="PageHeaderReportSupplierForm__btns">
                        <Tooltip title="Поиск" key="search">
                            <BaseButton
                                text="Поиск"
                                type="button"
                                onClick={props.refreshTableContent}
                                width={100}
                                className="PageHeaderReportSupplierForm__button"
                            />
                        </Tooltip>
                        <ButtonDashed
                            text="Назад"
                            onClick={() => navigate('/services/undersupply')}
                            className="PageHeaderReportSupplierForm__button invoice"
                        />
                    </div>
                </div>
            }
        />
    );
};
