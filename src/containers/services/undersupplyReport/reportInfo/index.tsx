import React, { useCallback, useEffect, useRef, useState } from "react"
import { useSelector } from "react-redux"
import { IRootState } from "redux/reducers/state"
import { PageHeaderReportSupplierForm } from "components/services/undersupplyReport/pageHeader"
import { UndersupplyInfoForm } from "components/services/undersupplyReport/reportInfo"
import { DateFormat, DateTypeUndersupply } from "types"
import { emptyDate } from "modules/undersupply"
import { openNotification } from "modules/common"
import { ParamsUndersupplyReportForm } from "components/services/undersupplyReport/params"
import { Form } from "antd"
import dayjs from "dayjs"
import { commonActions } from "redux/actions"
import { undersupplyApi } from "api/undersupply/api"
import { useAppDispatch } from "redux/store"

export const UndersupplyReportContainer: React.FC = () => {
    const dispatch = useAppDispatch()
    const currentSupplier = useSelector(
        (state: IRootState) => state.user.currentSupplier
    )
    const instruction = useSelector(
        (state: IRootState) => state.common.instruction.undersupplyReport
    )
    const stateCommon = useSelector((state: IRootState) => state.common)
    const [parametersVisible, setParametersVisible] = useState(false)
    const [formatsParamsValue, setFormatsParamsValue] = useState(false)
    const [citiesParamsValue, setCitiesParamsValue] = useState(false)
    const [form] = Form.useForm()

    const [
        undersupplyInformationPerformFetch,
        { data: undersupplyInfo, isFetching: loading },
    ] = undersupplyApi.endpoints.getUndersupplyReport.useLazyQuery()

    const defaultStartDate = {
        dayjs: dayjs().startOf("month"),
        dateString: dayjs().startOf("month").format(DateFormat.toStringDD),
    } as DateTypeUndersupply
    const defaultEndDate = {
        dayjs: dayjs(),
        dateString: dayjs().format(DateFormat.toStringDD),
    } as DateTypeUndersupply
    const [newStartDate, setNewStartDate] = useState(defaultStartDate)
    const [newEndDate, setNewEndDate] = useState(defaultEndDate)
    const gridRef = useRef()

    useEffect(() => {
        dispatch(
            commonActions.getFilterStores({
                formats: formatsParamsValue,
                cities: citiesParamsValue,
            })
        )
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [formatsParamsValue, citiesParamsValue, dispatch])

    useEffect(() => {
        const stores = stateCommon.filterStores.map((param) => param.id)
        form.setFieldsValue({
            stores: stores,
        })
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [form, stateCommon.filterStores])

    const refreshTableContent = useCallback(async () => {
        if (newStartDate === emptyDate || newStartDate === emptyDate) {
            openNotification("error", "Ошибка", "Выберите период!")
            return
        } else if (currentSupplier.id === "") {
            openNotification("error", "Ошибка", "Не настроен поставщик!")
            return
        } else {
            //@ts-ignore
            // gridRef.current.api.showLoadingOverlay();
            const formValues = form.getFieldsValue([
                "stores",
                "producers",
                "segments",
            ])
            try {
                await undersupplyInformationPerformFetch({
                    supplierCode: currentSupplier.id,
                    dateFrom: newStartDate.dayjs
                        ? newStartDate.dayjs.format(DateFormat.toStringDDDot)
                        : "",
                    dateTo: newEndDate.dayjs
                        ? newEndDate.dayjs.format(DateFormat.toStringDDDot)
                        : "",
                    stores: formValues.stores,
                    producers: formValues.producers,
                    segments: formValues.segments,
                }).unwrap()
            } finally {
                //@ts-ignore
                // gridRef.current.api.hideOverlay();
            }
        }
    }, [
        currentSupplier.id,
        form,
        newEndDate.dayjs,
        newStartDate,
        undersupplyInformationPerformFetch,
    ])

    const datePickerOnChangeHandler = (date: any, dateString: string[]) => {
        if (date === null) {
            setNewStartDate(emptyDate)
            setNewEndDate(emptyDate)
        } else {
            setNewStartDate({ dayjs: date[0], dateString: dateString[0] })
            setNewEndDate({ dayjs: date[1], dateString: dateString[1] })
        }
    }

    const setDefaultParameters = () => {
        form.setFieldsValue({
            formats: stateCommon.availableFormats.map((param) => param.id),
            cities: stateCommon.availableCities.map((param) => param.id),
            stores: stateCommon.availableStores.map((param) => param.id),
            producers: [],
            segments: [],
        })
        dispatch(commonActions.loadFilterStores(stateCommon.availableStores))
    }

    const onFirstDataRendered = useCallback(() => {
        const allColumnIds: string[] = []
        //@ts-ignore
        gridRef.current.columnApi.getAllColumns().forEach((column: any) => {
            allColumnIds.push(column.getId())
        })
        //@ts-ignore
        gridRef.current.columnApi.autoSizeColumns(allColumnIds, false)
        //@ts-ignore
        //   gridRef.current.api.sizeColumnsToFit();
    }, [])

    return (
        <div className="div-common">
            <PageHeaderReportSupplierForm
                refreshTableContent={refreshTableContent}
                datePickerOnChangeHandler={datePickerOnChangeHandler}
                setParametersVisible={setParametersVisible}
                startDate={newStartDate}
                endDate={newEndDate}
                instruction={instruction}
            />
            <ParamsUndersupplyReportForm
                form={form}
                parametersVisible={parametersVisible}
                setParametersVisible={setParametersVisible}
                refreshTableContent={refreshTableContent}
                datePickerOnChangeHandler={datePickerOnChangeHandler}
                // startDate={newStartDate}
                // endDate={newEndDate}
                setDefaultParameters={setDefaultParameters}
                stateCommon={stateCommon}
                formatsParamsValue={formatsParamsValue}
                setFormatsParamsValue={setFormatsParamsValue}
                citiesParamsValue={citiesParamsValue}
                setCitiesParamsValue={setCitiesParamsValue}
            />
            {currentSupplier.value && (
                <UndersupplyInfoForm
                    data={undersupplyInfo ? undersupplyInfo : []}
                    gridRef={gridRef}
                    onFirstDataRendered={onFirstDataRendered}
                    loading={loading}
                />
            )}
        </div>
    )
}
