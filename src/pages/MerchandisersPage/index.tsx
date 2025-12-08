import React, { useEffect } from 'react';
import { useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';

import { PageHeader } from '@ant-design/pro-layout';
import { Flex } from 'antd';
import {
    MerchandisingSwitchTo1CWarning,
    MerchandisingViewSwitcher,
} from 'components/services/merchandising/common';
import {
    MerchandisersContent,
    MerchandisersToolbar,
} from 'components/services/merchandising/merchandisers';
import { TitlePage } from 'components/ui/titlePage/titlePage';
import dayjs from 'dayjs';
import { IRootState } from 'redux/reducers/state';
import { useAppDispatch } from 'redux/store';
import { getMerchandisers } from 'services/merchandising/getMerchandisers';

import { BaseButton } from '../../components/ui/BaseButton/BaseButton';
import {
    useMerchandisersActions,
    useMerchandisersFiltersActions,
} from '../../redux/slices/merchandising';

import cls from './styles.module.scss';

dayjs.locale('ru');

const MerchandisersPage = () => {
    const navigate = useNavigate();
    const dispatch = useAppDispatch();

    const supplierId = useSelector((state: IRootState) => state.user.currentSupplier.id);
    const { resetFilters } = useMerchandisersFiltersActions();
    const { setPage } = useMerchandisersActions();
    useEffect(() => {
        if (!supplierId) {
            return;
        }
        setPage(0);
        resetFilters();
        dispatch(getMerchandisers({ supplierId }));
    }, [dispatch, resetFilters, setPage, supplierId]);

    const pageClassNames = `merchandisers-page ${cls.MerchandisersPage} `;

    return (
        <Flex vertical gap={40} className={pageClassNames}>
            <PageHeader
                className={cls.header}
                backIcon={false}
                title={
                    <Flex gap={16} vertical>
                        <MerchandisingSwitchTo1CWarning />
                        <Flex gap={16}>
                            <TitlePage title="Мерчандайзинг" />
                            <MerchandisingViewSwitcher />
                        </Flex>
                    </Flex>
                }
                extra={[
                    <BaseButton
                        type="button"
                        text="Назад"
                        key="linkReport"
                        onClick={() => navigate(-1)}
                    />,
                    <MerchandisersToolbar key="merchandisersToolbar" />,
                ]}
            />

            <MerchandisersContent />
        </Flex>
    );
};

export default MerchandisersPage;
