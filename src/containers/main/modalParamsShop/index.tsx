import {
    useState,
    useEffect,
    useCallback,
    FC,
    SetStateAction,
    Dispatch,
} from "react"
import { useSelector } from "react-redux"
import { commonActions, outsourcingActions } from "redux/actions"
import { useAppDispatch } from "redux/store"
import { IRootState } from "redux/reducers/state"
import dayjs from "dayjs"
import { Form } from "antd"
import { ModalParamsShopsComponent } from "components/main/modalParamsShop"
import { outsourcingApi } from "api/outsourcing/api"
import { openNotification } from "modules/common"
import { DateFormat, IAvailableStores, IPeriodString } from "types"

interface IModalParamsShopsContainerProps {
    parametersVisible: boolean
    setParametersVisible: Dispatch<SetStateAction<boolean>>
    formatsParamsValue: string[]
    setFormatsParamsValue: Dispatch<SetStateAction<string[]>>
    citiesParamsValue: string[]
    setCitiesParamsValue: Dispatch<SetStateAction<string[]>>
    period: IPeriodString
    applyParameters: (period: IPeriodString) => void
    periodVisible: boolean
}

export const ModalParamsShopsContainer: FC<IModalParamsShopsContainerProps> = (
    props
) => {
    const dispatch = useAppDispatch()
    const stateCommon = useSelector((state: IRootState) => state.common)
    const currentSupplier = useSelector(
        (state: IRootState) => state.user.currentSupplier
    )
    const [newStartDate, setNewStartDate] = useState(props.period.startDate)
    const [newEndDate, setNewEndDate] = useState(props.period.endDate)
    const [newChkStores, setCheckStoresValue] = useState<string[]>([])
    const [needReload, setNeedReload] = useState(false)
    const [employeesValue, setEmployeesValues] = useState<string[]>([])
    const [form] = Form.useForm()
    const { data: listSelectEmployees, isLoading: isLoadingEmployees } =
        outsourcingApi.endpoints.getOtsourcingEmployees.useQuery(
            {
                supplierCode: currentSupplier.id,
                stores: "None",
            },
            { skip: !props.parametersVisible }
        )

    useEffect(() => {
        dispatch(
            commonActions.getFilterStores({
                formats: props.formatsParamsValue,
                cities: props.citiesParamsValue,
            })
        )
    }, [props.formatsParamsValue, props.citiesParamsValue, dispatch])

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

    useEffect(() => {
        const stores = stateCommon.filterStores.map((param) => param.id)
        form.setFieldsValue({ stores })
        setCheckStoresValue(stores)
        if (needReload) {
            applyParameters()
            setNeedReload(false)
        }
    }, [form, needReload, stateCommon.filterStores])

    useEffect(() => {
        form.setFieldsValue({
            formats: stateCommon.availableFormats.map((param) => param.id),
        })
    }, [stateCommon.availableFormats])

    useEffect(() => {
        form.setFieldsValue({
            cities: stateCommon.availableCities.map((param) => param.id),
        })
    }, [stateCommon.availableCities])

    useEffect(() => {
        form.setFieldsValue({
            stores: stateCommon.availableStores.map((param) => param.id),
        })
    }, [stateCommon.availableStores])

    useEffect(() => {
        if (stateCommon.checkStores?.length > 0) {
            const stores = stateCommon.checkStores.map((param) => param.id)
            form.setFieldsValue({ stores })
            setCheckStoresValue(stores)
        }
    }, [stateCommon.checkStores])

    useEffect(() => {
        form.setFieldsValue({
            period: [
                dayjs(props.period.startDate, DateFormat.toStringDD),
                dayjs(props.period.endDate, DateFormat.toStringDD),
            ],
        })
        setNewStartDate(props.period.startDate)
        setNewEndDate(props.period.endDate)
    }, [props.period])

    const datePickerOnChangeHandler = (
        date: object | null,
        dateString: string[]
    ) => {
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
