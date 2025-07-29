/* eslint-disable */

import { Modal } from 'antd';
import { ITableScheduleConditionsPreviewFormProps } from 'types';
import { TableScheduleConditions } from '../conditions';
import { useCallback, useState } from 'react';
import { scheduleDeliveryApi } from 'api/scheduleDelivery/api';
import { ITableScheduleConditionsFilters } from 'api/scheduleDelivery/types';
import { ReactComponent as ModalCloseIcon } from 'icons/cancel.svg';
import './styles.css';

export const TableScheduleConditionsPreview: React.FC<ITableScheduleConditionsPreviewFormProps> = (
    props,
) => {
    const [collapsed, setCollapsed] = useState(true);
    const defaultFilter = {
        format: null,
        region: null,
        city: null,
        store: null,
        waresGroup: null,
        producer: null,
        sending: null,
    } as ITableScheduleConditionsFilters;

    const collapsedClick = useCallback(() => {
        setCollapsed(!collapsed);
    }, [collapsed]);
    const {
        data,
        isFetching: loading,
        isError,
    } = scheduleDeliveryApi.endpoints.getApplicationPreview.useQuery(
        props.paramsApplicationRequest,
        {
            skip: !props.visible,
        },
    );

    return (
        <Modal
            className="modal preview-application TableScheduleConditionsPreview"
            width="calc(90dvw)"
            // bodyStyle={{ overflowY: "auto" }}
            styles={{ body: { overflowY: 'auto' } }}
            centered
            keyboard
            maskClosable
            getContainer={false}
            title="Предварительный просмотр графиков"
            open={props.visible}
            closeIcon={<ModalCloseIcon />}
            onCancel={() => {
                props.setVisible(false);
            }}
            footer={null}
        >
            <TableScheduleConditions
                id="schedule-conditions-preview-table"
                loading={loading}
                tableContent={isError ? [] : data ? data.data : []}
                scroll={'calc(50vh)'}
                tableConditionsFilters={data ? data.filter : defaultFilter}
                onTableChange={props.onTableChange}
                tableConditionsFiltersValue={props.tableConditionsFiltersValue}
                columnsAdd={[]}
                isPreview={true}
                collapsedClick={collapsedClick}
                collapsed={collapsed}
            />
        </Modal>
    );
};
