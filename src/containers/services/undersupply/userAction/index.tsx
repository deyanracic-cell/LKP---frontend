import React, { useState } from 'react'
import {UserActionForm} from 'components/services/undersupply/userAction'
import { useSelector } from 'react-redux'
import { IRootState } from 'redux/reducers/state'
import { UserActionContainerPropsType } from 'types'
import { openNotification } from 'modules/common'

export const UserActionContainer: React.FC<UserActionContainerPropsType> = (props) => {
    const reasons = useSelector(
        (state: IRootState) => state.undersupply.reasons
    )
    const [reasonId, setReasonValue] = useState('')
    const [commentValue, setCommentValue] = useState('')
    const [batchParameterValue, setBatchParameterValue] = useState('default')

    function clearLocalState() {
        setReasonValue('')
        setCommentValue('')
        setBatchParameterValue('default')
    }

    function handleButtonClick(event: any) {
        if (event.target.innerText === 'ОК') {
            if (props.actionType !== 'investigation') {
                let failure = false
                if (reasonId === null) {
                    openNotification(
                        'warning',
                        'Операция не выполнена',
                        'Укажите причину недопоставки'
                    )
                    failure = true
                }
                if (
                    commentValue.length === 0 ||
                    commentValue.trim().length === 0
                ) {
                    openNotification(
                        'warning',
                        'Операция не выполнена',
                        'Необходимо заполнить комментарий'
                    )
                    failure = true
                }
                if (failure) return
            }
            props.handleUserAction(batchParameterValue, reasonId, commentValue)
        }
        props.setActionVisible(false)
        clearLocalState()
    }

    return (
        <UserActionForm
            actionVisible={props.actionVisible}
            actionType={props.actionType}
            // batchParameters={props.batchParameters}
            reasons={reasons}
            reasonId={reasonId}
            setReasonValue={setReasonValue}
            commentValue={commentValue}
            setCommentValue={setCommentValue}
            batchParameterValue={batchParameterValue}
            setBatchParameterValue={setBatchParameterValue}
            clearLocalState={clearLocalState}
            handleButtonClick={handleButtonClick}
            batchParametersRequest={props.batchParametersRequest}
        />
    )
}
