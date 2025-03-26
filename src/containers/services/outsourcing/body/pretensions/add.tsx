/* eslint-disable */

import { useCallback, useEffect, useState } from "react"
import { Form } from "antd"
import { useSelector } from "react-redux"
import { IRootState } from "redux/reducers/state"
import { useAppDispatch } from "redux/store"
import { outsourcingApi } from "api/outsourcing/api"
import { outsourcingActions } from "redux/actions"
import { openNotification } from "modules/common"
import { OutsourcingPretensionAddComponent } from "components/services/outsourcing/body/pretensions/add"
import {
    IOutsourcingPretensionAddEmployeeBody,
    IOutsourcingPretensionAddRequest,
    IOutsourcingPretensionEmployeeTableRow,
    IOutsourcingSelectionEmployeesRequest,
    IOutsourcingSelectionEmployeesResponse,
} from "api/outsourcing/types"
import _ from "lodash"

export const OutsourcingPretensionsAddContainer: React.FC = () => {
    const dispatch = useAppDispatch()

    const [form] = Form.useForm()
    const [activeKey, setActiveKey] = useState("main")
    const [title, setTitle] = useState("")
    const stateOutsourcing = useSelector(
        (state: IRootState) => state.outsourcing
    )
    const stateCommon = useSelector((state: IRootState) => state.common)
    const currentSupplier = useSelector(
        (state: IRootState) => state.user.currentSupplier
    )
    const [dataEmployees, setDataEmployees] = useState(
        undefined as IOutsourcingSelectionEmployeesResponse | undefined
    )
    const [viewSelectionEmployee, setViewSelectionEmployee] = useState(false)
    const [paramsSelectionEmployee, setParamsSelectionEmployee] = useState(
        {} as IOutsourcingSelectionEmployeesRequest
    )

    const [pretensionAddPerformFetch, { isLoading: loading }] =
        outsourcingApi.endpoints.addOtsourcingPretension.useMutation()

    const {
        data: selectionEmployeeData,
        isFetching: loadingSelectionEmployee,
    } = outsourcingApi.endpoints.getSelectionEmployees.useQuery(
        paramsSelectionEmployee,
        { skip: !viewSelectionEmployee }
    )

    const { data: pretensionData, isFetching: loadingPretensionData } =
        outsourcingApi.endpoints.getOtsourcingPretensionInfo.useQuery(
            stateOutsourcing.editPretensionId,
            {
                skip:
                    !stateOutsourcing.editPretensionId ||
                    !stateOutsourcing.viewAddPretension,
            }
        )

    useEffect(() => {
        if (pretensionData && pretensionData.data) {
            setDataEmployees(pretensionData.data.employees)
            setTitle(
                `${pretensionData.data.name} № ${pretensionData.data.number} от ${pretensionData.data.date}`
            )
            form.setFieldsValue({
                comment: pretensionData.data.comment,
                store: pretensionData.data.shop,
                period: [
                    pretensionData.data.dateFrom,
                    pretensionData.data.dateFrom,
                ],
            })
        }
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [pretensionData])

    useEffect(() => {
        setDataEmployees(selectionEmployeeData)
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [selectionEmployeeData])

    const close = useCallback(() => {
        dispatch(outsourcingActions.setViewAddPretension(false))
        form.resetFields()
        setViewSelectionEmployee(false)
        setDataEmployees(undefined)
        setActiveKey("main")
        dispatch(outsourcingActions.setEditPretensionId(""))
    }, [dispatch, form])

    const selectionEmployeeClick = useCallback(async () => {
        const formValues = form.getFieldsValue()
        if (!formValues.period || !formValues.store) {
            setDataEmployees(undefined)
            return false
        }

        // if (!formValues.period) {
        //   openNotification("error", "Ошибка", "Необходимо указать период");
        //   return false;
        // }
        // if (!formValues.store) {
        //   openNotification("error", "Ошибка", "Необходимо указать магазин");
        //   return false;
        // }
        setParamsSelectionEmployee({
            supplierCode: currentSupplier.id,
            dateFrom: formValues.period[0].format(),
            dateTo: formValues.period[1].format(),
            store: formValues.store,
        })
        setViewSelectionEmployee(true)
    }, [form, currentSupplier.id])

    const applyParameters = useCallback(
        async (needSendToApprove?: boolean, funcAfter?: () => void) => {
            form.validateFields().then(async (formValues) => {
                let employees: IOutsourcingPretensionAddEmployeeBody[] = []
                dataEmployees?.data.tableContent.forEach((r) => {
                    if (
                        r.countPretension &&
                        r.countPretension !== r.countFact
                    ) {
                        employees.push({
                            employee: r.employeeGuid,
                            direction: r.directionGuid,
                            typeWork: r.typeWorkGuid,
                            hours: r.countPretension,
                            date: r.date,
                        })
                    }
                })
                if (!employees.length) {
                    openNotification(
                        "error",
                        "Ошибка",
                        "Необходимо отредактировать часы сотрудников, по которым составляется претензия"
                    )
                    return false
                }
                const requestData: IOutsourcingPretensionAddRequest = {
                    supplierCode: currentSupplier.id,
                    dateFrom: stateOutsourcing.period.startDate,
                    dateTo: stateOutsourcing.period.endDate,
                    stores:
                        stateCommon.checkStores.length !==
                        stateCommon.availableStores.length
                            ? stateCommon.checkStores
                                  .map((param) => param.id)
                                  .join(",")
                            : "None",
                    data: {
                        store: formValues.store,
                        comment: formValues.comment,
                        employees: employees,
                        needSendToApprove: needSendToApprove
                            ? needSendToApprove
                            : false,
                        pretensionId: stateOutsourcing.editPretensionId,
                        dateFrom: formValues.period[0].format("YYYY-MM-DD"),
                        dateTo: formValues.period[1].format("YYYY-MM-DD"),
                    },
                }
                try {
                    const response =
                        await pretensionAddPerformFetch(requestData).unwrap()
                    openNotification("success", "Готово", "Претензия сохранена")

                    if (funcAfter) {
                        if (
                            response.data.tableContent[0].guid !==
                            stateOutsourcing.editPretensionId
                        ) {
                            dispatch(
                                outsourcingActions.setEditPretensionId(
                                    response.data.tableContent[0].guid
                                )
                            )
                        }
                        funcAfter()
                    } else {
                        close()
                    }
                } catch {}
            })
        },
        [
            form,
            dataEmployees?.data.tableContent,
            currentSupplier.id,
            stateOutsourcing.period.startDate,
            stateOutsourcing.period.endDate,
            stateOutsourcing.editPretensionId,
            stateCommon.checkStores,
            stateCommon.availableStores.length,
            pretensionAddPerformFetch,
            dispatch,
            close,
        ]
    )

    const onInputChangeHours = useCallback(
        (
            record: IOutsourcingPretensionEmployeeTableRow,
            index: number,
            value: number | null
        ) => {
            let cloneObject = _.cloneDeep(dataEmployees)
            let pretension: number = record.countFact
            if (value && record.countFact !== value) {
                pretension = value
            }
            cloneObject &&
                (cloneObject.data.tableContent[index].countPretension =
                    pretension)
            setDataEmployees(cloneObject)
        },
        [dataEmployees]
    )
    return (
        <OutsourcingPretensionAddComponent
            visible={stateOutsourcing.viewAddPretension}
            loading={
                loading ||
                loadingSelectionEmployee ||
                loadingPretensionData ||
                stateOutsourcing.loadingPretension
            }
            applyParameters={applyParameters}
            close={close}
            form={form}
            listStores={stateCommon.availableStores}
            dataEmployees={dataEmployees}
            selectionEmployeeClick={selectionEmployeeClick}
            onInputChangeHours={onInputChangeHours}
            activeKey={activeKey}
            setActiveKey={setActiveKey}
            editPretensionId={stateOutsourcing.editPretensionId}
            title={title}
            pretensionData={pretensionData?.data}
        />
    )
}
