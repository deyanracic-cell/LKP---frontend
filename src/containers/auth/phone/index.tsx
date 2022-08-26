import  { useState, useEffect, useCallback } from "react";
import { shallowEqual, useDispatch, useSelector } from "react-redux";
import "./styles.css";
import { ISendSms, IConfirmSms } from "types/auth";
import { authActions } from "redux/actions";
import { useFetch } from "hooks";
import { checkFetchResponse, openNotification } from "modules/common";
import { AUTH_SMS_RESULT } from "modules/endpoints";
import { PhoneForm } from "components/auth/phone/PhoneForm";
import { selectUserState } from "selectors";
import { useNavigate } from "react-router-dom";

export default function PhoneContainer() {
  const userState = useSelector(selectUserState, shallowEqual)
  const navigate= useNavigate()
  const dispatch = useDispatch();
  const submit=useCallback((payload: ISendSms)=>{
      dispatch(authActions.sendSms({login: payload.login, phone: payload.phone, navigate: navigate}))
  },[dispatch, navigate])
  const confirm=useCallback((payload: IConfirmSms)=>{
      dispatch(authActions.confirmSms({login: payload.login, phone: payload.phone, code:payload.code, navigate: navigate}))
  },[dispatch, navigate])
  const timeMs = 10;

  const [time, setTime] = useState(10);
  const [timerOn, setTimerOn] = useState(true);
  const [code, setCode] = useState("");
  const [loading, setLoading] = useState(false);
  const [timeCount, setTimeCount] = useState("");

  const { response: smsResultResponse, performFetch: smsResultPerformFetch } =
    useFetch(AUTH_SMS_RESULT);

    const getsmsResult = useCallback((login: string | null, phone: string | null, smsWasSend: boolean | null) => {
      if (login && phone) {
        setLoading(true);
        smsResultPerformFetch({
          parameters: {
            login: login,
            phone: phone,
          },
        });
      }
    },[smsResultPerformFetch])

  useEffect(() => {
    getsmsResult(userState.unauth.login, userState.unauth.phone, userState.unauth.smsWasSend);
  }, [getsmsResult, userState.unauth.login, userState.unauth.phone, userState.unauth.smsWasSend]);

  useEffect(() => {
    const checkResult = checkFetchResponse(smsResultResponse);
    if (checkResult.loading) return;
    if (checkResult.error) {
      setLoading(false);
      openNotification("error", "Ошибка", checkResult.message);
      return;
    }
    if (checkResult.data === undefined) return;
    setLoading(false);
  }, [smsResultResponse]);

  useEffect(() => {
    let interval: any = null;
    if (timerOn) {
      interval = setInterval(() => {
        setTime((prevTime) => prevTime - 1);
      }, 1000);
    } else if (!timerOn) {
      clearInterval(interval);
      setTime(timeMs);
    }

    return () => clearInterval(interval);
  }, [timerOn]);

  useEffect(() => {
    if (time > 0){
    let mod = Math.floor(time/60)
    let str = ''
    if (mod < 1){
        str = '00:'+ (time <10 ? '0'+time : time)
    }
    else{
      let x = time - mod*60
        str = (mod <10 ? '0'+mod : mod) + ':' + (x <10 ? '0'+x : x)
    }
    setTimeCount(str)

    }
    else {
      setTimerOn(false)
    }
  }, [time]);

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
  );
};
