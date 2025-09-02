/* eslint-disable */

import { IModalConditionsPreviewContainerProps } from 'types';
import { TableScheduleConditionsPreview } from 'components/services/scheduleDelivery/body/applicationPreview';
import { useEffect, useState } from 'react';
import { ITableScheduleConditionsFilters } from 'api/scheduleDelivery/types';

export const ModalConditionsPreviewContainer: React.FC<IModalConditionsPreviewContainerProps> = (
    props,
) => {
    const [tableConditionsFiltersValue, setTableConditionsFiltersValue] = useState(
        null as null | ITableScheduleConditionsFilters,
    );

    useEffect(() => {
        setTableConditionsFiltersValue(null);
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [props.visiblePreview]);

    const onTableChange = (pagination: any, filters: any) => {
        setTableConditionsFiltersValue({
            format: filters.arrFormats,
            region: filters.arrRegions,
            city: filters.arrCities,
            store: filters.arrStores,
            waresGroup: filters.waresGroups,
            producer: filters.producers,
            sending: filters.sendingValue,
        });
    };

    return (
        <TableScheduleConditionsPreview
            visible={props.visiblePreview}
            setVisible={props.setVisiblePreview}
            paramsApplicationRequest={props.paramsApplicationRequest}
            tableConditionsFiltersValue={tableConditionsFiltersValue}
            onTableChange={onTableChange}
        />
    );
};
