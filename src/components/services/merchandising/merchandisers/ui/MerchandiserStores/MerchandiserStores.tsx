import { memo } from 'react';

import { Checkbox } from 'antd';
import { IAvailableStores } from 'types';
import { classNames } from 'utils/classNames/classNames';

import cls from './MerchandiserStores.module.scss';

interface MerchandiserStoresProps {
    className?: string;
    value?: string[];
    onChange?: (v: string[]) => void;
    stores: IAvailableStores[];
}

export const MerchandiserStores = memo(
    ({ className, value, onChange, stores }: MerchandiserStoresProps) => {
        const options = stores.map((s) => ({
            label: s.value,
            value: s.id,
        }));

        return (
            <div className={classNames(cls.MerchandiserStores, {}, [className])}>
                <Checkbox.Group options={options} value={value} onChange={onChange} />
            </div>
        );
    },
);
