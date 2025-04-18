import React, { useEffect, useState } from "react"
import { useSelector } from "react-redux"
import { Select, Spin } from "antd"
import { Line, LineChart, Tooltip, XAxis, YAxis } from "recharts"
import dayjs from "dayjs"

import { widgetsApi } from "api/widgets/api"
import { outsourcingApi } from "api/outsourcing/api"
import { authorizedServices, Services } from "base/router"
import { IRootState } from "redux/reducers/state"
import { IPlanFactPostRequest } from "api/widgets/types"
import { DateFormat } from "types"

import { createDatesArr, createMonthsArr, flatAllDaysOfStores } from "./helpers"
import "./styles.css"

export const PlanFactDivergenceComponent = () => {
    const userRoles = useSelector((state: IRootState) => {
        return state.user.roles
    })
    const currentSupplier = useSelector(
        (state: IRootState) => state.user.currentSupplier
    )
    const stateCommon = useSelector((state: IRootState) => {
        return state.common
    })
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
            .startOf("month")
            .locale("ru")
            .format(DateFormat.toServerString),
        dateTo: dayjs()
            .endOf("month")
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
                .endOf("month")
                .format(DateFormat.toServerString),
        })
    }

    const onChangeStores = (value: string[]) => {
        let v = value

        if (value.includes("all")) {
            v = stateCommon.availableStores.map((param) => param.id)
        }

        setFilterData({
            ...filterData,
            stores: v?.map((el: string) => ({ store: el })),
        })
    }

    const allDaysOfStores = flatAllDaysOfStores(respDays?.data?.rows || [])
    const months = createMonthsArr()
    const { arrOfDates, diffHours } = createDatesArr(
        filterData.dateFrom,
        allDaysOfStores
    )

    if (!authServices.has(Services.outsourcing)) return null

    return (
        <div className="PlanFactDivergence">
            <div className="PlanFactDivergence__blockHeader">
                <h3 className="PlanFactDivergence__title">План факт</h3>
                <div className="PlanFactDivergence__selectors">
                    <Select
                        mode="multiple"
                        maxTagCount="responsive"
                        placeholder="Укажите магазины"
                        optionFilterProp="children"
                        allowClear
                        value={filterData?.stores?.map((el) => el.store)}
                        className="PlanFactDivergence__select PlanFactDivergence__selectStores"
                        onChange={onChangeStores}
                    >
                        <Select.Option key="all" value="all">
                            Выбрать все
                        </Select.Option>
                        {stateCommon?.availableStores?.map((param) => (
                            <Select.Option key={param.id} value={param.id}>
                                {param.value}
                            </Select.Option>
                        ))}
                    </Select>
                    <Select
                        className="PlanFactDivergence__select"
                        defaultValue={filterData.dateFrom}
                        onChange={onChangeMonth}
                    >
                        {months.map((month) => (
                            <Select.Option
                                key={String(month)}
                                value={String(month)}
                            >
                                {dayjs(month).locale("ru").format("MMM YYYY")}
                            </Select.Option>
                        ))}
                    </Select>
                </div>
            </div>
            <div>
                <p className="PlanFactDivergence__diff">
                    Расхождение:{" "}
                    {diffHours % 1 ? diffHours.toFixed(2) : diffHours} ч.
                </p>
            </div>
            <Spin spinning={isSpinning}>
                <div className="PlanFactDivergence__chartContainer">
                    <LineChart width={465} height={208} data={arrOfDates}>
                        <XAxis dataKey="date" tickLine={false} />
                        <YAxis tickLine={false} />
                        <Tooltip
                            formatter={(v) => `${v} ч`}
                            wrapperClassName="PlanFactDivergence__chartTooltip"
                        />
                        <Line
                            type="monotone"
                            dataKey="hoursFact"
                            stroke="#fe8126"
                            activeDot={{ r: 8 }}
                            name="Факт ч"
                        />
                        <Line
                            type="monotone"
                            dataKey="hoursPlan"
                            stroke="#72a534"
                            name="План ч"
                        />
                    </LineChart>
                </div>
            </Spin>
        </div>
    )
}
