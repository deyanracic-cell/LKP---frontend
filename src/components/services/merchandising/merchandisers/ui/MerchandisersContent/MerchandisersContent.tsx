import React, { useCallback } from 'react';
import { useSelector } from 'react-redux';

import { Flex, Form } from 'antd';
import { IRootState } from 'redux/reducers/state';
import {
    useMerchandisersActions,
    useMerchandisersFiltersActions,
} from 'redux/slices/merchandising';
import { useAppDispatch } from 'redux/store';
import { getMerchandisersFiltersSelectors } from 'selectors/merchandising/merchandisersFiltersSelectors';
import { getMerchandisersSelectors } from 'selectors/merchandising/merchandisersSelectors';
import { getMerchandisers } from 'services/merchandising/getMerchandisers';

import { CreateMerchandiserModal } from '../CreateMerchandiserModal/CreateMerchandiserModal';
import MerchandiserEditModal from '../MerchandiserEditModal/MerchandiserEditModal';
import { MerchandiserFiltersDetailModal } from '../MerchandiserFiltersDetailModal/MerchandiserFiltersDetailModal';
import { MerchandisersFilters } from '../MerchandisersFilters/MerchandisersFilters';
import { MerchandisersTable } from '../MerchandisersTable/MerchandisersTable';

import cls from './merchandisersContent.module.scss';

const MerchandisersContent = () => {
    const dispatch = useAppDispatch();

    const [createForm] = Form.useForm();
    const [filtersForm] = Form.useForm();

    const supplierId = useSelector((state: IRootState) => state.user.currentSupplier.id);

    const { setMerchandiserEditModalOpened, setCreateMerchandiserModalOpened, setPage } =
        useMerchandisersActions();

    const { setMerchandisersToolbarFiltersOpened } = useMerchandisersFiltersActions();

    const {
        isMerchandiserEditModalOpened,
        isCreateMerchandiserModalOpened,
        isLoading,
        totalPages,
        merchandisers,
        page,
        limit: size,
    } = useSelector(getMerchandisersSelectors);

    const { isFiltersDetailOpened } = useSelector(getMerchandisersFiltersSelectors);

    const onEditClose = useCallback(() => {
        setMerchandiserEditModalOpened(false);
    }, [setMerchandiserEditModalOpened]);

    const onCreateClose = useCallback(() => {
        setCreateMerchandiserModalOpened(false);
        createForm.resetFields();
    }, [createForm, setCreateMerchandiserModalOpened]);

    const onFiltersClose = useCallback(() => {
        setMerchandisersToolbarFiltersOpened(false);
    }, [setMerchandisersToolbarFiltersOpened]);

    const submitHandler = useCallback(() => {
        dispatch(getMerchandisers({ supplierId }));
    }, [dispatch, supplierId]);

    const submitWithResetPage = useCallback(() => {
        setPage(0);
        submitHandler();
    }, [setPage, submitHandler]);

    return (
        <div className={cls.MerchandisersContent}>
            <Flex vertical gap={40} className={cls.ContentStack}>
                <MerchandisersFilters onSubmit={submitWithResetPage} form={filtersForm} />

                <MerchandisersTable
                    currentPage={page}
                    items={merchandisers}
                    total={totalPages}
                    pageSize={size}
                    loading={isLoading}
                    submit={submitHandler}
                />
            </Flex>

            <CreateMerchandiserModal
                form={createForm}
                visible={isCreateMerchandiserModalOpened}
                close={onCreateClose}
            />

            <MerchandiserEditModal visible={isMerchandiserEditModalOpened} close={onEditClose} />

            <MerchandiserFiltersDetailModal
                visible={isFiltersDetailOpened}
                onClose={onFiltersClose}
                onSubmit={submitWithResetPage}
                form={filtersForm}
            />
        </div>
    );
};

export default MerchandisersContent;
