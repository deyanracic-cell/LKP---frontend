import { shallowEqual, useSelector } from "react-redux";
import { selectUserState } from "selectors/layout";
import { ILogin, ICheckLogin } from "types/auth";
import { authActions } from "redux/actions";
import { useCallback, useEffect, useRef } from "react";
import { useNavigate } from "react-router-dom";
import { useAppDispatch } from "redux/store";
import { SignUpForm } from "components/auth/signUp";
import { ProFormInstance } from "@ant-design/pro-components";
import { registrationApi } from "api/registrartion/api";

export default function SignUpContainer() {
  const userState = useSelector(selectUserState, shallowEqual);
  const navigate = useNavigate();
  const dispatch = useAppDispatch();
  const checkLogin = useCallback(
    (payload: ICheckLogin) => {
      dispatch(
        authActions.checkLogin({
          login: payload.login,
          navigate: navigate,
        } as ICheckLogin)
      );
    },
    [dispatch, navigate]
  );
  const signIn = useCallback(
    (payload: ILogin) => {
      dispatch(
        authActions.signIn({
          login: payload.login,
          password: payload.password,
          navigate: navigate,
        } as ILogin)
      );
    },
    [dispatch, navigate]
  );

  const formMapRef = useRef<
    React.MutableRefObject<ProFormInstance<any> | undefined>[]
  >([]);

  const [
    infoByInnPerformFetch,
    { data: infoByInn, isFetching: loadingInfoByInn },
  ] = registrationApi.endpoints.getPartnerInfoByInn.useLazyQuery();
//   console.log(formMapRef?.current[0]?.current?.getFieldValue("inn"))
//   useEffect(() => {
//     if (formMapRef?.current[0]?.current?.getFieldValue("inn")) {
//       infoByInnPerformFetch(formMapRef.current[0].current.getFieldValue("inn"));
//     }
//   }, [formMapRef]);

  return (
    <div className="sign-up-form-container">
      <SignUpForm
        checkLogin={checkLogin}
        signIn={signIn}
        formMapRef={formMapRef}
        user={userState}
        searchInfoByInn={infoByInnPerformFetch}
        loading={loadingInfoByInn}
        infoByInn={infoByInn}
      />
    </div>
  );
}
