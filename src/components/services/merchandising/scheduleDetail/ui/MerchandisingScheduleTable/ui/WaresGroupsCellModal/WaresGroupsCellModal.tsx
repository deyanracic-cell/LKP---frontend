import React, { ComponentProps, memo, useEffect, useMemo, useState } from 'react';
import { useSelector } from 'react-redux';

import { Button, Checkbox, Modal, Spin } from 'antd';
import { useGetAllQuery } from 'api/productGroups/api';
import { IRootState } from 'redux/reducers/state';
import {
    ProductGroupNoGuidsStrict,
    useMerchandisingScheduleDetailPageActions,
} from 'redux/slices/merchandising/merchandisingScheduleDetailPageSlice';
import { IWorkingHour } from 'types/merchandisingScheduleDetail';
import { classNames } from 'utils/classNames/classNames';

import cls from './WaresGroupsCellModal.module.scss';

type AntdModalProps = ComponentProps<typeof Modal>;

type WaresGroupsModalProps = AntdModalProps & {
    groups: number[];
    workingHourGUID: IWorkingHour['guid'];
    closeModal: () => void;
};

export const WaresGroupsCellModal = memo((props: WaresGroupsModalProps) => {
    const { className, groups, workingHourGUID, closeModal, ...modalProps } = props;

    const { setWaresGroupsForWorkingHour } = useMerchandisingScheduleDetailPageActions();
    const supplierId = useSelector((state: IRootState) => {
        return state.user.currentSupplier.id;
    });

    const { data, isFetching } = useGetAllQuery(
        { supplierId },
        {
            skip: !modalProps.open,
            refetchOnMountOrArgChange: false,
        },
    );

    const options = useMemo(
        () =>
            (data?.data ?? []).map((g) => ({
                label: g.name,
                value: g.code,
            })),
        [data],
    );

    const optionsLength = useMemo(() => {
        return Boolean(options.length);
    }, [options.length]);

    const [selectedGroups, setSelectedGroups] = useState<number[]>(groups);

    useEffect(() => {
        if (modalProps.open) setSelectedGroups(groups);
        // Важно: groups НЕ добавляем в зависимости, чтобы не
        // перезаписывать selectedGroups после каждого клика по чекбоксу.
        // Нам нужно обновлять state только один раз — в момент открытия.
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [modalProps.open]);

    const onGroupChange = (checked: Array<number>) => {
        setSelectedGroups(checked);
    };

    const buildCheckedGroups = (): ProductGroupNoGuidsStrict[] =>
        (data?.data ?? [])
            .filter((g) => selectedGroups.includes(g.code))
            .map((g) => ({
                productGroup: g.code,
                name: g.name,
            }));

    const onOk = () => {
        setWaresGroupsForWorkingHour({
            workingHourGUID,
            groups: buildCheckedGroups(),
        });
        closeModal();
    };

    const onCancel = () => {
        setSelectedGroups(groups);
        closeModal();
    };

    return (
        <Modal
            className={classNames(cls.WaresGroupsModal, {}, [className])}
            centered
            onCancel={onCancel}
            onOk={onOk}
            footer={
                !optionsLength
                    ? [
                          <Button key="close" onClick={closeModal}>
                              Закрыть
                          </Button>,
                      ]
                    : undefined
            }
            {...modalProps}
        >
            <div className={cls.waresGroupList}>
                <Spin size="large" spinning={isFetching} />
                {!optionsLength && !isFetching && <div>Нет данных</div>}
                {optionsLength && (
                    <Checkbox.Group
                        options={options}
                        value={selectedGroups}
                        onChange={onGroupChange}
                    />
                )}
            </div>
        </Modal>
    );
});
