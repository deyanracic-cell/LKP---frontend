import { Fragment, useCallback, useEffect, useState } from 'react'
import {
    IValue,
    IScheduleTableConditionsContent,
    ITableScheduleCondContainerProps,
    ITableScheduleConditionsFilters,
} from 'types'
import { TableScheduleConditions } from 'components/services/scheduleDelivery/body/conditions'
import { checkFetchResponse, openNotification } from 'modules/common'
import { SCHEDULE_CONDITIONS_TABLE } from 'modules/endpoints'
import { useFetch } from 'hooks'
import { getScrollPaginationTable } from 'modules/utils'
import { IRootState } from 'redux/reducers/state'
import { useSelector, useDispatch } from 'react-redux'
import { scheduleDeliveryActions } from 'redux/actions'
import Space from 'antd/lib/space'
import { Button, Tooltip } from 'antd'
import { COLOR_GREEN_BUTTON } from 'const/constants'
import { EditOutlined } from '@ant-design/icons'
import { ReactComponent as CanselIcon } from 'icons/cancel.svg'

export const TableScheduleConditionsContainer: React.FC<
    ITableScheduleCondContainerProps
> = (props) => {
    const dispatch = useDispatch()
    const [tableConditionsContent, setTableConditionsContent] = useState([] as IScheduleTableConditionsContent[])
    const [loadingConditions, setLoadingConditions] = useState(false)
    const [scroll, setScroll] = useState(0)
    const stateCommon = useSelector((state: IRootState) => state.common)
    const [tableConditionsFilters, setTableConditionsFilters] = useState({
                                                                            format: null, 
                                                                            region: null, 
                                                                            city: null, 
                                                                            store: null, 
                                                                            waresGroup: null, 
                                                                            producer: null, 
                                                                            sending: null
                                                                        } as ITableScheduleConditionsFilters)
                                                                        
    const [tableConditionsFiltersValue, setTableConditionsFiltersValue] = useState(
        null as null | ITableScheduleConditionsFilters
    )
    const [collapsed, setCollapsed] = useState(false)

    const columnsAdd =[ 
    {
        title: '',
        dataIndex: 'key',
        align: 'left',
        fixed: 'right',
        // width: 90,
        render: (
            text: string,
            record: IScheduleTableConditionsContent
        ) => {
            return (
                <Fragment>
                    <Space>
                        <Tooltip
                            title="Редактировать условия поставки"
                            key={'edit'}
                        >
                            <Button
                                className="button-action"
                                icon={<EditOutlined />}
                                style={{
                                    backgroundColor: COLOR_GREEN_BUTTON,
                                    color: 'white',
                                }}
                                // ghost={true}
                                shape="circle"
                                onClick={() => {
                                    props.editScheduleDelivery(record)
                                }}
                            />
                        </Tooltip>
                        <Tooltip
                            title="Отключить график поставки"
                            key={'cancel'}
                        >
                            <Button
                                className="button-action"
                                icon={<CanselIcon />}
                                style={{
                                    backgroundColor: '#828282',
                                    color: 'white',
                                }}
                                // ghost={true}
                                shape="circle"
                                onClick={() => {
                                    props.cancelScheduleDelivery(record)
                                }}
                            />
                        </Tooltip>
                    </Space>
                </Fragment>
            )
        },
    }]

    const {
        response: scheduleConditionsResponse,
        performFetch: scheduleConditionsPerformFetch,
    } = useFetch(SCHEDULE_CONDITIONS_TABLE)

    useEffect(() => {
        refreshTableScheduleConditions()
    }, [props.user.currentSupplier.id, stateCommon.checkStores])

    useEffect(() => {
        setTableConditionsFiltersValue(null)
    }, [props.user.currentSupplier.id])

    useEffect(() => {
        if(props.stateSchedule.reloadConditions){
            refreshTableScheduleConditions()
            dispatch(scheduleDeliveryActions.setReloadConditions(false))
        }
    }, [props.stateSchedule.reloadConditions])

    useEffect(() => {
        const scroll = getScrollPaginationTable(
            'conditions-div',
            'schedule-conditions-table'
        ).scroll
        if (scroll) {
            setScroll(scroll)
        }
    }, [tableConditionsContent])

    const refreshTableScheduleConditions = useCallback(() => {
        if (
            props.user.currentSupplier.id !== '' &&
            stateCommon.checkStores.length > 0
        ) {
            setLoadingConditions(true)
            const checkStores =
                stateCommon.checkStores.length !==
                stateCommon.availableStores.length
                    ? stateCommon.checkStores.map((param: IValue) => param.id).join(',')
                    : 'None'
            scheduleConditionsPerformFetch({
                parameters: {
                    login: props.user.login,
                    supplierCode: props.user.currentSupplier.id,
                    stores: checkStores,
                },
            })
        }
    },[props.user.currentSupplier.id, props.user.login, scheduleConditionsPerformFetch, stateCommon.availableStores.length, stateCommon.checkStores])

    useEffect(() => {
        const checkResult = checkFetchResponse(scheduleConditionsResponse)
        if (checkResult.loading) return
        if (checkResult.error) {
            setLoadingConditions(false)
            openNotification('error', 'Ошибка', checkResult.message)
            return
        }
        if (checkResult.data === undefined) return
        const content = props.getTableConditionsContent(checkResult.data)
        setTableConditionsContent(content.data)
        setTableConditionsFilters(content.filter)
        setLoadingConditions(false)
    }, [scheduleConditionsResponse])

    const onTableChange = (pagination:any, filters:any) => {
        setTableConditionsFiltersValue({
            format: filters.arrFormats, 
            region: filters.arrRegions, 
            city: filters.arrCities, 
            store: filters.arrStores, 
            waresGroup: filters.waresGroups, 
            producer: filters.producers, 
            sending: filters.sendingValue
        })
    }

    const collapsedClick = useCallback(() => {
        setCollapsed(!collapsed)
    },[collapsed])

    return (
        <TableScheduleConditions
            id={"schedule-conditions-table"}
            tableContent={tableConditionsContent}
            loading={loadingConditions}
            // editScheduleDelivery={props.editScheduleDelivery}
            // cancelScheduleDelivery={props.cancelScheduleDelivery}
            scroll={scroll}
            tableConditionsFilters={tableConditionsFilters}
            tableConditionsFiltersValue={tableConditionsFiltersValue}
            onTableChange={onTableChange}
            columnsAdd={columnsAdd}
            isPreview={false}
            collapsedClick={collapsedClick}
            collapsed={collapsed}
        />
    )
}
