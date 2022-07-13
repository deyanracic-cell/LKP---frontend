import React, { useState, useEffect } from "react";
import { connect } from "react-redux";
import { IRootState } from "redux/reducers/state";
import "./styles.css";
import { Dispatch } from "redux";
import { ISendSms, IConfirmSms } from "types/auth";
import { authActions } from "redux/actions";
import { useFetch } from "hooks";
import { checkFetchResponse, openNotification } from "modules/common";
import { AUTH_SMS_RESULT } from "modules/endpoints";
import { PhoneForm } from "components/auth/phone/PhoneForm";

type ILoginContainerProps = ReturnType<typeof mapDispatchToProps>;
type IStateProps = ReturnType<typeof mapStateToProps>;
interface IContainerProps extends ILoginContainerProps, IStateProps {
  // тут можно расширить или переопределить базовые интерфейсы
}

export const PhoneContainer: React.FC<IContainerProps> = (props) => {
  const timeMs = 10;

  const [time, setTime] = useState(timeMs);
  const [timerOn, setTimerOn] = useState(true);
  const [code, setCode] = useState("");
  const [loading, setLoading] = useState(false);

  const { response: smsResultResponse, performFetch: smsResultPerformFetch } =
    useFetch(AUTH_SMS_RESULT);

  useEffect(() => {
    getsmsResult();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [
    props.userState.unauth.login,
    props.userState.unauth.phone,
    props.userState.unauth.smsWasSend,
  ]);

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

  const getsmsResult = () => {
    if (props.userState.unauth.login && props.userState.unauth.phone) {
      setLoading(true);
      smsResultPerformFetch({
        parameters: {
          login: props.userState.unauth.login,
          phone: props.userState.unauth.phone,
        },
      });
    }
  };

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

  return (
    <div className="login-form-container">
      <PhoneForm
        submit={props.submit}
        confirm={props.confirm}
        code={code}
        setCode={setCode}
        time={time}
        setTime={setTime}
        timerOn={timerOn}
        setTimerOn={setTimerOn}
        user={props.userState}
        handleError={console.error}
        loading={loading}
      />
    </div>
  );
};

const mapStateToProps = (state: IRootState) => ({
  userState: state.user,
});

const mapDispatchToProps = (dispatch: Dispatch) => ({
  submit: (payload: ISendSms) => dispatch(authActions.sendSms(payload)),
  confirm: (payload: IConfirmSms) => dispatch(authActions.confirmSms(payload)),
});

export default connect(mapStateToProps, mapDispatchToProps)(PhoneContainer);
