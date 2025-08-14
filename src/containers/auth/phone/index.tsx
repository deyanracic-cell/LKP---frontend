/* eslint-disable */

import { useState, useEffect, useCallback } from "react"
import { shallowEqual, useSelector } from "react-redux"
import { ISendSms, IConfirmSms } from "types/auth"
import { authActions, userActions } from "redux/actions"
import { PhoneForm } from "components/auth/phone/PhoneForm"
import { selectUserState } from "selectors"
import { useNavigate } from "react-router-dom"
import { authApi } from "api/auth/api"
import { useAppDispatch } from "redux/store"
import { openNotification } from "modules/common"
import { ICustomApiError } from "types"

export default function PhoneContainer() {
    const userState = useSelector(selectUserState, shallowEqual)
    const navigate = useNavigate()
    const dispatch = useAppDispatch()
    const timeMs = 10

    const [time, setTime] = useState(10)
    const [timerOn, setTimerOn] = useState(true)
    const [code, setCode] = useState("")
    const [timeCount, setTimeCount] = useState("")

    const {
        data,
        isFetching: loading,
        error,
    } = authApi.endpoints.getSmsResult.useQuery(
        {
            login: userState.unauth.login,
            phone: userState.unauth.phone,
            smsWasSend: userState.unauth.smsWasSend,
        },
        { skip: !(userState.unauth.login && userState.unauth.phone) }
    )

    useEffect(() => {
        if (error) {
            const err = error as ICustomApiError
            const currentError = err?.data
            const data = currentError?.data

            const hasErrorStatus =
                data &&
                typeof data === "object" &&
                ["services_status", "cities_status", "overall_status"].some(
                    (key) => data[key] === "error"
                )

            if (hasErrorStatus) {
                console.warn("Ошибка в одном из статусов:", data)
                dispatch(userActions.setAvailable1C(false))
            }
        }
    }, [error])

    useEffect(() => {
        if (data?.data && !data.data.sended) {
            openNotification(
                "error",
                "Ошибка при отправке sms ",
                data.data.text
            )
            dispatch(userActions.showPhone(false))
            dispatch(userActions.showPassword(true))
            dispatch(userActions.setNotUsePhone(true))
        }
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [data])

    const submit = useCallback(
        (payload: ISendSms) => {
            // reFetchSmsResult(); //вручную обновлять не надо, само после диспатча обновиться
            dispatch(
                authActions.sendSms({
                    login: payload.login,
                    phone: payload.phone,
                    navigate: navigate,
                })
            )
        },
        [dispatch, navigate]
    )
    const confirm = useCallback(
        (payload: IConfirmSms) => {
            dispatch(
                authActions.confirmSms({
                    login: payload.login,
                    phone: payload.phone,
                    code: payload.code,
                    navigate: navigate,
                })
            )
        },
        [dispatch, navigate]
    )

    useEffect(() => {
        let interval: any = null
        if (timerOn) {
            interval = setInterval(() => {
                setTime((prevTime) => prevTime - 1)
            }, 1000)
        } else if (!timerOn) {
            clearInterval(interval)
            setTime(timeMs)
        }

        return () => clearInterval(interval)
    }, [timerOn])

    useEffect(() => {
        if (time > 0) {
            let mod = Math.floor(time / 60)
            let str = ""
            if (mod < 1) {
                str = "00:" + (time < 10 ? "0" + time : time)
            } else {
                let x = time - mod * 60
                str =
                    (mod < 10 ? "0" + mod : mod) + ":" + (x < 10 ? "0" + x : x)
            }
            setTimeCount(str)
        } else {
            setTimerOn(false)
        }
    }, [time])

    return (
        <div className="login-form-container">
            <PhoneForm
                submit={submit}
                confirm={confirm}
                code={code}
                setCode={setCode}
                time={time}
                setTime={setTime}
                timerOn={timerOn}
                setTimerOn={setTimerOn}
                user={userState}
                handleError={console.error}
                loading={loading}
                timeCount={timeCount}
            />
        </div>
    )
}
