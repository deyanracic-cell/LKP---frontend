import React, { Dispatch, FC, SetStateAction } from "react"
import Reaptcha from "reaptcha"
import { Checkbox, Form } from "antd"
import { StepsForm } from "@ant-design/pro-components"
import environment from "config"
import { ILegitimacy } from "api/common/types"
import { REQUIRED_POINTS_OF_LEGITIMACY } from "const/constants"
import "../styles.css"

interface ISignUpFormStepFourProps {
    captchaRef: React.LegacyRef<Reaptcha>
    setReCaptcha: Dispatch<SetStateAction<boolean>>
    setLoading: Dispatch<SetStateAction<boolean>>
    legitimacy: ILegitimacy[]
}

const SignUpFormStepFour: FC<ISignUpFormStepFourProps> = ({
    captchaRef,
    setReCaptcha,
    setLoading,
    legitimacy,
}) => {
    return (
        <StepsForm.StepForm
            name="step4"
            title="Подтверждение работы в ЛКП"
            className="SignUpForm__stepForm"
            scrollToFirstError
        >
            <h3>
                Согласие контрагента с условиями работы в Личном кабинете
                поставщика
            </h3>
            {legitimacy?.length > 0 &&
                legitimacy?.map((info, idx) => {
                    const parser = new DOMParser()
                    const content = parser.parseFromString(
                        info.html,
                        "text/html"
                    )
                    const anchors = content.getElementsByTagName("a")
                    Array.from(anchors).forEach((a) => {
                        a.setAttribute("target", "_blank")
                    })
                    const isRequired = REQUIRED_POINTS_OF_LEGITIMACY.includes(
                        info.priority
                    )

                    return (
                        <Form.Item
                            key={info.id}
                            name={["legitimacy", info.id]}
                            valuePropName="checked"
                            className="StepFour__wrapper"
                            rules={[
                                {
                                    validator: (_, value) => {
                                        if (!value && isRequired) {
                                            return Promise.reject(
                                                new Error(
                                                    "Пожалуйста, подтвердите согласие"
                                                )
                                            )
                                        }
                                        return Promise.resolve()
                                    },
                                },
                            ]}
                        >
                            <Checkbox value={info.id}>
                                <div className="StepFour__checkbox_wrapper">
                                    <span>{idx + 1}.&nbsp;</span>
                                    <div
                                        className="StepFour__title"
                                        dangerouslySetInnerHTML={{
                                            __html: content.body.innerHTML,
                                        }}
                                    />
                                </div>
                            </Checkbox>
                        </Form.Item>
                    )
                })}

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
