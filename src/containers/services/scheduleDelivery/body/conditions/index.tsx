import { FC, useCallback, useEffect, useState } from 'react';
import { useSelector } from 'react-redux';

import { TablePaginationConfig } from 'antd';
import { FilterValue, SorterResult, TableCurrentDataSource } from 'antd/lib/table/interface';
import { scheduleDeliveryApi } from 'api/scheduleDelivery/api';
import {
    IScheduleTableConditionsContent,
    ITableScheduleConditionsFilters,
} from 'api/scheduleDelivery/types';
import { TableScheduleConditions } from 'components/services/scheduleDelivery/body/conditions';
import { ButtonActionIcon } from 'components/ui/buttonActionIcon/buttonActionIcon';
import { ReactComponent as CancelIcon } from 'icons/cancel.svg';
import { ReactComponent as EditIcon } from 'icons/edit.svg';
import { getScrollPaginationTable } from 'modules/utils';
import { scheduleDeliveryActions } from 'redux/actions';
import { IRootState } from 'redux/reducers/state';
import { useAppDispatch } from 'redux/store';
import { ITableScheduleCondContainerProps, IValue } from 'types';

import './styles.css';

export const TableScheduleConditionsContainer: FC<ITableScheduleCondContainerProps> = ({
    editScheduleDelivery,
    cancelScheduleDelivery,
}) => {
    const dispatch = useAppDispatch();
    const [scroll, setScroll] = useState(0);
    const stateCommon = useSelector((state: IRootState) => state.common);
    const stateSchedule = useSelector((state: IRootState) => state.schedule);
    const user = useSelector((state: IRootState) => state.user);
    const defaultFilters = {
        format: null,
        region: null,
        city: null,
        store: null,
        waresGroup: null,
        producer: null,
        sending: null,
    } as ITableScheduleConditionsFilters;

    const [tableConditionsFiltersValue, setTableConditionsFiltersValue] = useState(
        null as null | ITableScheduleConditionsFilters,
    );
    const [collapsed, setCollapsed] = useState(true);
    const [loading, setLoading] = useState(false);
    const [dataSource, setDataSource] = useState([] as IScheduleTableConditionsContent[]);

    const columnsAdd = [
        {
            title: '',
            dataIndex: 'key',
            align: 'center',
            fixed: 'right',
            width: 55,
            render: (_: string, record: IScheduleTableConditionsContent) => (
                <div className="TableScheduleConditionsContainer__actions">
                    {!record.isTemporarySchedule && (
                        <ButtonActionIcon
                            title="Редактировать условия поставки"
                            key="edit"
                            className="action-accept"
                            icon={<EditIcon />}
                            onClick={() => editScheduleDelivery(record)}
                        />
                    )}
                    <ButtonActionIcon
                        title="Отключить график поставки"
                        key="cancel"
                        className="action-cancel"
                        icon={<CancelIcon />}
                        onClick={() => cancelScheduleDelivery(record)}
                    />
                </div>
            ),
        },
    ];

    const {
        data: tableConditionsContent,
        refetch: refreshTableScheduleConditions,
        isFetching: loadingConditions,
    } = scheduleDeliveryApi.endpoints.getSheduleCondition.useQuery({
        login: user.login,
        supplierCode: user.currentSupplier.id,
        stores:
            stateCommon.checkStores.length !== stateCommon.availableStores.length
                ? stateCommon.checkStores.map((param: IValue) => param.id).join(',')
                : 'None',
        temporaryOrRegular: stateSchedule.temporaryOrRegularSchedule,
    });

    useEffect(() => {
        setTableConditionsFiltersValue(null);
    }, [user.currentSupplier.id]);

    useEffect(() => {
        if (stateSchedule.reloadConditions) {
            refreshTableScheduleConditions();
            dispatch(scheduleDeliveryActions.setReloadConditions(false));
        }
    }, [stateSchedule.reloadConditions]);

    useEffect(() => {
        if (tableConditionsContent?.data) {
            setDataSource(tableConditionsContent?.data);
        } else {
            setDataSource([]);
        }
    }, [tableConditionsContent]);

    const filterRow = (
        key: 'arrFormats' | 'arrRegions' | 'arrCities',
        filters: string[] | null | undefined,
        row: IScheduleTableConditionsContent,
    ) => filters?.some((f) => row[key].includes(f)) ?? false;

    useEffect(() => {
        // при фильтрации скрываемых столбцов, нужно фильтровать вручную, чтобы при сворачивании фильтры работали
        setLoading(true);
        if (
            (tableConditionsFiltersValue?.city ||
                tableConditionsFiltersValue?.region ||
                tableConditionsFiltersValue?.format) &&
            tableConditionsContent?.data
        ) {
            setDataSource(
                tableConditionsContent?.data.filter((i) => {
                    const filterCities = tableConditionsFiltersValue?.city
                        ? filterRow('arrCities', tableConditionsFiltersValue?.city, i)
                        : true;
                    const filterRegions = tableConditionsFiltersValue?.region
                        ? filterRow('arrRegions', tableConditionsFiltersValue?.region, i)
                        : true;
                    const filterFormats = tableConditionsFiltersValue?.format
                        ? filterRow('arrFormats', tableConditionsFiltersValue?.format, i)
                        : true;
                    return filterCities && filterRegions && filterFormats;
                }),
            );
        } else if (tableConditionsContent?.data) {
            setDataSource(tableConditionsContent?.data);
        } else {
            setDataSource([]);
        }
        setLoading(false);
    }, [
        tableConditionsFiltersValue?.city,
        tableConditionsFiltersValue?.region,
        tableConditionsFiltersValue?.format,
    ]);

    useEffect(() => {
        const scrollValue = getScrollPaginationTable(
            'conditions-div',
            'schedule-conditions-table',
        ).scroll;
        if (scrollValue) {
            setScroll(scrollValue);
        }
    }, [dataSource]);

    const onTableChange = (
        pagination: TablePaginationConfig,
        filters: Record<string, FilterValue | null>,
        sorter:
            | SorterResult<IScheduleTableConditionsContent>
            | SorterResult<IScheduleTableConditionsContent>[],
        extra: TableCurrentDataSource<IScheduleTableConditionsContent>,
    ) => {
        if (extra.action === 'filter') {
            setTableConditionsFiltersValue({
                // @ts-ignore
                format: filters.arrFormats,
                // @ts-ignore
                region: filters.arrRegions,
                // @ts-ignore
                city: filters.arrCities,
                // @ts-ignore
                store: filters.arrStores,
                // @ts-ignore
                waresGroup: filters.waresGroups,
                // @ts-ignore
                producer: filters.producers,
                // @ts-ignore
                sending: filters.sendingValue,
            });
        }
    };

    const collapsedClick = useCallback(() => {
        setCollapsed(!collapsed);
    }, [collapsed]);

    return (
        <TableScheduleConditions
            id="schedule-conditions-table"
            tableContent={dataSource}
            loading={loadingConditions || loading}
            scroll={scroll}
            tableConditionsFilters={
                tableConditionsContent ? tableConditionsContent.filter : defaultFilters
            }
            tableConditionsFiltersValue={tableConditionsFiltersValue}
            onTableChange={onTableChange}
            columnsAdd={columnsAdd}
            isPreview={false}
            collapsedClick={collapsedClick}
            collapsed={collapsed}
        />
    );
};
