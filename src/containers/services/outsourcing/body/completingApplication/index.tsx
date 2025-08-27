import { FC, useCallback, useEffect, useState } from "react"
import { useSelector } from "react-redux"
import { IRootState } from "redux/reducers/state"
import { Form } from "antd"
import dayjs from "dayjs"
import { CompletingApplicationComponent } from "components/services/outsourcing/body/applications/completing/completingApplication"
import { outsourcingApi } from "api/outsourcing/api"
import { openNotification } from "modules/common"
import { commonActions } from "redux/actions"
import { useAppDispatch } from "redux/store"
import { checkSelectedStores } from "utils/checkSelectedStores"
import { DateFormat, DatePickerType, IPeriodString } from "types"

interface IOutsourcingApplicationsCompletingContainerProps {
    applyParameters: (period: IPeriodString) => void
}

const OutsourcingApplicationsCompletingContainer: FC<
    IOutsourcingApplicationsCompletingContainerProps
> = (props) => {
    const dispatch = useAppDispatch()
    const stateOutsourcing = useSelector((state: IRootState) => {
        return state.outsourcing
    })
    const user = useSelector((state: IRootState) => {
        return state.user
    })
    const stateCommon = useSelector((state: IRootState) => {
        return state.common
    })
    const [newChkStores, setCheckStoresValue] = useState<string[]>([])
    const [newStartDate, setNewStartDate] = useState(
        stateOutsourcing.period.startDate
    )
    const [newEndDate, setNewEndDate] = useState(
        stateOutsourcing.period.endDate
    )
    const [form] = Form.useForm()

    const [sendCompletedWorkFetch, { isLoading: sendCompletedWorkLoading }] =
        outsourcingApi.endpoints.sendCompletedWork.useMutation()

    useEffect(() => {
        const stores = stateCommon.filterStores.map((param) => param.id)
        form.setFieldsValue({ stores })
        setCheckStoresValue(stores)
    }, [stateCommon.filterStores])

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
                dayjs(stateOutsourcing.period.startDate, DateFormat.toStringDD),
                dayjs(stateOutsourcing.period.endDate, DateFormat.toStringDD),
            ],
        })
        setNewStartDate(stateOutsourcing.period.startDate)
        setNewEndDate(stateOutsourcing.period.endDate)
    }, [stateOutsourcing.period.startDate, stateOutsourcing.period.startDate])

    const datePickerOnChangeHandler = (
        date: DatePickerType,
        dateString: string[]
    ) => {
        if (date === null) {
            setNewStartDate(stateOutsourcing.period.startDate)
            setNewEndDate(stateOutsourcing.period.endDate)
        } else {
            setNewStartDate(dateString[0])
            setNewEndDate(dateString[1])
        }
    }

    const applyParameters = useCallback(async () => {
        const selectedStores = checkSelectedStores(
            stateCommon.filterStores,
            newChkStores
        )

        if (selectedStores.length === 0) {
            openNotification("error", "Ошибка", "Не выбраны магазины!")
            return
        }

        const requestData = {
            supplierCode: user.currentSupplier.id,
            email: user.email,
            stores: selectedStores
                .map((store) => {
                    return store.id
                })
                .join(","),
            dateFrom: dayjs(
                newStartDate.split(".").reverse().join("-")
            ).format(),
            dateTo: dayjs(newEndDate.split(".").reverse().join("-")).format(),
        }
        try {
            await sendCompletedWorkFetch(requestData).unwrap()
            openNotification(
                "success",
                "Готово",
                `Работа с заявкой за период c ${newStartDate} по ${newEndDate} по указанным магазинам завершена`
            )
        } catch {
            openNotification("error", "Ошибка", "Ошибка при отправке заявки!")
        }
    }, [newChkStores, newEndDate, newStartDate, stateCommon.filterStores])

    const updateApplicationTable = () => {
        const selectedStores = checkSelectedStores(
            stateCommon.filterStores,
            newChkStores
        )

        if (selectedStores.length === 0) {
            openNotification("error", "Ошибка", "Не выбраны магазины!")
            return
        }

        dispatch(commonActions.loadCheckStores(selectedStores))
        props.applyParameters({
            startDate: newStartDate,
            endDate: newEndDate,
        })
    }

    return (
        <CompletingApplicationComponent
            sendCompletedWorkLoading={sendCompletedWorkLoading}
            stateCommon={stateCommon}
            form={form}
            setCheckStoresValue={setCheckStoresValue}
            datePickerOnChangeHandler={datePickerOnChangeHandler}
            applyParameters={applyParameters}
            updateApplicationTable={updateApplicationTable}
        />
    )
}

export default OutsourcingApplicationsCompletingContainer
