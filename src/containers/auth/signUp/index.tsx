import { shallowEqual, useSelector } from "react-redux";
import { selectUserState } from "selectors/layout";
import { useCallback, useEffect, useRef, useState } from "react";
import { SignUpForm } from "components/auth/signUp";
import { ProFormInstance } from "@ant-design/pro-components";
import { registrationApi } from "api/registrartion/api";
import { IRegisterPartnerRequest } from "api/registrartion/types";
import { openNotification } from "modules/common";
import Reaptcha from "reaptcha";
import { useNavigate } from "react-router-dom";

export default function SignUpContainer() {
  const userState = useSelector(selectUserState, shallowEqual);
  const [loading, setLoading] = useState(false);
  const [reCapthca, setReCapthca] = useState(false);
  const captchaRef =useRef<Reaptcha>(null);
  
  const navigate = useNavigate();

  const formMapRef = useRef<
    React.MutableRefObject<ProFormInstance<any> | undefined>[]
  >([]);

  const [
    infoByInnPerformFetch,
    { data: infoByInn, isFetching: loadingInfoByInn },
  ] = registrationApi.endpoints.getPartnerInfoByInn.useLazyQuery();

  const [registerPartnerFetch] =
    registrationApi.endpoints.registerPartner.useMutation();

  const submitRegistration = useCallback(async (values: any) => {
    if (!reCapthca){
        openNotification('error', 'Ошибка', 'Подтвердите, что вы не робот!')
        setLoading(false)
        return
    }
    const data = {
        type: values.type,
        contract: values.contract,
        inn: String(values.inn),
        name: values.name,
        address: values.address,
        job: values.job,
        lastname: values.lastname,
        firstname: values.firstname,
        surname: values.surname,
        phone: values.phone,
        email: values.email,
        password: values.password,
        // waresGroup: values.waresGroup,
        waresGroup: values.waresGroup.filter(
            (value: string | number) => typeof value === 'string'
        ),
        services: values.services,
    } as IRegisterPartnerRequest

    setLoading(true);
    console.log('submitRegistration', data)
    try {
      await registerPartnerFetch(data).unwrap();
      openNotification(
        "success",
        "Выполнено",
        "Запрос на регистрацию отправлен, о результатах сообщим на email! Вы можете авторизоваться и заполнить анкету поставщика"
      );
      navigate("/login", { replace: true })
      return Promise.resolve(true);
    } finally {
      setLoading(false);
    }
  }, [navigate, reCapthca, registerPartnerFetch]);

  useEffect(() => {
    if (infoByInn?.data && formMapRef?.current[0]?.current) {
      formMapRef.current[0].current.setFieldsValue({
        name: infoByInn.data.shortName,
        address: infoByInn.data.address,
      });
    }
  }, [infoByInn]);

  return (
    <div className="sign-up-form-container">
      <SignUpForm
        // checkLogin={checkLogin}
        // signIn={signIn}
        formMapRef={formMapRef}
        user={userState}
        searchInfoByInn={infoByInnPerformFetch}
        loading={loadingInfoByInn || loading} setLoading={setLoading}
        infoByInn={infoByInn}
        submitRegistration={submitRegistration}
        setReCapthca={setReCapthca} reCapthca={reCapthca}
        captchaRef={captchaRef} 
      />
    </div>
  );
}


const waresGroup = {
    options: [
        {
            title: 'АЛКОГОЛЬНАЯ И ТАБАЧНАЯ ПРОДУКЦИЯ',
            key: 8,
            children: [
                {
                    title: 'ВИНО',
                    key: '6da1c9a4-1dde-4441-a25b-7f88cb4ef84a',
                },
                {
                    title: 'ПИВО, СЛАБОАЛКОГОЛЬ',
                    key: '3af1b104-52d5-40cb-bf54-9909a18beb97',
                },
            ],
        },
        {
            title: 'НАПИТКИ БЕЗАЛКОГОЛЬНЫЕ',
            key: 9,
            children: [
                {
                    title: 'ВОДА, НАПИТКИ БЕЗАЛКОГОЛЬНЫЕ',
                    key: '8d7d5b8a-5e7d-45ce-9fa9-58cb86e8ba0c',
                },
            ],
        },
    ],
    result: [
        {
            id: null,
            groupId: '6da1c9a4-1dde-4441-a25b-7f88cb4ef84a',
            groupName: 'ВИНО',
            groupCode: 100562,
            paymentDeferment: 40,
            waresType: 'FOOD',
            groupTypeId: 8,
            groupTypeName: 'АЛКОГОЛЬНАЯ И ТАБАЧНАЯ ПРОДУКЦИЯ',
            mercury: false,
            segments: ['260'],
        },
        {
            id: null,
            groupId: '8d7d5b8a-5e7d-45ce-9fa9-58cb86e8ba0c',
            groupName: 'ВОДА, НАПИТКИ БЕЗАЛКОГОЛЬНЫЕ',
            groupCode: 100563,
            paymentDeferment: 40,
            waresType: 'FOOD',
            groupTypeId: 9,
            groupTypeName: 'НАПИТКИ БЕЗАЛКОГОЛЬНЫЕ',
            mercury: false,
            segments: ['265'],
        },
    ],
}