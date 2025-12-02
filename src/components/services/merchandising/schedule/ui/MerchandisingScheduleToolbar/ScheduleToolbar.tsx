import { useCallback } from 'react';
import { useSelector } from 'react-redux';
import { NavLink, useNavigate } from 'react-router-dom';

import { SnippetsOutlined } from '@ant-design/icons';
import { Dropdown, Flex, MenuProps } from 'antd';
import { ReactComponent as ManualIcon } from 'icons/btn-instruction.svg';
import { ReactComponent as RefreshIcon } from 'icons/btn-refresh.svg';
import { ReactComponent as PlusIcon } from 'icons/plus.svg';
import { classNames } from 'utils/classNames/classNames';

import { merchandisingInstruction } from '../../../../../../selectors/common';
import { ButtonIcon } from '../../../../../ui/buttonIcon/buttonIcon';

import cls from './ScheduleToolbar.module.scss';

interface MerchandisingScheduleToolbarProps {
    className?: string;
    onRefresh?: () => void;
}

export const ScheduleToolbar = ({ className, onRefresh }: MerchandisingScheduleToolbarProps) => {
    const navigate = useNavigate();

    const instruction = useSelector(merchandisingInstruction);

    const create = () => {
        navigate('/services/merchandising/new');
    };

    const refresh = useCallback(() => {
        onRefresh?.();
    }, [onRefresh]);

    const reportMenuItems: MenuProps['items'] = [
        {
            label: (
                <NavLink to="/services/merchandising/reports/productivity">
                    Отчет по продуктивности
                </NavLink>
            ),
            key: 'productivityReport',
        },
        {
            label: (
                <NavLink to="/services/merchandising/reports/schedule">
                    Отчет график работы мерчандайзера
                </NavLink>
            ),
            key: 'scheduleReport',
        },
    ];

    return (
        <Flex gap={10} className={classNames(cls.merchandisersToolbar, {}, [className])}>
            <ButtonIcon
                className={cls.addMerchandiserBtn}
                key="addMerch"
                title="Создать график"
                icon={<PlusIcon />}
                onClick={create}
            />

            <ButtonIcon
                key="refresh"
                title="Обновить"
                className="button-refresh"
                icon={<RefreshIcon />}
                onClick={refresh}
            />

            <Dropdown menu={{ items: reportMenuItems }} trigger={['click']}>
                <ButtonIcon
                    key="reports"
                    title="Отчеты"
                    icon={
                        <SnippetsOutlined
                            style={{
                                color: '#ACACAC',
                                fontSize: '19px',
                            }}
                        />
                    }
                />
            </Dropdown>

            {/* eslint-disable-next-line */}
            {instruction ? (
                <a key="instruction" download target="_blank" rel="noreferrer" href={instruction}>
                    <ButtonIcon key="manual" title="Инструкция" icon={<ManualIcon />} />
                </a>
            ) : null}
        </Flex>
    );
};
