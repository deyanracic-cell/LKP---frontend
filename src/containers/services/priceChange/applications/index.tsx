import { useEffect, useState } from "react"
import { Dayjs } from "dayjs"
import { useNavigate } from "react-router-dom"
import scrollIntoView from "scroll-into-view"
import { useSelector } from "react-redux"
import { IRootState } from "redux/reducers/state"
import { ApplicationsComponent } from "components/services/priceChange/applications"
import { priceChangeActions } from "redux/actions"
import { priceChangeApi } from "api/priceChange/api"
import { IApplications } from "api/priceChange/types"
import { useAppDispatch } from "redux/store"
import { getTableContent } from "api/priceChange/util"
import { IFilterParamsForApplications } from "types"

export const ApplicationsContainer = () => {
    const navigate = useNavigate()
    const dispatch = useAppDispatch()
    const supplierId = useSelector(
        (state: IRootState) => state.user.currentSupplier.id
    )
    const priceChangeState = useSelector(
        (state: IRootState) => state.priceChange
    )
    const [isLoading, setIsLoading] = useState(false)
    const [applicationsState, setApplicationsState] = useState(
        [] as IApplications[]
    )
    const [filterParams, setFilterParams] =
        useState<IFilterParamsForApplications>(
            {} as IFilterParamsForApplications
        )

    const {
        data: applicationsForPriceChange,
        isFetching: isFetchingApplicationsForPriceChange,
        refetch: refetchApplicationsForPriceChange,
    } = priceChangeApi.endpoints.getApplicationsPriceChange.useQuery({
        supplierId,
    })

    useEffect(() => {
        if (priceChangeState.reLoadApplications) {
            refetchApplicationsForPriceChange()
            dispatch(priceChangeActions.reLoadApplications(false))
        }
    }, [priceChangeState.reLoadApplications])

    useEffect(() => {
        setApplicationsState(applicationsForPriceChange?.tableContent ?? [])
        // @ts-ignore
        scrollIntoView(document.querySelector(".scroll-to-row"), {
            align: {
                top: 0,
            },
        })
    }, [applicationsForPriceChange])

    const handleClickOnRowInTable = (record: IApplications) => {
        if (!record.applicationId) {
            return
        }

        dispatch(
            priceChangeActions.setEditApplicationID([record.applicationId])
        )
        dispatch(priceChangeActions.setViewApplicationAdd(true))
        navigate("/services/application", { replace: true })
    }

    const handleConfirmSearch = (value: string, field: string) => {
        if (field === "name") {
            setFilterParams({ ...filterParams, name: value })
        } else {
            setFilterParams({ ...filterParams, number: value })
        }
    }

    const handleExpandRowInTable = (expanded: boolean, key: string) => {
        let newKeys: string[] = []

        if (expanded) {
            newKeys = [...priceChangeState.expandedRowKeys, key]
        } else {
            newKeys = priceChangeState.expandedRowKeys.filter((i) => i !== key)
        }

        dispatch(priceChangeActions.setExpandedRowKeys(newKeys))
    }

    const datePickerOnChangeHandler = (date: Dayjs | null) => {
        setFilterParams({ ...filterParams, date })
    }

    useEffect(() => {
        setIsLoading(true)
        if (!filterParams.date && !filterParams.name && !filterParams.number) {
            setApplicationsState(applicationsForPriceChange?.tableContent ?? [])
        } else {
            const filterDataApi = applicationsForPriceChange?.dataApi.filter(
                (a) => {
                    const fDate = filterParams.date
                        ? filterParams.date?.isSame(a.date, "day")
                        : true
                    if (!fDate) {
                        return false
                    }
                    const fNumber = filterParams.number
                        ? a.number
                              .toUpperCase()
                              .includes(filterParams.number.toUpperCase())
                        : true
                    if (!fNumber) {
                        return false
                    }
                    const fName = filterParams.name
                        ? a.name
                              .toUpperCase()
                              .includes(filterParams.name.toUpperCase())
                        : true

                    return fName
                }
            )
            setApplicationsState(
                filterDataApi ? getTableContent(filterDataApi) : []
            )
        }
        setIsLoading(false)
    }, [filterParams])

    return (
        <ApplicationsComponent
            isLoading={isFetchingApplicationsForPriceChange || isLoading}
            applications={applicationsState}
            clickOnRowInTable={handleClickOnRowInTable}
            expandedRowKeys={priceChangeState.expandedRowKeys}
            expandRowInTable={handleExpandRowInTable}
            editApplicationId={priceChangeState.editApplicationId[0]}
            confirmSearch={handleConfirmSearch}
            datePickerOnChangeHandler={datePickerOnChangeHandler}
            filterParams={filterParams}
        />
    )
}
