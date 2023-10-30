import React, { Fragment, useCallback, useRef, useState } from "react";
import { useSelector } from "react-redux";
import { IRootState } from "redux/reducers/state";
import { FormSupplierComponent } from "components/services/formSupplier";
import { ProFormInstance } from "@ant-design/pro-components";

export const FromSupplierContainer: React.FC = () => {
  // const user = useSelector(
  //     (state: IRootState) => state.user
  // )
  // const userState = useSelector(selectUserState, shallowEqual);
  const [loading, setLoading] = useState(false);

  // const navigate = useNavigate();

  const formMapRef = useRef<
    React.MutableRefObject<ProFormInstance<any> | undefined>[]
  >([]);

  // const [
  //   infoByInnPerformFetch,
  //   { data: infoByInn, isFetching: loadingInfoByInn },
  // ] = registrationApi.endpoints.getPartnerInfoByInn.useLazyQuery();

  // const [registerPartnerFetch] =
  //   registrationApi.endpoints.registerPartner.useMutation();

  const submitRegistration = useCallback(async (values: any) => {
    //   if (!reCapthca){
    //       openNotification('error', 'Ошибка', 'Подтвердите, что вы не робот!')
    //       setLoading(false)
    //       return
    //   }
    //   const data = {
    //     type: values.type,
    //     contract: values.contract,
    //     inn: values.inn,
    //     name: values.name,
    //     address: values.address,
    //     job: values.job,
    //     lastname: values.lastname,
    //     firstname: values.firstname,
    //     surname: values.surname,
    //     phone: values.phone,
    //     email: values.email,
    //     password: values.password,
    //     waresGroup: values.waresGroup,
    //     services: values.services,
    //   } as IRegisterPartnerRequest;
    //   setLoading(true);
    //   try {
    //     await registerPartnerFetch(data).unwrap();
    //     openNotification(
    //       "success",
    //       "Выполнено",
    //       "Запрос на регистрацию отправлен, о результатах сообщим на email! Вы можете авторизоваться и заполнить анкету поставщика"
    //     );
    //     navigate("/login", { replace: true })
    //     return Promise.resolve(true);
    //   } finally {
    //     setLoading(false);
    //   }
  }, []);

  return (
    <FormSupplierComponent
      formMapRef={formMapRef}
      // user={userState}
      // searchInfoByInn={infoByInnPerformFetch}
      loading={loading}
      setLoading={setLoading}
      // infoByInn={infoByInn}
      submitRegistration={submitRegistration}
    />
  );
};
