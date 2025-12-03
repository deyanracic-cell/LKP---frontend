import React, { memo, useCallback } from 'react';
import { useSelector } from 'react-redux';

import { Select } from 'antd';
import { DefaultOptionType } from 'antd/lib/select';
import { commonSelectors } from 'selectors/common';

import { inputContainOption } from '../../modules/antd/utils';

type RawSelectProps = React.ComponentProps<typeof Select>;

type ICitySelectProps = Omit<RawSelectProps, 'value' | 'onChange' | 'defaultValue'> & {
    value: string[];
    onChange: (value: string[]) => void;
};

export const CitySelect = memo((props: ICitySelectProps) => {
    const { onChange, value, ...otherProps } = props;

    const { availableCities } = useSelector(commonSelectors);

    const handleChange = useCallback(
        (city: string[]) => {
            onChange(city);
        },
        [onChange],
    );

    return (
        <Select
            mode="multiple"
            placeholder="Укажите города"
            optionFilterProp="children"
            value={value}
            filterOption={(input: string, option: DefaultOptionType | undefined) =>
                inputContainOption(input, option)
            }
            onChange={handleChange}
            allowClear
            {...otherProps}
        >
            {availableCities.map((param) => (
                <Select.Option key={param.id} value={param.id}>
                    {param.id ? param.value : 'Город неопределен'}
                </Select.Option>
            ))}
        </Select>
    );
});
