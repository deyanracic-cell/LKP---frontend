import React, { useCallback } from 'react';

import { Select } from 'antd';
import { DefaultOptionType } from 'antd/lib/select';
import { IValue } from 'types';

import { inputContainOption } from '../../modules/antd/utils';

type RawSelectProps = React.ComponentProps<typeof Select>;

type IFormatsSelectProps = Omit<RawSelectProps, 'value' | 'onChange' | 'defaultValue'> & {
    value: string[];
    onChange: (value: string[]) => void;
    options: IValue[];
};

export const FormatsSelect = (props: IFormatsSelectProps) => {
    const { onChange, value, options, ...otherProps } = props;

    const handleChange = useCallback(
        (formats: string[]) => {
            onChange(formats);
        },
        [onChange],
    );

    return (
        <Select
            mode="multiple"
            maxTagCount="responsive"
            placeholder="Укажите форматы"
            optionFilterProp="children"
            value={value}
            defaultValue={[]}
            filterOption={(input: string, option: DefaultOptionType | undefined) =>
                inputContainOption(input, option)
            }
            onChange={handleChange}
            allowClear
            {...otherProps}
        >
            {options.map((param) => (
                <Select.Option key={param.id} value={param.id}>
                    {param.id ? param.value : 'Формат не настроен'}
                </Select.Option>
            ))}
        </Select>
    );
};
