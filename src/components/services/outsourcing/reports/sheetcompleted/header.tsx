import { FC } from 'react';
import { useNavigate } from 'react-router-dom';

import { PageHeader } from '@ant-design/pro-layout';
import { Checkbox, Col, DatePicker, Form, FormInstance, Row, Select } from 'antd';
import locale from 'antd/es/date-picker/locale/ru_RU';
import { DefaultOptionType } from 'antd/lib/select';
import { BaseButton } from 'components/ui/BaseButton/BaseButton';
import { TitlePage } from 'components/ui/titlePage/titlePage';
import { inputContainOption } from 'modules/antd/utils';
import { ICommon, IOutsourcingTypeWorks } from 'types';

import './styles.css';

const { Option } = Select;

interface IOutsourcingSheetCompletedReportHeaderProps {
    loading: boolean;
    generateReport: () => void;
    form: FormInstance;
    workTypes: IOutsourcingTypeWorks[];
    stateCommon: ICommon;
}

export const OutsourcingSheetCompletedReportHeader: FC<
    IOutsourcingSheetCompletedReportHeaderProps
> = ({ loading, generateReport, form, workTypes, stateCommon }) => {
    const navigate = useNavigate();
    return (
        <div className="OutsourcingSheetCompletedReportHeader">
            <PageHeader
                className="outsourcing-page-header"
                title={<TitlePage title="Лист учета оказанных услуг" />}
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
            <div className="OutsourcingSheetCompletedReportHeader__filter">
                <Row className="OutsourcingSheetCompletedReportHeader__row">
                    <Col span={11}>
                        <Form.Item
                            name="period"
                            label={
                                <p className="OutsourcingSheetCompletedReportHeader__itemTitle">
                                    Период
                                </p>
                            }
                        >
                            <DatePicker.RangePicker
                                className="range-picker OutsourcingSheetCompletedReportHeader__rangePicker"
                                format="DD.MM.YYYY"
                                locale={locale}
                                // @ts-ignore
                                getPopupContainer={(trigger) => trigger.parentElement}
                            />
                        </Form.Item>
                    </Col>
                    <Col span={11}>
                        <Form.Item
                            name="separate"
                            label={
                                <p className="OutsourcingSheetCompletedReportHeader__itemTitle">
                                    Разделять по подр.
                                </p>
                            }
                            valuePropName="checked"
                        >
                            <Checkbox onChange={(value) => form.setFieldsValue(value)} />
                        </Form.Item>
                    </Col>
                </Row>

                <Row className="OutsourcingSheetCompletedReportHeader__row">
                    <Col span={11}>
                        <Form.Item
                            name="workTypes"
                            label={
                                <p className="OutsourcingSheetCompletedReportHeader__itemTitle">
                                    Виды работ
                                </p>
                            }
                        >
                            <Select
                                mode="multiple"
                                maxTagCount="responsive"
                                placeholder="Укажите типы работ"
                                optionFilterProp="children"
                                filterOption={(
                                    input: string,
                                    option: DefaultOptionType | undefined,
                                ) => inputContainOption(input, option)}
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
                    <Col span={11}>
                        <Form.Item
                            name="checkStores"
                            label={
                                <p className="OutsourcingSheetCompletedReportHeader__itemTitle">
                                    Магазины
                                </p>
                            }
                        >
                            <Select
                                mode="multiple"
                                maxTagCount="responsive"
                                placeholder="Укажите магазины"
                                optionFilterProp="children"
                                allowClear
                                filterOption={(
                                    input: string,
                                    option: DefaultOptionType | undefined,
                                ) => inputContainOption(input, option)}
                                onChange={(value: string | string[]) => {
                                    if (value.includes('all')) {
                                        const fr = stateCommon.filterStores.map(
                                            (param) => param.id,
                                        );
                                        form.setFieldsValue({
                                            stores: fr,
                                        });
                                    } else {
                                        form.setFieldsValue({
                                            stores: value,
                                        });
                                    }
                                }}
                            >
                                {stateCommon.filterStores.map((param) => (
                                    <Option key={param.id} value={param.id}>
                                        {param.value}
                                    </Option>
                                ))}
                            </Select>
                        </Form.Item>
                    </Col>
                </Row>
            </div>
        </div>
    );
};
