/* eslint-disable */

import { Form } from "antd"
import { scheduleDeliveryApi } from "api/scheduleDelivery/api"
import { ICancelScheduleRequest } from "api/scheduleDelivery/types"
import { ModalCancelScheduleDelivery } from "components/services/scheduleDelivery/body/cancelSchedule"
import _ from "lodash"
import dayjs from "dayjs"
import { useCallback, useEffect, useState } from "react"
import { shallowEqual, useSelector } from "react-redux"
import { scheduleDeliveryActions } from "redux/actions"
import { IRootState } from "redux/reducers/state"
import { useAppDispatch } from "redux/store"
import { selectUserState } from "selectors"
import {
    DateFormat,
    IAvailableStores,
    ICancelScheduleCondContainerProps,
    IValue,
} from "types"

export const ModalCancelScheduleDeliveryContainer: React.FC<
    ICancelScheduleCondContainerProps
> = (props) => {
    const dispatch = useAppDispatch()
    const [form] = Form.useForm()
    const userState = useSelector(selectUserState, shallowEqual)
    const stateCommon = useSelector((state: IRootState) => state.common)
    const [filterStores, setFilterStores] = useState(
        stateCommon.availableStores
    )
    const [selAllFilterStores, setSelAllFilterStores] = useState(true)

    const [formatsParamsValue, setFormatsParamsValue] = useState(
        stateCommon.availableFormats.map((param: IValue) => param.id)
    )
    const [citiesParamsValue, setCitiesParamsValue] = useState(
        stateCommon.availableCities.map((param: IValue) => param.id)
    )

    const [cancelSchedulePerformFetch, { isLoading: loading }] =
        scheduleDeliveryApi.endpoints.cancelScheduleAppliction.useMutation()

    useEffect(() => {
        setFormatsParamsValue(
            stateCommon.availableFormats.map((param: IValue) => param.id)
        )
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [stateCommon.availableFormats])

    useEffect(() => {
        setCitiesParamsValue(
            stateCommon.availableCities.map((param: IValue) => param.id)
        )
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [stateCommon.availableCities])

    useEffect(() => {
        const tableContent: IAvailableStores[] =
            stateCommon.availableStores.filter(
                (element: IAvailableStores) =>
                    citiesParamsValue.includes(element.city.id) &&
                    formatsParamsValue.includes(element.format.id)
            )
        setFilterStores(tableContent)
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [
        form,
        formatsParamsValue,
        citiesParamsValue,
        stateCommon.availableStores,
    ])

    useEffect(() => {
        const value = form.getFieldValue("stores")
        //при изменении фильтров по городам или формату - выбираются автоматически все магазины в этом списке
        const filterStoresId = filterStores.map((param: IValue) => param.id)
        let checkFilterStores
        if (!selAllFilterStores && value && value.length > 0) {
            checkFilterStores = value.filter((key: string) =>
                filterStoresId.includes(key)
            )
        } else {
            checkFilterStores = filterStoresId
        }
        form.setFieldsValue({
            stores: checkFilterStores,
        })
        setSelAllFilterStores(true)
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [form, filterStores])

    const closeModal = useCallback(() => {
        props.setVisible(false)
        props.setRowDelete({})
        form.resetFields()
        const arrCities = stateCommon.availableCities.map(
            (param: IValue) => param.id
        )
        const arrFormats = stateCommon.availableFormats.map(
            (param: IValue) => param.id
        )
        setCitiesParamsValue(arrCities)
        setFormatsParamsValue(arrFormats)
    }, [form, props, stateCommon.availableCities, stateCommon.availableFormats])

    const applyParameters = useCallback(() => {
        try {
            form.validateFields()
                .then(async (values) => {
                    let requestData: ICancelScheduleRequest =
                        {} as ICancelScheduleRequest
                    if (_.isEmpty(props.rowDelete)) {
                        requestData = {
                            supplierCode: userState.currentSupplier.id,
                            userUuid: userState.uuid,
                            dateFrom: values.dateFrom.format(
                                DateFormat.toStringDDDot
                            ),
                            comment: values.comment,
                            storeList: values.stores.join(","),
                            waresGroups: values.waresGroup as string,
                            producers: values.producer as string,
                            tempMode: values.tempMode.join(","),
                            isTemporarySchedule: false,
                            originalDateFrom: "",
                        }
                    } else {
                        requestData = {
                            supplierCode: userState.currentSupplier.id,
                            userUuid: userState.uuid,
                            dateFrom: values.dateFrom.format(
                                DateFormat.toStringDDDot
                            ),
                            comment: values.comment,
                            storeList: props.rowDelete.storeList
                                .map((s) => s.id)
                                .join(","),
                            waresGroups: props.rowDelete.waresGroups
                                .map((s) => s.id)
                                .join(","),
                            producers: props.rowDelete.producers
                                .map((s) => s.id)
                                .join(","),
                            tempMode: props.rowDelete.tempMode
                                .map((s) => s.id)
                                .join(","),
                            isTemporarySchedule:
                                props.rowDelete.isTemporarySchedule,
                            originalDateFrom: dayjs(
                                props.rowDelete.dateFrom,
                                DateFormat.toStringDDDot
                            ).format(DateFormat.toStringDDDot),
                        }
                    }

                    const response =
                        await cancelSchedulePerformFetch(requestData).unwrap()
                    closeModal()
                    dispatch(
                        scheduleDeliveryActions.setSdApplicationIdUpdateTbl(
                            response.data.id
                        )
                    )
                })
                .catch((error) => {})
        } finally {
        }
    }, [
        cancelSchedulePerformFetch,
        closeModal,
        dispatch,
        form,
        props.rowDelete,
        userState.currentSupplier.id,
        userState.uuid,
    ])

    return (
        <ModalCancelScheduleDelivery
            form={form}
            loading={loading}
            applyParameters={applyParameters}
            visible={props.visible}
            setVisible={props.setVisible}
            rowDelete={props.rowDelete}
            closeModal={closeModal}
            stateCommon={stateCommon}
            setFormatsParamsValue={setFormatsParamsValue}
            setCitiesParamsValue={setCitiesParamsValue}
            filterStores={filterStores}
        />
    )
}
