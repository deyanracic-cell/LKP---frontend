import { useCallback, useEffect, useState } from 'react';

import { registrationApi } from 'api/registrartion/api';
import { debounce } from 'lodash';
import { openNotification } from 'modules/common';

export const useCheckPhone = (
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    formMapRef: React.MutableRefObject<React.MutableRefObject<any>[]>,
) => {
    const [checkPhoneFetch, { data: checkPhoneResponse, isFetching: loadingCheckPhone }] =
        registrationApi.endpoints.checkPhone.useLazyQuery();

    const [phoneCheckError, setPhoneCheckError] = useState<string | undefined>();

    // debounce функция проверки phone
    const debouncedCheckPhone = useCallback(
        debounce(async (phone: string, inn: string) => {
            try {
                const response = await checkPhoneFetch({
                    params: { phone, inn },
                }).unwrap();
                if (response?.data?.status) {
                    setPhoneCheckError('Этот номер телефона уже используется');
                    openNotification(
                        'error',
                        `Этот номер телефона уже используется: ${phone}`,
                        'Пожалуйста, используйте другой номер телефона',
                    );
                } else {
                    setPhoneCheckError(undefined);
                }
            } catch {
                setPhoneCheckError('Ошибка при проверке номера телефона');
            }
        }, 2000),
        [checkPhoneFetch],
    );

    const checkHandlePhone = useCallback(
        (phone: string) => {
            setPhoneCheckError(undefined); // cбрасываем ошибку при каждом изменении
            const inn = formMapRef.current[0].current.getFieldValue('inn');
            const normalizePhone = phone.replace(/\s/g, '');
            if (normalizePhone && inn) {
                debouncedCheckPhone(normalizePhone, inn);
            } else {
                debouncedCheckPhone.cancel();
            }
        },
        [debouncedCheckPhone, formMapRef],
    );

    useEffect(() => {
        return () => {
            debouncedCheckPhone.cancel();
        };
    }, [debouncedCheckPhone]);

    return {
        checkPhoneResponse,
        loadingCheckPhone,
        checkHandlePhone,
        phoneCheckError,
        setPhoneCheckError,
    };
};
