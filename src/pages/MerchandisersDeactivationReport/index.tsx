import React, { useCallback, useMemo, useState } from 'react';
import { useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';

import { PageHeader } from '@ant-design/pro-layout';
import { Button, DatePicker, Flex, Table } from 'antd';
import { ColumnsType } from 'antd/es/table';
import { useGetDeactivationReportQuery } from 'api/merchandisersDeactivationReport/api';
import { DeactivationReportParams } from 'api/merchandisersDeactivationReport/types';
import {
    DeactivationReasonSelect,
    MerchandisingSwitchTo1CWarning,
} from 'components/services/merchandising/common';
import { TitlePage } from 'components/ui/titlePage/titlePage';
import dayjs, { Dayjs } from 'dayjs';
import { IRootState } from 'redux/reducers/state';
import { DateFormat } from 'types';
import { IMerchandisersDeactivationReportItem } from 'types/merchandisersDeactivationReport';
import { exportDeactivationReportToExcel } from 'utils/merchandising';

import { BaseButton } from '../../components/ui/BaseButton/BaseButton';

dayjs.locale('ru');

const MerchandisersDeactivationReport = () => {
    const navigate = useNavigate();

    const [range, setRange] = useState<[Dayjs | null, Dayjs | null] | null>(null);
    const [deactivationReason, setDeactivationReason] = useState<string[] | undefined>(undefined);

    const [applied, setApplied] = useState<{
        start: Dayjs;
        end: Dayjs;
        reasons?: string[];
    } | null>(null);

    const supplierId = useSelector((state: IRootState) => state.user.currentSupplier.id);

    const queryArgs = useMemo<DeactivationReportParams | null>(() => {
        if (!applied || !supplierId) return null;

        const base = {
            startDate: applied.start.startOf('day').format(DateFormat.toStringYYY),
            endDate: applied.end.endOf('day').format(DateFormat.toStringYYY),
            supplierId,
        };

        if (applied.reasons && applied.reasons.length > 0) {
            return { ...base, deactivationReason: JSON.stringify(applied.reasons) };
        }
        return base;
    }, [applied, supplierId]);

    const { data, isFetching, isLoading } = useGetDeactivationReportQuery(queryArgs!, {
        skip: !queryArgs,
    });

    const columns: ColumnsType<IMerchandisersDeactivationReportItem> = useMemo(
        () => [
            {
                title: 'Мерчандайзер',
                dataIndex: 'merchandiserName',
                key: 'merchandiserName',
                fixed: 'left',
                width: 180,
            },
            {
                title: 'Период',
                dataIndex: 'period',
                key: 'period',
                width: 180,
                ellipsis: true,
                render: (value) => dayjs(value).format('DD.MM.YYYY'),
            },
            {
                title: 'Причина деактивации',
                dataIndex: 'reasonForDeactivation',
                key: 'reasonForDeactivation',
                width: 220,
                ellipsis: true,
            },
            {
                title: 'Пользователь',
                dataIndex: 'userName',
                key: 'userName',
                width: 220,
                ellipsis: true,
            },
        ],
        [],
    );

    const dataSource = useMemo(() => {
        return applied ? (data?.data ?? []) : [];
    }, [applied, data?.data]);

    const disabledBtn = useMemo(() => {
        return !supplierId || !range || !range[0] || !range[1];
    }, [range, supplierId]);

    const onApply = useCallback(() => {
        if (!range || !range[0] || !range[1] || !supplierId) return;
        setApplied({
            start: range[0],
            end: range[1],
            reasons:
                deactivationReason && deactivationReason.length ? deactivationReason : undefined,
        });
    }, [range, supplierId, deactivationReason]);

    const onReset = useCallback(() => {
        setRange(null);
        setDeactivationReason(undefined);
        setApplied(null);
    }, []);

    const onExport = useCallback(() => {
        if (!dataSource?.length) return;
        exportDeactivationReportToExcel({
            data: dataSource,
            columns,
        });
    }, [dataSource, columns]);

    return (
        <>
            <PageHeader
                backIcon={false}
                title={
                    <Flex gap={16} vertical>
                        <MerchandisingSwitchTo1CWarning />
                        <TitlePage title="Отчет деактивации мерчандайзеров" />
                    </Flex>
                }
                extra={[
                    <BaseButton
                        type="button"
                        text="Назад"
                        key="linkReport"
                        onClick={() => navigate(-1)}
                    />,
                    <BaseButton
                        text="Экспорт в Excel"
                        type="button"
                        onClick={onExport}
                        disabled={!dataSource.length}
                    />,
                ]}
            />

            <Flex vertical gap={16}>
                <Flex wrap gap={12} align="center">
                    <DatePicker.RangePicker
                        value={range}
                        onChange={(v) => setRange(v)}
                        allowClear
                        format="DD.MM.YYYY"
                    />

                    <DeactivationReasonSelect
                        mode="multiple"
                        style={{ width: 360 }}
                        value={deactivationReason}
                        onChange={(vals) => setDeactivationReason(vals)}
                        allowClear
                        placeholder="Выберите причину деактивации"
                    />

                    <Button
                        onClick={onApply}
                        disabled={disabledBtn}
                        className="green completingApplication__update"
                        size="middle"
                        htmlType="button"
                    >
                        Сформировать
                    </Button>

                    <Button onClick={onReset}>Сбросить</Button>
                </Flex>

                <Table
                    loading={isLoading || isFetching}
                    dataSource={dataSource}
                    columns={columns}
                    bordered
                    size="small"
                    rowKey={(r) =>
                        `${r.merchandiserName}_${r.period}_${r.reasonForDeactivation}_${r.userName}`
                    }
                    scroll={{ x: 1100, y: 600 }}
                />
            </Flex>
        </>
    );
};

export default MerchandisersDeactivationReport;
