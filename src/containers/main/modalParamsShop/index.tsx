/* eslint-disable */

import { useState, useEffect, useCallback } from "react"
import { useSelector } from "react-redux"
import { DateFormat, IAvailableStores, IPeriodString } from "types"
import { commonActions, outsourcingActions } from "redux/actions"
import { openNotification } from "modules/common"
import { Form } from "antd"
import { IRootState } from "redux/reducers/state"
import { useAppDispatch } from "redux/store"
import { ModalParamsShopsComponent } from "components/main/modalParamsShop"
import dayjs from "dayjs"
import { outsourcingApi } from "api/outsourcing/api"

interface Props {
    parametersVisible: boolean
    setParametersVisible: (visible: boolean) => void
    formatsParamsValue: any
    setFormatsParamsValue: (value: any) => void
    citiesParamsValue: any
    setCitiesParamsValue: (value: any) => void
    period: IPeriodString
    applyParameters: (period: IPeriodString) => void
    periodVisible: boolean
}
export const ModalParamsShopsContainer: React.FC<Props> = (props) => {
    const dispatch = useAppDispatch()
    const stateCommon = useSelector((state: IRootState) => state.common)
    const currentSupplier = useSelector(
        (state: IRootState) => state.user.currentSupplier
    )

    const [newStartDate, setNewStartDate] = useState(props.period.startDate)
    const [newEndDate, setNewEndDate] = useState(props.period.endDate)
    const [newChkStores, setCheckStoresValue] = useState([""])
    const [needReload, setNeedReload] = useState(false)
    const [employeesValue, setEmployeesValues] = useState<string[]>([])

    const [form] = Form.useForm()
    const {
        data: listSelectEmployees,
        isLoading: isLoadingEmployees,
        refetch: refreshTableEmployees,
        isFetching: loadingListSelectEmployees,
    } = outsourcingApi.endpoints.getOtsourcingEmployees.useQuery(
        {
            supplierCode: currentSupplier.id,
            stores: "None",
        },
        { skip: !props.parametersVisible }
    )

    // useEffect(() => {
    //     if (listSelectEmployees?.data?.tableContent) {
    //         const employeeGuids = listSelectEmployees?.data?.tableContent.map(
    //             (employee) => employee.employeeGuid
    //         )
    //         form.setFieldsValue({
    //             employees: employeeGuids.map((employeeGuid) => employeeGuid),
    //         })
    //         setEmployeesValues(employeeGuids)
    //     }
    // }, [listSelectEmployees, form])
    useEffect(() => {
        dispatch(
            commonActions.getFilterStores({
                formats: props.formatsParamsValue,
                cities: props.citiesParamsValue,
            })
        )
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [props.formatsParamsValue, props.citiesParamsValue, dispatch])

    useEffect(() => {
        const stores = stateCommon.filterStores.map((param) => param.id)
        form.setFieldsValue({
            stores: stores,
        })
        setCheckStoresValue(stores)
        if (needReload) {
            applyParameters()
            setNeedReload(false)
        }
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [form, needReload, stateCommon.filterStores])

    useEffect(() => {
        form.setFieldsValue({
            formats: stateCommon.availableFormats.map((param) => param.id),
        })
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [stateCommon.availableFormats])

    useEffect(() => {
        form.setFieldsValue({
            cities: stateCommon.availableCities.map((param) => param.id),
        })
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [stateCommon.availableCities])

    useEffect(() => {
        form.setFieldsValue({
            stores: stateCommon.availableStores.map((param) => param.id),
        })
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [stateCommon.availableStores])

    useEffect(() => {
        form.setFieldsValue({
            period: [
                dayjs(props.period.startDate, DateFormat.toStringDD),
                dayjs(props.period.endDate, DateFormat.toStringDD),
            ],
        })
        setNewStartDate(props.period.startDate)
        setNewEndDate(props.period.endDate)
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [props.period])

    const applyParameters = useCallback(() => {
        const tableContent: IAvailableStores[] = []
        stateCommon.filterStores.forEach((element: IAvailableStores) => {
            if (newChkStores.includes(element.id)) tableContent.push(element)
        })
        if (tableContent.length === 0) {
            openNotification("error", "Ошибка", "Не выбраны магазины!")
            return
        }
        dispatch(commonActions.loadCheckStores(tableContent))
        dispatch(
            outsourcingActions.setCheckFilterApplicationEmployees(
                employeesValue
            )
        )
        props.setParametersVisible(false)
        props.applyParameters({
            startDate: newStartDate,
            endDate: newEndDate,
        })
    }, [
        employeesValue,
        dispatch,
        newChkStores,
        newEndDate,
        newStartDate,
        props,
        stateCommon.filterStores,
    ])

    const datePickerOnChangeHandler = (date: any, dateString: string[]) => {
        if (date === null) {
            setNewStartDate(props.period.startDate)
            setNewEndDate(props.period.endDate)
        } else {
            setNewStartDate(dateString[0])
            setNewEndDate(dateString[1])
        }
    }

    const setDefaultParameters = () => {
        form.setFieldsValue({
            period: [
                dayjs(props.period.startDate, DateFormat.toStringDD),
                dayjs(props.period.endDate, DateFormat.toStringDD),
            ],
            formats: stateCommon.availableFormats.map((param) => param.id),
            cities: stateCommon.availableCities.map((param) => param.id),
            stores: stateCommon.availableStores.map((param) => param.id),
        })
        setCheckStoresValue(
            stateCommon.availableStores.map((param) => param.id)
        )
        dispatch(commonActions.loadFilterStores(stateCommon.availableStores))
        setNeedReload(true)
    }
    return (
        <ModalParamsShopsComponent
            form={form}
            parametersVisible={props.parametersVisible}
            listEmployees={
                listSelectEmployees?.data?.tableContent
                    ? listSelectEmployees?.data?.tableContent
                    : []
            }
            isLoadingEmployees={isLoadingEmployees}
            setParametersVisible={props.setParametersVisible}
            setEmployeesValues={setEmployeesValues}
            period={props.period}
            stateCommon={stateCommon}
            applyParameters={applyParameters}
            datePickerOnChangeHandler={datePickerOnChangeHandler}
            setDefaultParameters={setDefaultParameters}
            formatsParamsValue={props.formatsParamsValue}
            setFormatsParamsValue={props.setFormatsParamsValue}
            citiesParamsValue={props.citiesParamsValue}
            setCitiesParamsValue={props.setCitiesParamsValue}
            setCheckStoresValue={setCheckStoresValue}
            periodVisible={props.periodVisible}
        />
    )
}
