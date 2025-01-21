/* eslint-disable */

import React, { useState, useCallback } from "react"
import { IScheduleModalInfoContainerProps } from "types"
import { ModalInfoApplicationComponent } from "components/services/scheduleDelivery/body/applications/info"
import { Form } from "antd"
import { ModalChangeApproval } from "components/services/scheduleDelivery/body/applications/changeApproval"
import { scheduleDeliveryActions } from "redux/actions"
import { useSelector } from "react-redux"
import { IRootState } from "redux/reducers/state"
import { scheduleDeliveryApi } from "api/scheduleDelivery/api"
import { ISetApprovalRequest } from "api/scheduleDelivery/types"
import { useAppDispatch } from "redux/store"

export const ModalInfoApplicationContainer: React.FC<
    IScheduleModalInfoContainerProps
> = ({ modalInfoParams, visible, setVisible }) => {
    const dispatch = useAppDispatch()
    const user = useSelector((state: IRootState) => state.user)
    const [visibleModalChangeApproval, setVisibleModalChangeApproval] =
        useState(false)
    const [approval, setApproval] = useState(false)
    const [form] = Form.useForm()

    const [
        chgApprovalScheduleApplicationPerformFetch,
        { isLoading: loadingChangeApproval },
    ] = scheduleDeliveryApi.endpoints.setApprovalApplication.useMutation()

    const applicationApproval = (approv: boolean) => {
        setApproval(approv)
        setVisibleModalChangeApproval(true)
    }

    const applyApproval = useCallback(() => {
        try {
            form.validateFields()
                .then(async (values) => {
                    const data: ISetApprovalRequest = {
                        sdApplicationId: modalInfoParams.sdApplicationId,
                        approval: approval,
                        comment: values.comment,
                        userUuid: user.uuid,
                    }

                    const response =
                        await chgApprovalScheduleApplicationPerformFetch(
                            data
                        ).unwrap()
                    setVisibleModalChangeApproval(false)
                    setVisible(false)
                    form.resetFields()
                    //инициируем обновление записи в таблице заявок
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
        approval,
        chgApprovalScheduleApplicationPerformFetch,
        dispatch,
        form,
        modalInfoParams,
        setVisible,
        user.uuid,
    ])

    return (
        <>
            <ModalInfoApplicationComponent
                visible={visible}
                setVisible={setVisible}
                modalInfoParams={modalInfoParams}
                applicationApproval={applicationApproval}
            />
            <ModalChangeApproval
                visible={visibleModalChangeApproval}
                setVisible={setVisibleModalChangeApproval}
                approval={approval}
                form={form}
                applyApproval={applyApproval}
                loading={loadingChangeApproval}
            />
        </>
    )
}
