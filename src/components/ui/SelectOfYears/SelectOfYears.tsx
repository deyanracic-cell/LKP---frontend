import { FC } from 'react';

import { Select } from 'antd/lib';

import './styles.css';

const { Option } = Select;

interface ISelectOfYearsProps {
    currentYear: number;
    onChangeYear: (year: string[] | string) => void;
    mode?: 'multiple';
}

const SelectOfYears: FC<ISelectOfYearsProps> = ({ currentYear, onChangeYear, mode }) => {
    const defaultValue = mode ? [String(currentYear)] : String(currentYear);

    return (
        <Select
            className="SelectOfYears"
            mode={mode}
            defaultValue={defaultValue}
            onChange={onChangeYear}
        >
            <Option value={String(currentYear - 3)}>{currentYear - 3}</Option>
            <Option value={String(currentYear - 2)}>{currentYear - 2}</Option>
            <Option value={String(currentYear - 1)}>{currentYear - 1}</Option>
            <Option value={String(currentYear)}>{currentYear}</Option>
        </Select>
    );
};

export default SelectOfYears;
