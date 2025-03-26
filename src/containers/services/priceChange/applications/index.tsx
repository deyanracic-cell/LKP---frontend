/* eslint-disable */

import React, { useEffect, useCallback, useState } from "react"
import { useSelector } from "react-redux"
import { IRootState } from "redux/reducers/state"
import { ApplicationsComponent } from "components/services/priceChange/applications"
import { priceChangeActions } from "redux/actions"
import scrollIntoView from "scroll-into-view"
import { priceChangeApi } from "api/priceChange/api"
import { IApplications } from "api/priceChange/types"
import { useAppDispatch } from "redux/store"
import { getTableContent } from "api/priceChange/util"
import { Dayjs } from "dayjs"
import { useNavigate } from "react-router-dom"

export const ApplicationsContainer: React.FC = () => {
    const navigate = useNavigate()
    const dispatch = useAppDispatch()
    const currentSupplier = useSelector(
        (state: IRootState) => state.user.currentSupplier
    )
    const priceChangeState = useSelector(
        (state: IRootState) => state.priceChange
    )

    const {
        data: applications,
        isFetching: loadingApplications,
        refetch: reLoadApplications,
    } = priceChangeApi.endpoints.getApplicationsPriceChange.useQuery({
        supplierId: currentSupplier.id,
    })
    const [loading, setLoading] = useState(false)

    const [applicationsState, setApplicationsState] = useState(
        [] as IApplications[]
    )

    const [filterParams, setFilterParams] = useState(
        {} as { name: string; number: string; date: Dayjs | null }
    )

    useEffect(() => {
        if (priceChangeState.reLoadApplications) {
            reLoadApplications()
            dispatch(priceChangeActions.reLoadApplications(false))
        }
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [currentSupplier, priceChangeState.reLoadApplications])

    useEffect(() => {
        setApplicationsState(
            applications?.tableContent ? applications?.tableContent : []
        )
        //@ts-ignore
        scrollIntoView(document.querySelector(".scroll-to-row"), {
            align: {
                top: 0,
            },
        })
    }, [applications])

    const rowOnClick = useCallback(
        (record: IApplications, rowIndex: number) => {
            if (!record.applicationId) {
                return false
            }
            dispatch(
                priceChangeActions.setEditApplicationID(record.applicationId)
            )
            dispatch(priceChangeActions.setViewApplicationAdd(true))
            navigate("/services/application", { replace: true })
        },
        [dispatch]
    )

    const confirmSearch = useCallback(
        (value: string, field: string) => {
            if (field === "name") {
                setFilterParams(
                    Object.assign({}, filterParams, { name: value })
                )
            } else {
                setFilterParams(
                    Object.assign({}, filterParams, { number: value })
                )
            }
        },
        [filterParams]
    )

    const onExpand = useCallback(
        (expanded: boolean, key: string) => {
            let newKeys: string[] = []
            if (expanded) {
                newKeys = [...priceChangeState.expandedRowKeys, key]
            } else {
                newKeys = priceChangeState.expandedRowKeys.filter(
                    (i) => i !== key
                )
            }
            dispatch(priceChangeActions.setExpandedRowKeys(newKeys))
        },
        [dispatch, priceChangeState.expandedRowKeys]
    )

    const datePickerOnChangeHandler = useCallback(
        (date: Dayjs | null) => {
            setFilterParams(Object.assign({}, filterParams, { date: date }))
        },
        [filterParams]
    )

    useEffect(() => {
        setLoading(true)
        if (!filterParams.date && !filterParams.name && !filterParams.number) {
            setApplicationsState(
                applications?.tableContent ? applications?.tableContent : []
            )
        } else {
            const filterDataApi = applications?.dataApi.filter((a) => {
                const fDate = filterParams.date
                    ? filterParams.date?.isSame(a.date, "day")
                    : // ? dayjs(a.date, 'YYYY-MM-DDTHH:mm:ss').isBetween(
                      //     filterParams.date[0],
                      //     filterParams.date[1],
                      //     "days",
                      //     "[]"
                      //   )
                      true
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
            })
            setApplicationsState(
                filterDataApi ? getTableContent(filterDataApi) : []
            )
        }
        setLoading(false)
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [filterParams])

    return (
        <ApplicationsComponent
            loading={loadingApplications || loading}
            data={applicationsState}
            rowOnClick={rowOnClick}
            expandedRowKeys={priceChangeState.expandedRowKeys}
            onExpand={onExpand}
            editApplicationId={priceChangeState.editApplicationId}
            confirmSearch={confirmSearch}
            datePickerOnChangeHandler={datePickerOnChangeHandler}
            filterParams={filterParams}
        />
    )
}
