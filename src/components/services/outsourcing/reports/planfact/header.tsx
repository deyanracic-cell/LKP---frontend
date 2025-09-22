import { FC } from 'react';
import { useNavigate } from 'react-router-dom';

import { PageHeader } from '@ant-design/pro-layout';
import { Col, DatePicker, Form, Row, Select } from 'antd';
import locale from 'antd/es/date-picker/locale/ru_RU';
import { DefaultOptionType } from 'antd/lib/select';
import { BaseButton } from 'components/ui/BaseButton/BaseButton';
import { TitlePage } from 'components/ui/titlePage/titlePage';
import { inputContainOption } from 'modules/antd/utils';
import { IOutsourcingTypeWorks } from 'types';

import './styles.css';

const { Option } = Select;

interface IOutsourcingPlanFactReportHeaderProps {
    loading: boolean;
    generateReport: () => Promise<void>;
    workTypes: IOutsourcingTypeWorks[];
}

export const OutsourcingPlanFactReportHeader: FC<IOutsourcingPlanFactReportHeaderProps> = ({
    loading,
    generateReport,
    workTypes,
}) => {
    const navigate = useNavigate();

    return (
        <div className="OutsourcingPlanFactReportHeader">
            <PageHeader
                className="outsourcing-page-header OutsourcingPlanFactReportHeader__header"
                backIcon={false}
                title={<TitlePage title="План-факт" />}
                subTitle={null}
                extra={[
                    <BaseButton
                        type="button"
                        text="Сформировать"
                        disabled={loading}
                        key="generateReport"
                        onClick={generateReport}
                    />,
                    <BaseButton
                        type="button"
                        text="Назад"
                        disabled={loading}
                        key="linkReport"
                        onClick={() => navigate(-1)}
                    />,
                ]}
            />
            <Row className="OutsourcingPlanFactReportHeader__row">
                <Col span={11}>
                    <Form.Item
                        name="period"
                        label={<p className="OutsourcingPlanFactReportHeader__itemTitle">Период</p>}
                    >
                        <DatePicker.RangePicker
                            className="range-picker OutsourcingPlanFactReportHeader__rangePicker"
                            format="DD.MM.YYYY"
                            locale={locale}
                            // @ts-ignore
                            getPopupContainer={(trigger) => {
                                return trigger.parentElement;
                            }}
                        />
                    </Form.Item>
                </Col>
                <Col span={11}>
                    <Form.Item
                        name="workTypes"
                        label={
                            <p className="OutsourcingPlanFactReportHeader__itemTitle">Виды работ</p>
                        }
                    >
                        <Select
                            mode="multiple"
                            maxTagCount="responsive"
                            placeholder="Укажите типы работ"
                            optionFilterProp="children"
                            filterOption={(input: string, option: DefaultOptionType | undefined) =>
                                inputContainOption(input, option)
                            }
                            allowClear
                        >
                            {workTypes?.map((param) => (
                                <Option key={param.guid} value={param.guid}>
                                    {param.guid ? param.name : 'Типы работ отсутствуют'}
                                </Option>
                            ))}
                        </Select>
                    </Form.Item>
                </Col>
            </Row>
        </div>
    );
};
