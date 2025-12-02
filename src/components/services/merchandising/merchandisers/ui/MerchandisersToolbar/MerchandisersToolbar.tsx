import { memo, useCallback } from 'react';
import { useSelector } from 'react-redux';
import { NavLink } from 'react-router-dom';

import { SnippetsOutlined } from '@ant-design/icons';
import { Dropdown, MenuProps } from 'antd';
import { Flex } from 'antd/lib';
import { ReactComponent as FilterIcon } from 'icons/btn-filter.svg';
import { ReactComponent as RefreshIcon } from 'icons/btn-refresh.svg';
import { ReactComponent as PlusIcon } from 'icons/plus.svg';
import { IRootState } from 'redux/reducers/state';
import {
    useMerchandisersActions,
    useMerchandisersFiltersActions,
} from 'redux/slices/merchandising';
import { useAppDispatch } from 'redux/store';
import { getMerchandisers } from 'services/merchandising/getMerchandisers';

import { ButtonDashed } from '../../../../../ui/buttonDashed/buttonDashed';
import { ButtonIcon } from '../../../../../ui/buttonIcon/buttonIcon';

interface MerchandisersToolbarProps {
    className?: string;
}

const MerchandisersToolbar = ({ className }: MerchandisersToolbarProps) => {
    const supplierId = useSelector((state: IRootState) => state.user.currentSupplier.id);

    const { setCreateMerchandiserModalOpened } = useMerchandisersActions();

    const { setMerchandisersToolbarFiltersOpened } = useMerchandisersFiltersActions();

    const openCreateModal = useCallback(() => {
        setCreateMerchandiserModalOpened(true);
    }, [setCreateMerchandiserModalOpened]);

    const dispatch = useAppDispatch();

    const onRefresh = useCallback(() => {
        dispatch(getMerchandisers({ supplierId }));
    }, [dispatch, supplierId]);

    const openFilters = useCallback(() => {
        setMerchandisersToolbarFiltersOpened(true);
    }, [setMerchandisersToolbarFiltersOpened]);

    const reportMenuItems: MenuProps['items'] = [
        {
            label: (
                <NavLink to="/services/merchandising/merchandisers/reports/deactivation">
                    Отчет деактивации мерчандайзера
                </NavLink>
            ),
            key: 'deactivationReport',
        },
    ];

    return (
        <Flex gap={10} className={className}>
            <ButtonDashed
                text="Создать"
                onClick={openCreateModal}
                icon={<PlusIcon />}
                style={{ width: 'initial' }}
            />

            <ButtonIcon key="filter" title="Фильтры" icon={<FilterIcon />} onClick={openFilters} />

            <ButtonIcon
                key="refresh"
                title="Обновить"
                className="button-refresh"
                onClick={onRefresh}
                icon={<RefreshIcon />}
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
        </Flex>
    );
};

export default memo(MerchandisersToolbar);
