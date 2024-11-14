import { useCallback, useEffect, useMemo, useState } from 'react'
import { Form } from 'antd'
import { useSelector } from 'react-redux'
import { IRootState } from 'redux/reducers/state'
import { outsourcingApi } from 'api/outsourcing/api'
import {
    IOutsourcingApplicationAddRowEmployeesRequest,
    IOutsourcingApplicationAddRowRequest,
    IOutsourcingEmployeesTableRow,
} from 'api/outsourcing/types'
import { openNotification } from 'modules/common'
import { DateFormat, IOutsourcingApplicationRowAddContainerProps } from 'types'
import dayjs from 'dayjs'
import { OutsourcingApplicationRowAdd } from './row/rowAdd'

export const OutsourcingApplicationRowAddContainer: React.FC<
    IOutsourcingApplicationRowAddContainerProps
> = (props) => {
    const stateOutsourcing = useSelector(
        (state: IRootState) => state.outsourcing
    )
    const stateCommon = useSelector((state: IRootState) => state.common)
    const currentSupplier = useSelector(
        (state: IRootState) => state.user.currentSupplier
    )
    const [filteredListEmployees, setFilteredListEmployees] = useState<
        IOutsourcingEmployeesTableRow[]
    >([])

    const {
        data: dataEmployees,
        refetch: refreshTableEmployees,
        isFetching: loadingEmployees,
    } = outsourcingApi.endpoints.getOtsourcingEmployees.useQuery(
        {
            supplierCode: currentSupplier.id,
            stores: props.addRowRecord.shopId,
        },
        { skip: !props.visible && !props.addRowRecord }
    )

    const [employeesDataRowRequiest, setEmployeesDataRowRequiest] = useState<
        IOutsourcingApplicationAddRowEmployeesRequest[]
    >([])

    const [isDisabledBtnSendEmployees, setIsDisabledBtnSendEmployees] =
        useState(true)
    const [applicationRowAddPerformFetch, { isLoading: loading }] =
        outsourcingApi.endpoints.addOtsourcingApplicationRow.useMutation()

    const [form] = Form.useForm()
    const filteredEmployees = useMemo(() => {
        return (
            dataEmployees?.data?.tableContent.filter(
                (employee) => employee.statusName === 'VERIFICATION_PASSED'
            ) || []
        )
    }, [dataEmployees])

    // если имеются изменения по назначениям - разрешаем отправить, иначе смысла отправлять запрос нет
    useEffect(() => {
        if (employeesDataRowRequiest.length > 0) {
            setIsDisabledBtnSendEmployees(false)
        } else {
            setIsDisabledBtnSendEmployees(true)
        }
    }, [employeesDataRowRequiest])

    useEffect(() => {
        setFilteredListEmployees(filteredEmployees)
    }, [filteredEmployees])

    useEffect(() => {
        if (props.visible) {
            refreshTableEmployees()
        }
    }, [props.visible, refreshTableEmployees])

    useEffect(() => {
        form.setFieldsValue({
            period: [
                dayjs(stateOutsourcing.period.startDate, DateFormat.toStringDD),
                dayjs(stateOutsourcing.period.endDate, DateFormat.toStringDD),
            ],
        })
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [stateOutsourcing.period])

    // const addEmployeeRequest = (
    //     emp: IOutsourcingApplicationAddRowEmployeesRequest
    // ) => {

    //     const isAddTask = employeesDataRowRequiest.some(
    //         (t) =>
    //             // t.guidStringTask === emp.guidStringTask &&
    //             t.dateFrom === emp.dateFrom &&
    //             t.dateTo === emp.dateTo &&
    //             t.employee === emp.employee
    //     )

    //     let employeesTaskList

    //     if (isAddTask) {
    //         employeesTaskList = employeesDataRowRequiest.map((e) => {
    //             if (
    //                 e.dateFrom === emp.dateFrom &&
    //                 e.dateTo === emp.dateTo &&
    //                 e.employee === emp.employee
    //             ) {
    //                 return { ...e, deleted: false }
    //             }
    //             return e
    //         })
    //     } else {
    //         employeesTaskList = [...employeesDataRowRequiest, {...emp, deleted: false}]
    //     }

    //     setEmployeesDataRowRequiest(employeesTaskList)
    // }

    // const deleteEmployeeRequest = (
    //     emp: IOutsourcingApplicationAddRowEmployeesRequest
    // ) => {

    //     const isAddTask = employeesDataRowRequiest.some(
    //         (t) =>
    //             t.dateFrom === emp.dateFrom &&
    //             t.dateTo === emp.dateTo &&
    //             t.employee === emp.employee
    //     )

    //     let employeesTaskList

    //     if(isAddTask) {
    //         employeesTaskList = employeesDataRowRequiest.filter(
    //             (e) =>
    //                 // e.guidStringTask !== emp.guidStringTask &&
    //                 e.dateFrom !== emp.dateFrom &&
    //                 e.dateTo !== emp.dateTo &&
    //                 e.employee !== emp.employee
    //         )
    //     } else {
    //         employeesTaskList = [...employeesDataRowRequiest, { ...emp, deleted: true }]
    //     }

    //     setEmployeesDataRowRequiest(employeesTaskList)
    // }
    const addEmployeeRequest = (
        emp: IOutsourcingApplicationAddRowEmployeesRequest
    ) => {
        const existingEmployeeIndex = employeesDataRowRequiest.findIndex(
            (t) =>
                t.employee === emp.employee &&
                t.dateFrom === emp.dateFrom &&
                t.dateTo === emp.dateTo 
                // t.guidStringTask === emp.guidStringTask
        )

        let updatedEmployeesTaskList

        if (existingEmployeeIndex !== -1) {
            //если сотрудник уже есть в списке, обновляем его статус на deleted: false
            updatedEmployeesTaskList = employeesDataRowRequiest.map((e, index) =>
                index === existingEmployeeIndex ? { ...e, deleted: false } : e
            )
        } else {
            //если сотрудника нет в списке, добавляем его
            updatedEmployeesTaskList = [
                ...employeesDataRowRequiest,
                { ...emp, deleted: false },
            ]
        }

        setEmployeesDataRowRequiest(updatedEmployeesTaskList)
    }
    const deleteEmployeeRequest = (
        emp: IOutsourcingApplicationAddRowEmployeesRequest
    ) => {
        const existingEmployeeIndex = employeesDataRowRequiest.findIndex(
            (t) =>
                t.employee === emp.employee &&
                t.dateFrom === emp.dateFrom &&
                t.dateTo === emp.dateTo 
                // t.guidStringTask === emp.guidStringTask
        )

        let updatedEmployeesTaskList

        if (existingEmployeeIndex !== -1) {
            //если сотрудник уже есть в списке, обновляем его статус на deleted: true
            updatedEmployeesTaskList = employeesDataRowRequiest.map(
                (e, index) =>
                    index === existingEmployeeIndex
                        ? { ...e, deleted: true }
                        : e
            )
        } else {
            //если сотрудника нет в списке, добавляем его с deleted: true
            updatedEmployeesTaskList = [
                ...employeesDataRowRequiest,
                { ...emp, deleted: true },
            ]
        }

        setEmployeesDataRowRequiest(updatedEmployeesTaskList)
    }

    const close = useCallback(() => {
        form.resetFields(['employees'])
        setEmployeesDataRowRequiest([])
        props.setVisible(false)
    }, [form, props])

    const applyParameters = useCallback(async () => {
        form.validateFields().then(async (formValues) => {
            const requestData: IOutsourcingApplicationAddRowRequest = {
                supplierCode: currentSupplier.id,
                dateFrom: dayjs(
                    stateOutsourcing.period.startDate,
                    DateFormat.toStringDDDot
                ).format(),
                dateTo: dayjs(
                    stateOutsourcing.period.endDate,
                    DateFormat.toStringDDDot
                ).format(),
                stores:
                    stateCommon.checkStores.length !==
                    stateCommon.availableStores.length
                        ? stateCommon.checkStores
                              .map((param) => param.id)
                              .join(',')
                        : 'None',
                store: props.addRowRecord.shopId,
                direction: props.addRowRecord.directionId,
                typeWork: props.addRowRecord.typeWorkId,
                guidStringTask: props.addRowRecord.guidStringTask,
                employees: employeesDataRowRequiest, //data
            }
            try {
                await applicationRowAddPerformFetch(requestData).unwrap()
                openNotification('success', 'Готово', 'Заявка добавлена')
                props.refreshTableApplications()
                close()
            } catch {}
        })
    }, [
        applicationRowAddPerformFetch,
        close,
        currentSupplier.id,
        form,
        props.addRowRecord.directionId,
        props.addRowRecord.guidStringTask,
        props.addRowRecord.shopId,
        props.addRowRecord.typeWorkId,
        stateCommon.availableStores.length,
        stateCommon.checkStores,
        stateOutsourcing.period.endDate,
        stateOutsourcing.period.startDate,
        employeesDataRowRequiest,
    ])

    return (
        <OutsourcingApplicationRowAdd
            startDate={stateOutsourcing.period.startDate}
            endDate={stateOutsourcing.period.endDate}
            visible={props.visible}
            loading={loadingEmployees || loading}
            applyParameters={applyParameters}
            close={close}
            form={form}
            // changeTableEmployee={changeTableEmployee}
            listEmployees={dataEmployees ? filteredListEmployees : []}
            addRowRecord={props.addRowRecord}
            // stateOutsourcing={stateOutsourcing}
            isDisabledBtnSendEmployees={isDisabledBtnSendEmployees}
            employeesDataRowRequiest={employeesDataRowRequiest}
            addEmployeeRequest={addEmployeeRequest}
            deleteEmployeeRequest={deleteEmployeeRequest}
        />
    )
}
