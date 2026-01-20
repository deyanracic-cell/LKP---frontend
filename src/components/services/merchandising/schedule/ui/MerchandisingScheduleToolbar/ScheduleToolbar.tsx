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
    disabled?: boolean;
}

export const ScheduleToolbar = ({
    className,
    onRefresh,
    disabled,
}: MerchandisingScheduleToolbarProps) => {
    const navigate = useNavigate();

    const instruction = useSelector(merchandisingInstruction);

    const downloadInstruction = useCallback(() => {
        if (!instruction) return;

        const link = document.createElement('a');
        link.href = encodeURI(instruction); // пробелы в имени файла лучше закодировать
        link.setAttribute('download', '');
        link.setAttribute('target', '_blank');
        link.setAttribute('rel', 'noreferrer');
        document.body.appendChild(link);
        link.click();
        link.remove();
    }, [instruction]);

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
                disabled={disabled}
            />

            <ButtonIcon
                key="refresh"
                title="Обновить"
                className="button-refresh"
                icon={<RefreshIcon />}
                onClick={refresh}
                disabled={disabled}
            />

            <Dropdown menu={{ items: reportMenuItems }} trigger={['click']} disabled={disabled}>
                <ButtonIcon
                    key="reports"
                    title="Отчеты"
                    disabled={disabled}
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

            {instruction ? (
                <ButtonIcon
                    key="instruction"
                    title="Инструкция"
                    icon={<ManualIcon />}
                    onClick={downloadInstruction}
                    disabled={disabled}
                />
            ) : null}
        </Flex>
    );
};
