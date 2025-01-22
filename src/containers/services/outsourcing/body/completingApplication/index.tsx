/* eslint-disable */

import { Form } from "antd"
import CompletingApplicationComponent from "components/services/outsourcing/body/applications/completing/completingApplication"
import dayjs from "dayjs"
import { openNotification } from "modules/common"
import { useCallback, useEffect, useState } from "react"
import { useSelector } from "react-redux"
import { IRootState } from "redux/reducers/state"
import { DateFormat, IAvailableStores } from "types"

const OutsourcingApplicationsCompletingContainer: React.FC = () => {
    const stateOutsourcing = useSelector(
        (state: IRootState) => state.outsourcing
    )
    const currentSupplier = useSelector(
        (state: IRootState) => state.user.currentSupplier
    )
    const stateCommon = useSelector((state: IRootState) => state.common)
    const [newChkStores, setCheckStoresValue] = useState([""])
    const [newStartDate, setNewStartDate] = useState(
        stateOutsourcing.period.startDate
    )
    const [newEndDate, setNewEndDate] = useState(
        stateOutsourcing.period.endDate
    )
    const [form] = Form.useForm()

    useEffect(() => {
        form.setFieldsValue({
            period: [
                dayjs(stateOutsourcing.period.startDate, DateFormat.toStringDD),
                dayjs(stateOutsourcing.period.endDate, DateFormat.toStringDD),
            ],
        })
        setNewStartDate(stateOutsourcing.period.startDate)
        setNewEndDate(stateOutsourcing.period.endDate)
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [stateOutsourcing])

    const datePickerOnChangeHandler = (date: any, dateString: string[]) => {
        if (date === null) {
            setNewStartDate(stateOutsourcing.period.startDate)
            setNewEndDate(stateOutsourcing.period.endDate)
        } else {
            setNewStartDate(dateString[0])
            setNewEndDate(dateString[1])
        }
    }

    const applyParameters = useCallback(() => {
        const listStores: IAvailableStores[] = []
        stateCommon.filterStores.forEach((element: IAvailableStores) => {
            if (newChkStores.includes(element.id)) listStores.push(element)
        })
        if (listStores.length === 0) {
            openNotification("error", "Ошибка", "Не выбраны магазины!")
            return
        }

        const requestData = {
            supplierCode: currentSupplier.id,
            stores: listStores,
            dateStart: newStartDate,
            dateEnd: newEndDate,
        }
        try {
            // await запрос (requestData).unwrap()
            openNotification(
                "success",
                "Готово",
                `Работа с заявкой за период c ${newStartDate} по ${newEndDate} по указанным магазинам завершена`
            )
        } catch {}
    }, [newChkStores, newEndDate, newStartDate, stateCommon.filterStores])

    return (
        <CompletingApplicationComponent
            stateCommon={stateCommon}
            form={form}
            setCheckStoresValue={setCheckStoresValue}
            datePickerOnChangeHandler={datePickerOnChangeHandler}
            applyParameters={applyParameters}
        />
    )
}

export default OutsourcingApplicationsCompletingContainer
