import { useCallback, useEffect, useState } from 'react';

import { registrationApi } from 'api/registrartion/api';
import { debounce } from 'lodash';
import { openNotification } from 'modules/common';
import { isValidEmail } from 'utils/validationRules';

export const useCheckEmail = () => {
    const [checkEmailFetch, { data: checkEmailResponse, isFetching: loadingCheckEmail }] =
        registrationApi.endpoints.checkEmail.useLazyQuery();

    const [emailCheckError, setEmailCheckError] = useState<string | undefined>();

    // debounce функция проверки email
    const debouncedCheckEmail = useCallback(
        debounce(async (email: string) => {
            try {
                const response = await checkEmailFetch(email).unwrap();
                if (response?.data?.status) {
                    setEmailCheckError('Этот email уже используется');
                    openNotification(
                        'error',
                        `Этот email уже используется: ${email}`,
                        'Пожалуйста, используйте другой email',
                    );
                } else {
                    setEmailCheckError(undefined);
                }
            } catch {
                setEmailCheckError('Ошибка при проверке email');
            }
        }, 2000),
        [checkEmailFetch],
    );

    const checkHandleEmail = useCallback(
        (email: string) => {
            setEmailCheckError(undefined); // cбрасываем ошибку при каждом изменении
            if (email && isValidEmail(email)) {
                debouncedCheckEmail(email);
            } else {
                debouncedCheckEmail.cancel();
            }
        },
        [debouncedCheckEmail],
    );

    useEffect(() => {
        return () => {
            debouncedCheckEmail.cancel();
        };
    }, [debouncedCheckEmail]);

    return {
        checkEmailResponse,
        loadingCheckEmail,
        checkHandleEmail,
        emailCheckError,
        setEmailCheckError,
    };
};
