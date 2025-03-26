/* eslint-disable */

import { useCallback, useEffect } from "react"
import { useSelector } from "react-redux"
import { ISettingsScheduleDeliveryContainerProps } from "types"
import { Form } from "antd"
import { SettingsScheduleDeliveryForm } from "components/services/scheduleDelivery/settings"
import { IRootState } from "redux/reducers/state"
import { scheduleDeliveryActions } from "redux/actions"
import { scheduleDeliveryApi } from "api/scheduleDelivery/api"
import { IEditSettingsRequest } from "api/scheduleDelivery/types"
import { useAppDispatch } from "redux/store"

export const SettingsScheduleDeliveryContainer: React.FC<
    ISettingsScheduleDeliveryContainerProps
> = (props: ISettingsScheduleDeliveryContainerProps) => {
    const dispatch = useAppDispatch()
    const user = useSelector((state: IRootState) => state.user)
    const schedule = useSelector((state: IRootState) => state.schedule)

    const [settingsEditPerformFetch, { isLoading: loading }] =
        scheduleDeliveryApi.endpoints.editSettings.useMutation()

    const { data: settingsData, isFetching: loadingData } =
        scheduleDeliveryApi.endpoints.getSettings.useQuery(user.login, {
            skip: !props.settingsVisible,
        })

    const [form] = Form.useForm()

    useEffect(() => {
        if (settingsData && settingsData.data) {
            form.setFieldsValue({
                crashByRegion: settingsData.data.crashByRegion,
                crashByCity: settingsData.data.crashByCity,
            })
        }
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [settingsData])

    const applyParameters = useCallback(async () => {
        try {
            const formValues = form.getFieldsValue([
                "crashByRegion",
                "crashByCity",
                "temporaryOrRegular",
            ])

            const requestData: IEditSettingsRequest = {
                login: user.login,
                crashByRegion: formValues.crashByRegion
                    ? formValues.crashByRegion
                    : false,
                crashByCity: formValues.crashByCity
                    ? formValues.crashByCity
                    : false,
            }

            await settingsEditPerformFetch(requestData).unwrap()
            if (
                schedule.temporaryOrRegularSchedule !==
                formValues.temporaryOrRegular
            ) {
                //здесь запрос по условиям сам обновится RTK
                dispatch(
                    scheduleDeliveryActions.setViewTemporaryOrRegular(
                        formValues.temporaryOrRegular
                    )
                )
            } else {
                dispatch(scheduleDeliveryActions.setReloadConditions(true))
            }
            props.setSettingsVisible(false)
        } finally {
        }
    }, [
        dispatch,
        form,
        props,
        schedule.temporaryOrRegularSchedule,
        settingsEditPerformFetch,
        user.login,
    ])

    const setDefaultParameters = useCallback(() => {
        form.resetFields()
        form.setFieldsValue({
            crashByRegion: settingsData?.data.crashByRegion,
            crashByCity: settingsData?.data.crashByCity,
        })
    }, [form, settingsData?.data.crashByCity, settingsData?.data.crashByRegion])

    return (
        <SettingsScheduleDeliveryForm
            form={form}
            settingsVisible={props.settingsVisible}
            setSettingsVisible={props.setSettingsVisible}
            loading={loading || loadingData}
            applyParameters={applyParameters}
            setDefaultParameters={setDefaultParameters}
        />
    )
}
