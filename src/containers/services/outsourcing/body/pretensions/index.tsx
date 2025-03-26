/* eslint-disable */

import { useCallback, useEffect } from "react"
import { useSelector } from "react-redux"
import { IRootState } from "redux/reducers/state"
import { useAppDispatch } from "redux/store"
import { outsourcingApi } from "api/outsourcing/api"
import { outsourcingActions } from "redux/actions"
import { OutsourcingPretensionsComponent } from "components/services/outsourcing/body/pretensions"
import { IOutsourcingPretensionsTableRow } from "api/outsourcing/types"

export const OutsourcingPretensionsContainer: React.FC = () => {
    const dispatch = useAppDispatch()
    const stateOutsourcing = useSelector(
        (state: IRootState) => state.outsourcing
    )
    const stateCommon = useSelector((state: IRootState) => state.common)
    const currentSupplier = useSelector(
        (state: IRootState) => state.user.currentSupplier
    )

    // const [employeeDeletePerformFetch] =
    //   outsourcingApi.endpoints.deleteOtsourcingEmployee.useMutation();

    const {
        data: dataApi,
        refetch: refreshTablePretensions,
        isFetching: loadingPretensions,
    } = outsourcingApi.endpoints.getOtsourcingPretensions.useQuery({
        supplierCode: currentSupplier.id,
        dateFrom: stateOutsourcing.period.startDate,
        dateTo: stateOutsourcing.period.endDate,
        stores:
            stateCommon.checkStores.length !==
            stateCommon.availableStores.length
                ? stateCommon.checkStores.map((param) => param.id).join(",")
                : "None",
    })

    useEffect(() => {
        if (stateOutsourcing.reloadPretensions) {
            refreshTablePretensions()
            dispatch(outsourcingActions.setReloadPretensions(false))
        }
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [stateOutsourcing.reloadPretensions])

    const pretensionInfo = useCallback(
        (record: IOutsourcingPretensionsTableRow, index: number) => {
            dispatch(outsourcingActions.setEditPretensionId(record.guid))
            dispatch(outsourcingActions.setViewAddPretension(true))
        },
        [dispatch]
    )

    return (
        <OutsourcingPretensionsComponent
            tableContent={dataApi ? dataApi.data.tableContent : []}
            loading={loadingPretensions}
            filterListShop={dataApi ? dataApi.data.shop : []}
            filterListStatus={dataApi ? dataApi.data.status : []}
            filterListResponsible={dataApi ? dataApi.data.responsible : []}
            pretensionInfo={pretensionInfo}
        />
    )
}
