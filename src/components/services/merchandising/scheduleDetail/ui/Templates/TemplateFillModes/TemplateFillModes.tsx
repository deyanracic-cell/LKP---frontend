import React, { useCallback } from 'react';

import { Form, Radio, RadioChangeEvent } from 'antd';
import { FillingMethodEnum } from 'api/merchandisingScheduleTemlates/types';

import { IFillModeItem } from '../TemplateTable/types';

interface TemplateFillModesProps {
    onChange: (value: FillingMethodEnum) => void;
    value: FillingMethodEnum;
}

const fillModesList: IFillModeItem[] = [
    {
        value: FillingMethodEnum.BY_WEEKS,
        label: 'По дням недели',
        helpText: '(пятидневка, шестидневка  и тп)',
    },
    {
        value: FillingMethodEnum.BY_CUSTOM_CYCLES,
        label: ' По циклам произвольной длины',
        helpText: '(сменный график)',
    },
];

export const TemplateFillModes = ({ value, onChange }: TemplateFillModesProps) => {
    const onChangeHandler = useCallback(
        (e: RadioChangeEvent) => {
            onChange(e.target.value);
        },
        [onChange],
    );

    return (
        <div>
            <h3>Способ заполнения графика:</h3>
            <Form.Item>
                <Radio.Group
                    value={value}
                    onChange={onChangeHandler}
                    style={{
                        display: 'flex',
                        flexDirection: 'column',
                        gap: '4px',
                    }}
                >
                    {fillModesList.map((item) => (
                        <Radio
                            value={item.value}
                            key={item.value}
                            style={{ maxWidth: 'max-content' }}
                        >
                            {item.label}
                            <span style={{ marginLeft: '8px' }}>{item?.helpText}</span>
                        </Radio>
                    ))}
                </Radio.Group>
            </Form.Item>
        </div>
    );
};
