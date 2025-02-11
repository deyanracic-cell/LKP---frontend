/* eslint-disable */

import { priceChangeApi } from "api/priceChange/api"
import { HeaderPriceChangeComponent } from "components/services/priceChange/header"
import { downloadExcel } from "containers/main/excel"
import { openNotification } from "modules/common"
import { useCallback } from "react"
import { useSelector } from "react-redux"
import { useNavigate } from "react-router-dom"
import { priceChangeActions } from "redux/actions"
import { IRootState } from "redux/reducers/state"
import { useAppDispatch } from "redux/store"

export const HeaderPriceChangeContainer: React.FC = () => {
    const navigate = useNavigate()
    const dispatch = useAppDispatch()
    const instruction = useSelector(
        (state: IRootState) => state.common.instruction.priceChange
    )
    const currentSupplier = useSelector(
        (state: IRootState) => state.user.currentSupplier
    )
    const priceChangeState = useSelector(
        (state: IRootState) => state.priceChange
    )

    const [excelPriceDownloadPerformFetch] =
        priceChangeApi.endpoints.getExcelWaresGroup.useLazyQuery()

    const handleClickExcel = useCallback(
        async (event: any) => {
            try {
                if (!priceChangeState.waresGroup) {
                    openNotification("error", "Ошибка", "Выберите прайс-лист")
                    return false
                }
                dispatch(priceChangeActions.loading(true))
                const response = await excelPriceDownloadPerformFetch({
                    supplierId: currentSupplier.id,
                    waresGroup: priceChangeState.waresGroup?.id,
                }).unwrap()

                downloadExcel(
                    response.data,
                    `ПрайсЛист(${priceChangeState.waresGroup?.value})_${currentSupplier.value}.xlsx`,
                    () => dispatch(priceChangeActions.loading(false))
                )
            } finally {
                dispatch(priceChangeActions.loading(false))
            }
        },
        [
            currentSupplier.id,
            currentSupplier.value,
            dispatch,
            excelPriceDownloadPerformFetch,
            priceChangeState.waresGroup,
        ]
    )

    const handleClickAddApplication = useCallback(
        (event: any) => {
            if (!priceChangeState.waresGroup) {
                openNotification("error", "Ошибка", "Выберите прайс-лист")
                return false
            }
            dispatch(priceChangeActions.setViewApplicationAdd(true))
            navigate("/services/application", { replace: true })
        },
        [dispatch, priceChangeState.waresGroup]
    )

    const disabledClick = useCallback(
        (checked: boolean) => {
            dispatch(priceChangeActions.setWaresGroupDisabled(checked))
        },
        [dispatch]
    )

    const reLoad = useCallback(() => {
        dispatch(priceChangeActions.reLoadApplications(true))
        dispatch(priceChangeActions.reLoadWaresgroups(true))
    }, [dispatch])

    return (
        <HeaderPriceChangeComponent
            instruction={instruction}
            handleClickExcel={handleClickExcel}
            disabledClick={disabledClick}
            waresGroupDisabled={priceChangeState.waresGroupDisabled}
            handleClickAddApplication={handleClickAddApplication}
            reLoad={reLoad}
        />
    )
}
