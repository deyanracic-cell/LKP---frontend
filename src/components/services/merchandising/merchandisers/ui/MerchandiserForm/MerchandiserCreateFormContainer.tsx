import React, { useCallback, useState } from 'react';
import { useSelector } from 'react-redux';

import { FormInstance, notification, Spin } from 'antd';
import { message } from 'antd/lib';
import {
    useCreateMerchandiserMutation,
    useUpdateMerchandiserMutation,
} from 'api/merchandisers/api';
import { IMerchandiserDetail } from 'api/merchandisers/types';
import dayjs from 'dayjs';
import { IRootState } from 'redux/reducers/state';
import { useMerchandisersActions } from 'redux/slices/merchandising';
import { useAppDispatch } from 'redux/store';
import { getMerchandisersSelectors } from 'selectors/merchandising/merchandisersSelectors';
import { getMerchandisers } from 'services/merchandising/getMerchandisers';
import { concatMerchandiserNameParts, formatPhone } from 'utils/merchandising';

import { MerchandiserForm } from './MerchandiserForm';

interface IMerchandiserFormContainer {
    onClose?: () => void;
    form: FormInstance;
}

const MerchandiserCreateFormContainer = ({ onClose, form }: IMerchandiserFormContainer) => {
    const dispatch = useAppDispatch();

    const {
        setSelectedMerchandiserGuid,
        setMerchandiserEditModalOpened,
        setCreateMerchandiserModalOpened,
    } = useMerchandisersActions();

    const [createMerchandiser, { isLoading: isCreateLoading }] = useCreateMerchandiserMutation();

    // !!!ВАЖНО обновляем мерча чтобы сохранить фото, тк на бэке фото сохраняется только при изменении мерча
    const [updateMerchandiser, { isLoading: isUpdateLoading }] = useUpdateMerchandiserMutation();

    const { isLoading } = useSelector(getMerchandisersSelectors);

    const [loading, setLoading] = useState(false);

    const supplierId = useSelector((state: IRootState) => {
        return state.user.currentSupplier.id;
    });

    const onFinish = useCallback(
        async (values: IMerchandiserDetail) => {
            setLoading(true);
            try {
                const {
                    name,
                    surname,
                    patronymic,
                    dateOfBirth,
                    photo,
                    photoName,
                    phone,
                    responsiblePhone,
                    ...rest
                } = values;

                const created = await createMerchandiser({
                    ...rest,
                    fio: concatMerchandiserNameParts({
                        surname,
                        name,
                        patronymic,
                    }),
                    phone: formatPhone(phone),
                    responsiblePhone: formatPhone(responsiblePhone),
                    dateOfBirth: dayjs(dateOfBirth).format('YYYY-MM-DD'),
                    supplierId,
                }).unwrap();

                setLoading(false);

                notification.open({
                    type: 'success',
                    message: 'Успех',
                    description: 'Сохранено',
                });

                const { guid } = created;

                if (guid && photo && photoName) {
                    try {
                        await updateMerchandiser({
                            guid,
                            data: { photo, photoName, supplierId },
                        }).unwrap();
                    } catch (e) {
                        message.warning('Сотрудник создан, но фото не удалось сохранить.');
                    }
                }
                dispatch(getMerchandisers({ supplierId }));
                setSelectedMerchandiserGuid(guid);
                setCreateMerchandiserModalOpened(false);
                setMerchandiserEditModalOpened(true);
            } catch {
                setLoading(false);
            }
        },
        [
            createMerchandiser,
            dispatch,
            setCreateMerchandiserModalOpened,
            setMerchandiserEditModalOpened,
            setSelectedMerchandiserGuid,
            supplierId,
            updateMerchandiser,
        ],
    );

    return (
        <div>
            <MerchandiserForm form={form} close={onClose} onFinish={onFinish} loading={loading} />
            {(isLoading || isUpdateLoading || isCreateLoading) && (
                <Spin fullscreen spinning={isLoading} size="large" />
            )}
        </div>
    );
};

export default MerchandiserCreateFormContainer;
