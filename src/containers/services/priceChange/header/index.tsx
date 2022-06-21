
import { HeaderPriceChangeComponent } from 'components/services/priceChange/header'
import { base64ToBlob, excelMimeTypes } from 'containers/main/excel'
import { useFetch } from 'hooks'
import { checkFetchResponse, openNotification } from 'modules/common'
import { EXCEL_PRICE_DOWNLOAD } from 'modules/endpoints'
import { useCallback, useEffect } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { priceChangeActions } from 'redux/actions'
import { IRootState } from 'redux/reducers/state'


export const HeaderPriceChangeContainer: React.FC = () => { 
    const dispatch = useDispatch()  
    const instruction = useSelector(
        (state: IRootState) => state.common.instruction.priceChange
    )
    const currentSupplier = useSelector(
        (state: IRootState) => state.user.currentSupplier
    )
    const priceChangeState = useSelector(
        (state: IRootState) => state.priceChange
    )

    const {
        response: excelPriceDownloadResponse,
        performFetch: excelPriceDownloadPerformFetch,
    } = useFetch(EXCEL_PRICE_DOWNLOAD)


    const handleClickExcel = useCallback((event: any) => {
        if (!priceChangeState.waresGroup){
            openNotification('error', 'Ошибка', 'Выберите прайс-лист')
            return false
        }
        dispatch(priceChangeActions.loading(true))
        excelPriceDownloadPerformFetch({
            parameters: {
                supplierId: currentSupplier.id,
                waresGroup: priceChangeState.waresGroup?.id
            },
        })
    },[currentSupplier.id, dispatch, excelPriceDownloadPerformFetch, priceChangeState.waresGroup])


    const handleClickAddApplication = useCallback((event: any) => {
        if (!priceChangeState.waresGroup){
            openNotification('error', 'Ошибка', 'Выберите прайс-лист')
            return false
        }
        dispatch(priceChangeActions.setViewApplicationAdd(true))
    },[dispatch, priceChangeState.waresGroup])


    const disabledClick = useCallback((checked: boolean) => {
        dispatch(priceChangeActions.setWaresGroupDisabled(checked))
    }, [dispatch])


    const reLoad = useCallback(() => {
        dispatch(priceChangeActions.reLoadApplications(true))
        dispatch(priceChangeActions.reLoadWaresgroups(true))
    }, [dispatch])



    const downloadExcel = useCallback((data: string) => {
        const blob = base64ToBlob(data, excelMimeTypes[1])
        const blobUrl = URL.createObjectURL(blob)
        const link: any = document.getElementById('priceDownloadExcel')
        if (link === null) return
        link.href = blobUrl
        link.download = `ПрайсЛист(${priceChangeState.waresGroup?.value})_${currentSupplier.value}.xlsx`
        link.click()
        URL.revokeObjectURL(blobUrl)
    }, [currentSupplier.value, priceChangeState.waresGroup?.value])

    useEffect(() => {
        const checkResult = checkFetchResponse(excelPriceDownloadResponse)
        if (checkResult.loading) return
        if (checkResult.error) {
            dispatch(priceChangeActions.loading(false))
            openNotification('error', 'Ошибка', checkResult.message)
            return
        }
        if (checkResult.data === undefined) return
        downloadExcel(checkResult.data)
        dispatch(priceChangeActions.loading(false))
    }, [excelPriceDownloadResponse])

    return <HeaderPriceChangeComponent
            instruction={instruction}
            handleClickExcel={handleClickExcel}
            disabledClick={disabledClick}
            waresGroupDisabled={priceChangeState.waresGroupDisabled}
            handleClickAddApplication={handleClickAddApplication}
            reLoad={reLoad}
        />
}

export default HeaderPriceChangeContainer
