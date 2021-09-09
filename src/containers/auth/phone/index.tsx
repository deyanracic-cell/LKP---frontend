import React, { useState, useEffect }  from 'react';
import { connect } from 'react-redux'
import {IRootState} from 'redux/reducers/state'
import './styles.css';
import { Dispatch } from 'redux'
import { ISendSms, IConfirmSms } from 'types/auth'
import { authActions } from 'redux/actions'
import PhoneForm from 'components/auth/phone/PhoneForm'

type ILoginContainerProps = ReturnType<typeof mapDispatchToProps> 
type IStateProps = ReturnType<typeof mapStateToProps> 
interface IContainerProps extends ILoginContainerProps, IStateProps{
  // тут можно расширить или переопределить базовые интерфейсы
}

function PhoneContainer(props: IContainerProps) {
    
  const [time, setTime] = useState(10000);
  const [timerOn, setTimerOn] = useState(false);
  const [code, setCode] = useState('');

  useEffect(() => {
    let interval: any = null;

    if (timerOn) {
      interval = setInterval(() => {
        setTime((prevTime) => prevTime - 10);
      }, 10);
    } else if (!timerOn) {
      clearInterval(interval);
    }

    return () => clearInterval(interval);
  }, [timerOn]);

    // const userState = useSelector(selectUserState, shallowEqual)
    return (
        <div className="login-form-container">
            <PhoneForm submit={props.submit} confirm={props.confirm}
            code={code} setCode={setCode}
            // time={time} setTime={setTime} timerOn={timerOn} setTimerOn={setTimerOn}
            user={props.userState} handleError={console.error} />
        </div>
    )
}

const mapStateToProps = (state: IRootState) => ({
  userState: state.user
})


const mapDispatchToProps = (dispatch: Dispatch) => ({
    submit: (payload: ISendSms) => dispatch(authActions.sendSms(payload)),
    confirm: (payload: IConfirmSms) => dispatch(authActions.confirmSms(payload))
})

export default connect(mapStateToProps, mapDispatchToProps)(PhoneContainer)