import React, { useEffect, useState } from "react"
import { useSelector } from "react-redux"
import { Select, Spin } from "antd"
import { BarChart, Bar, XAxis, YAxis, Tooltip } from "recharts"
import dayjs from "dayjs"

import { widgetsApi } from "api/widgets/api"
import { outsourcingApi } from "api/outsourcing/api"
import { authorizedServices, Services } from "base/router"
import { IRootState } from "redux/reducers/state"
import { IPlanFactPostRequest } from "api/widgets/types"
import { DateFormat } from "types"

import { createDatesArr, createYearsArr, flatAllDaysOfStores } from "./helpers"
import { CustomTooltip } from "./customTooltip"
import "./styles.css"

export const PlanFactYearDivergenceComponent = () => {
    const userRoles = useSelector((state: IRootState) => {
        return state.user.roles
    })
    const currentSupplier = useSelector(
        (state: IRootState) => state.user.currentSupplier
    )
    const authServices = authorizedServices(userRoles)
    const {
        data: workTypesData,
        isLoading: isLoadingTypes,
        isFetching: isFetchingTypes,
    } = outsourcingApi.endpoints.getWorkTypes.useQuery(undefined, {
        skip: !authServices.has(Services.outsourcing),
    })
    const workTypesModified = (workTypesData || []).map((el) => ({
        typeWork: el.guid,
    }))
    const [filterData, setFilterData] = useState<IPlanFactPostRequest>({
        cities: [],
        dateFrom: dayjs()
            .startOf("year")
            .locale("ru")
            .format(DateFormat.toServerString),
        dateTo: dayjs()
            .endOf("year")
            .locale("ru")
            .format(DateFormat.toServerString),
        directions: [],
        stores: [],
        supplierId: currentSupplier?.id,
        typeWorks: [],
    })

    const {
        data: respDays,
        isLoading,
        isFetching,
    } = widgetsApi.endpoints.postPlanFactDivergence.useQuery(filterData, {
        skip: !filterData.typeWorks?.length,
    })

    const isSpinning =
        isLoading || isFetching || isLoadingTypes || isFetchingTypes

    useEffect(() => {
        if (!filterData.typeWorks.length && workTypesModified.length > 0) {
            setFilterData({
                ...filterData,
                typeWorks: workTypesModified,
            })
        }
    }, [workTypesModified])

    const onChangeMonth = (value: string) => {
        setFilterData({
            ...filterData,
            dateFrom: value,
            dateTo: dayjs(value)
                .endOf("year")
                .format(DateFormat.toServerString),
        })
    }

    const allDaysOfStores = flatAllDaysOfStores(respDays?.data?.rows || [])
    const years = createYearsArr()
    const { arrOfDates, diffHours, provisionData } = createDatesArr(
        filterData.dateFrom,
        allDaysOfStores
    )

    if (!authServices.has(Services.outsourcing)) return null

    return (
        <div className="PlanFactYearDivergence">
            <div className="PlanFactYearDivergence__blockHeader">
                <h3 className="PlanFactYearDivergence__title">План факт год</h3>
                <div className="PlanFactYearDivergence__selectors">
                    <Select
                        className="PlanFactYearDivergence__select"
                        defaultValue={filterData.dateFrom}
                        onChange={onChangeMonth}
                    >
                        {years.map((year) => (
                            <Select.Option
                                key={String(year)}
                                value={String(year)}
                            >
                                {dayjs(year).locale("ru").format("YYYY")}
                            </Select.Option>
                        ))}
                    </Select>
                </div>
            </div>
            <div>
                <p className="PlanFactYearDivergence__diff">
                    Расхождение: {diffHours}, Обе-ть: {provisionData}
                </p>
            </div>
            <Spin spinning={isSpinning}>
                <div className="PlanFactYearDivergence__chartContainer">
                    <BarChart
                        width={460}
                        height={208}
                        data={arrOfDates}
                        margin={{ left: -30 }}
                    >
                        <XAxis dataKey="date" tickLine={false} interval={0} />
                        <YAxis tickLine={false} />
                        <Tooltip
                            content={<CustomTooltip />}
                            cursor={{ fill: "#eeeeee" }}
                        />
                        <Bar dataKey="hoursPlan" name="План ч" fill="#fe8126" />
                        <Bar dataKey="hoursFact" name="Факт ч" fill="#72a534" />
                    </BarChart>
                </div>
            </Spin>
        </div>
    )
}
