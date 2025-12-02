import React, { useCallback, useEffect, useMemo, useState } from 'react';
import { useSelector } from 'react-redux';

import { Form, notification, Spin } from 'antd';
import {
    useGetMerchandiserByGuidQuery,
    useGetMerchandiserPhotoByGuidQuery,
    useUpdateMerchandiserMutation,
} from 'api/merchandisers/api';
import dayjs from 'dayjs';
import { IRootState } from 'redux/reducers/state';
import { useAppDispatch } from 'redux/store';
import { getMerchandisersSelectors } from 'selectors/merchandising/merchandisersSelectors';
import { getMerchandisers } from 'services/merchandising/getMerchandisers';
import { MerchandiserStatusEnum } from 'types/merchandisers';
import { concatMerchandiserNameParts, formatPhone } from 'utils/merchandising';
import { normalizePhoneForMask } from 'utils/normalizePhoneForMask';

import { MerchandiserForm } from './MerchandiserForm';
import MerchandiserFormSkeleton from './MerchandiserFormSkeleton';

interface IMerchandiserFormContainer {
    onClose?: () => void;
}

export const MerchandiserEditFormContainer = ({ onClose }: IMerchandiserFormContainer) => {
    const dispatch = useAppDispatch();
    const [form] = Form.useForm();

    const { selectedMerchandiserGuid, isMerchandiserEditModalOpened } =
        useSelector(getMerchandisersSelectors);

    const supplierId = useSelector((state: IRootState) => {
        return state.user.currentSupplier.id;
    });

    const [saving, setSaving] = useState(false);
    const [exporting, setExporting] = useState(false);
    const loading = useMemo(() => saving || exporting, [exporting, saving]);

    const [updateMerchandiser] = useUpdateMerchandiserMutation();

    const {
        data,
        isLoading: isGetLoading,
        isFetching,
    } = useGetMerchandiserByGuidQuery(
        { guid: selectedMerchandiserGuid, supplierId },
        {
            skip: !isMerchandiserEditModalOpened || !supplierId,
            refetchOnMountOrArgChange: true,
        },
    );

    useEffect(() => {
        if (data) {
            form.setFieldsValue({
                ...data,
                phone: normalizePhoneForMask(data.phone),
                responsiblePhone: normalizePhoneForMask(data.responsiblePhone),
            });
        }
    }, [data, form]);

    const { data: photo, isLoading: isPhotoLoading } = useGetMerchandiserPhotoByGuidQuery(
        {
            guid: selectedMerchandiserGuid,
            supplierId,
        },
        {
            refetchOnMountOrArgChange: true,
        },
    );

    useEffect(() => {
        const b64 = photo?.data?.photo ?? null;

        if ('setFieldValue' in form) {
            form.setFieldValue('photo', b64);
        } else {
            form.setFields([
                {
                    name: 'photo',
                    value: b64,
                    touched: false,
                },
            ]);
        }
    }, [photo?.data?.photo, form]);

    const [isDirty, setIsDirty] = useState(false);

    const handleValuesChange = useCallback(() => {
        setIsDirty(true);
    }, []);

    const onFinish = useCallback(async () => {
        setSaving(true);

        try {
            const {
                name,
                surname,
                patronymic,
                dateOfBirth,
                // eslint-disable-next-line @typescript-eslint/no-unused-vars
                status,
                phone,
                responsiblePhone,
                ...rest
            } = form.getFieldsValue();

            const resp = await updateMerchandiser({
                guid: selectedMerchandiserGuid!,
                data: {
                    ...rest,
                    supplierId,
                    phone: formatPhone(phone),
                    responsiblePhone: formatPhone(responsiblePhone),
                    dateOfBirth: dayjs(dateOfBirth).format('YYYY-MM-DD'),
                    fio: concatMerchandiserNameParts({
                        surname,
                        name,
                        patronymic,
                    }),
                },
            }).unwrap();

            setSaving(false);
            form.setFieldsValue(resp);
            setIsDirty(false);

            notification.open({
                type: 'success',
                message: 'Успех',
                description: 'Сохранено',
            });

            dispatch(getMerchandisers({ supplierId }));
        } catch {
            setSaving(false);
        }
    }, [updateMerchandiser, selectedMerchandiserGuid, supplierId, form, dispatch]);

    const handleExportToStores = useCallback(async () => {
        setExporting(true);
        try {
            const { name, surname, patronymic, dateOfBirth, phone, responsiblePhone, ...rest } =
                form.getFieldsValue();
            const resp = await updateMerchandiser({
                guid: selectedMerchandiserGuid!,
                data: {
                    ...rest,
                    fio: concatMerchandiserNameParts({
                        surname,
                        name,
                        patronymic,
                    }),
                    phone: formatPhone(phone),
                    responsiblePhone: formatPhone(responsiblePhone),
                    dateOfBirth: dayjs(dateOfBirth).format('YYYY-MM-DD'),
                    status: MerchandiserStatusEnum.UploadedToStores,
                    supplierId,
                },
            }).unwrap();

            setExporting(false);
            form.setFieldsValue(resp);
            setIsDirty(false);

            dispatch(getMerchandisers({ supplierId }));
        } catch {
            setExporting(false);
        }
    }, [supplierId, updateMerchandiser, selectedMerchandiserGuid, form, dispatch]);

    const merchLoading = useMemo(
        () => isGetLoading || isFetching || isPhotoLoading,
        [isFetching, isGetLoading, isPhotoLoading],
    );

    return (
        <div>
            {merchLoading && <MerchandiserFormSkeleton />}
            {data && !merchLoading && (
                <MerchandiserForm
                    form={form}
                    onFinish={onFinish}
                    close={onClose}
                    handleExportToStores={handleExportToStores}
                    isEdit
                    loading={loading}
                    onValuesChange={handleValuesChange}
                    canSave={isDirty}
                />
            )}

            {loading && <Spin fullscreen spinning={loading} size="large" />}
        </div>
    );
};
