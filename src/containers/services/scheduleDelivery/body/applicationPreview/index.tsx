import {
    IModalConditionsPreviewContainerProps, ITableScheduleConditionsFilters,
} from 'types'
import { TableScheduleConditionsPreview } from 'components/services/scheduleDelivery/body/applicationPreview'
import { useEffect, useState } from 'react'

export const ModalConditionsPreviewContainer: React.FC<
    IModalConditionsPreviewContainerProps
> = (props) => {
    
    const [tableConditionsFiltersValue, setTableConditionsFiltersValue] = useState(
    null as null | ITableScheduleConditionsFilters)

    useEffect(() => {
        setTableConditionsFiltersValue(null)
    }, [props.visiblePreview])


    const onTableChange = (pagination:any, filters:any) => {
        setTableConditionsFiltersValue({
            format: filters.arrFormats, 
            region: filters.arrRegions, 
            city: filters.arrCities, 
            store: filters.arrStores, 
            waresGroup: filters.waresGroups, 
            producer: filters.producers, 
            sending: filters.sendingValue
        })
    }

    return (
        <TableScheduleConditionsPreview
            tableContent={props.tableConditionsPreviewContent}
            visible={props.visiblePreview}
            loading={props.loadingConditionsPreview}
            closeModal={props.closePreview}
            tableConditionsFilters={props.tableConditionsFilters}
            tableConditionsFiltersValue={tableConditionsFiltersValue}
            onTableChange={onTableChange}
        />
    )
}
