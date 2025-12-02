import React from 'react';

import type { SelectProps } from 'antd';
import { Select } from 'antd';
import { DeactivateReasonLabels } from 'const/merchandising';
import { DeactivateReasonEnum } from 'types/merchandisers';

type ReasonOption = {
    value: string;
    label: string;
};

type DeactivationReasonSelectProps = Omit<SelectProps, 'options'>;

const options: ReasonOption[] = [
    {
        value: DeactivateReasonEnum.Voluntary,
        label: DeactivateReasonLabels[DeactivateReasonEnum.Voluntary],
    },
    {
        value: DeactivateReasonEnum.Other,
        label: DeactivateReasonLabels[DeactivateReasonEnum.Other],
    },
];

export const DeactivationReasonSelect = (props: DeactivationReasonSelectProps) => {
    const { ...rest } = props;

    return <Select {...rest} options={options} />;
};
