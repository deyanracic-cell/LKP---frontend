import React, { useState, useEffect, useCallback} from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { IRootState } from 'redux/reducers/state'
import { useFetch } from 'hooks'
import { WARES_GROUPS_GET} from 'modules/endpoints'
import { checkFetchResponse, openNotification } from 'modules/common'
import moment from 'moment'
import { IWaresGroups, IWaresGroupsApi } from 'types'
import { WaresGroupsComponent } from 'components/services/priceChange/waresGroups'
import { priceChangeActions } from 'redux/actions'

export const WaresGroupsContainer: React.FC = () => {
    const dispatch = useDispatch()  
    const currentSupplier = useSelector(
        (state: IRootState) => state.user.currentSupplier
    )
    const priceChangeState = useSelector(
        (state: IRootState) => state.priceChange
    )
    const [loading, setLoading] = useState(false)
    const [waresGroups, setWaresGroups] = useState([] as IWaresGroups[])

    const { 
        response: waresGroupsResponse, 
        performFetch: waresGroupsPerformFetch } =
        useFetch(WARES_GROUPS_GET)    


    const getTableContent = (data: IWaresGroupsApi[]) => {
        const tableContent: IWaresGroups[] = []
        data.forEach((element: IWaresGroupsApi, index) => {
            tableContent.push({
                key: element.id,
                id: element.id,
                date: moment(element.date, moment.ISO_8601).format('DD.MM.YYYY'),
                name: element.name,
            } as IWaresGroups)
        })
        return tableContent
    }

    useEffect(() => {
        if(priceChangeState.reLoadApplications){
            reLoad()
            dispatch(priceChangeActions.reLoadWaresgroups(false))
        }
    }, [priceChangeState.reLoadApplications])

    useEffect(() => {
        reLoad()
    }, [currentSupplier, priceChangeState.waresGroupDisabled])

    const reLoad = useCallback(() => {
        setLoading(true)
        waresGroupsPerformFetch({parameters:{supplierId: currentSupplier.id}, query: {waresGroupDisabled: priceChangeState.waresGroupDisabled}})
        },
        [currentSupplier.id, priceChangeState.waresGroupDisabled, waresGroupsPerformFetch]
    )

    useEffect(() => {
        const checkResult = checkFetchResponse(waresGroupsResponse)
        if (checkResult.loading) return
        if (checkResult.error) {
            setLoading(false)
            openNotification(
                'error',
                'Ошибка получения списка доступных товарных групп',
                checkResult.message
            )
            return
        }
        if (checkResult.data === undefined) return
        const data = checkResult.data as IWaresGroupsApi[]
        setWaresGroups(getTableContent(data))
        setLoading(false)
    }, [waresGroupsResponse])

    const rowOnClick = useCallback(
        (record: IWaresGroups) => {
            dispatch(priceChangeActions.setWaresGroup({id: record.id, value: record.name}))
        },
        [dispatch]
    )

    return (
        <WaresGroupsComponent
            loading={loading}
            data={waresGroups}
            rowOnClick={rowOnClick}
            waresGroupState={priceChangeState.waresGroup}
        />
    )
}
