import { useSelector } from "react-redux"
import { useNavigate } from "react-router-dom"
import { priceChangeApi } from "api/priceChange/api"
import { HeaderPriceChangeComponent } from "components/services/priceChange/header"
import { downloadExcel } from "containers/main/excel"
import { openNotification } from "modules/common"
import { priceChangeActions } from "redux/actions"
import { IRootState } from "redux/reducers/state"
import { useAppDispatch } from "redux/store"

export const HeaderPriceChangeContainer = () => {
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

    const handleDownloadExcel = async () => {
        try {
            if (!priceChangeState.waresGroup) {
                openNotification("error", "Ошибка", "Выберите прайс-лист")
                return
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
    }

    const handleClickAddApplication = () => {
        if (!priceChangeState.waresGroup) {
            openNotification("error", "Ошибка", "Выберите прайс-лист")
            return
        }

        dispatch(priceChangeActions.setViewApplicationAdd(true))
        navigate("/services/application", { replace: true })
    }

    const handleShowInactivePriceChange = (checked: boolean) => {
        dispatch(priceChangeActions.setWaresGroupDisabled(checked))
    }

    const handleReLoad = () => {
        dispatch(priceChangeActions.reLoadApplications(true))
        dispatch(priceChangeActions.reLoadWaresgroups(true))
    }

    return (
        <HeaderPriceChangeComponent
            instruction={instruction}
            downloadExcel={handleDownloadExcel}
            showInactivePriceChange={handleShowInactivePriceChange}
            waresGroupDisabled={priceChangeState.waresGroupDisabled}
            clickAddApplication={handleClickAddApplication}
            reLoad={handleReLoad}
        />
    )
}
