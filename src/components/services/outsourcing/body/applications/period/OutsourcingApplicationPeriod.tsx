import { useSelector } from 'react-redux';

import { DatePicker, Form } from 'antd';
import locale from 'antd/es/date-picker/locale/ru_RU';
import dayjs from 'dayjs';
import { IRootState } from 'redux/reducers/state';
import { DateFormat } from 'types';

import './style.css';

const OutsourcingApplicationPeriod = () => {
    const { period, filtersForApplications } = useSelector(
        (state: IRootState) => state.outsourcing,
    );
    const effectivePeriod = {
        startDate: filtersForApplications.period.startDate || period.startDate,
        endDate: filtersForApplications.period.endDate || period.endDate,
    };

    return (
        <div className="OutsourcingApplicationPeriod__wrapper">
            <Form.Item
                label={<p className="OutsourcingApplicationPeriod__label">Период</p>}
                className="OutsourcingApplicationPeriod__item"
            >
                <DatePicker.RangePicker
                    className="OutsourcingApplicationPeriod__rangePicker"
                    format="DD.MM.YYYY"
                    locale={locale}
                    value={[
                        dayjs(effectivePeriod.startDate, DateFormat.toStringDD),
                        dayjs(effectivePeriod.endDate, DateFormat.toStringDD),
                    ]}
                    inputReadOnly
                    allowClear={false}
                    disabled
                />
            </Form.Item>
        </div>
    );
};

export default OutsourcingApplicationPeriod;
