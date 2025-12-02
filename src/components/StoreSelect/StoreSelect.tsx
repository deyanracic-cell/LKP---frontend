import React, { memo, useCallback } from 'react';

import { Select, SelectProps } from 'antd';
import { DefaultOptionType } from 'antd/es/select';
import { inputContainOption } from 'modules/antd/utils';
import { IAvailableStores } from 'types';

type StoreSelectProps = Omit<
    SelectProps<string[], DefaultOptionType>,
    'value' | 'onChange' | 'options' | 'mode' | 'children'
> & {
    value?: string[];
    onChange?: (value: string[]) => void;
    options: IAvailableStores[];
    onOptionClick?: () => void;
};

export const StoreSelect = memo((props: StoreSelectProps) => {
    const { options, value, onChange, onOptionClick, ...rest } = props;

    const handleChange = useCallback(
        (stores: string[]) => {
            onChange?.(stores);
        },
        [onChange],
    );

    return (
        <Select
            mode="multiple"
            maxTagCount="responsive"
            placeholder="Укажите магазины"
            optionFilterProp="children"
            allowClear
            value={value}
            onChange={handleChange}
            filterOption={(input, option: DefaultOptionType | undefined) =>
                inputContainOption(input, option)
            }
            {...rest}
        >
            {options.map((param) => (
                <Select.Option key={param.id} value={param.id} onMouseDown={onOptionClick}>
                    {param.value}
                </Select.Option>
            ))}
        </Select>
    );
});
