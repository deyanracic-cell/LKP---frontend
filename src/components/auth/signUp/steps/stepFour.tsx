import React, { Dispatch, FC, SetStateAction } from "react"
import Reaptcha from "reaptcha"
import { ProFormCheckbox, StepsForm } from "@ant-design/pro-components"
import environment from "config"
import { validationRules } from "utils/validationRules"

interface ISignUpFormStepFourProps {
    captchaRef: React.LegacyRef<Reaptcha>
    setReCaptcha: Dispatch<SetStateAction<boolean>>
    setLoading: Dispatch<SetStateAction<boolean>>
}

const SignUpFormStepFour: FC<ISignUpFormStepFourProps> = ({
    captchaRef,
    setReCaptcha,
    setLoading,
}) => {
    return (
        <StepsForm.StepForm
            name="step4"
            title="Подтверждение работы в ЛКП"
            className="SignUpForm__stepForm"
            scrollToFirstError
        >
            <ProFormCheckbox
                name="agreement"
                rules={[
                    {
                        ...validationRules.required,
                        message:
                            "Пожалуйста, примите соглашение о обработке персональных данных",
                    },
                ]}
            >
                {`При размещении (вводе) своих персональных данных на
                            Интернет-сайте lkp-new.samberi.com и нажатии на
                            кнопку "Регистрация" я даю своё СОГЛАСИЕ на
                            обработку своих персональных данных, указанных в
                            настоящей Анкете, и подтверждаю, что даю такое
                            согласие, действуя в своей воле и своем интересе`}
            </ProFormCheckbox>
            <div className="captcha">
                <Reaptcha
                    ref={captchaRef}
                    sitekey={environment.default.SITE_KEY}
                    onVerify={() => setReCaptcha(true)}
                    onRender={() => setLoading(false)}
                />
            </div>
        </StepsForm.StepForm>
    )
}

export default SignUpFormStepFour
