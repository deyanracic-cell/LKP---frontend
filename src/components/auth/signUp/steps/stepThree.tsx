import React, { Dispatch, FC, memo, SetStateAction, useMemo } from "react"
import { Checkbox, Col, Row } from "antd"
import { ProForm, ProFormCheckbox, StepsForm } from "@ant-design/pro-components"
import Reaptcha from "reaptcha"
import { validationRules } from "utils/validationRules"
import { ISignUpFormService } from "types"
import { IWaresGroupsComm } from "api/common/types"
import environment from "config"
import "../styles.css"

interface ISignUpFormStepThree {
    filteredWaresGroups: IWaresGroupsComm[]
    filteredServices: ISignUpFormService[]
    showCaptcha: boolean
    captchaRef: React.LegacyRef<Reaptcha>
    setReCaptcha: Dispatch<SetStateAction<boolean>>
    setLoading: Dispatch<SetStateAction<boolean>>
}

export const SignUpFormStepThree: FC<ISignUpFormStepThree> = memo((props) => {
    const renderServices = useMemo(() => {
        if (props.filteredServices.length > 0) {
            return (
                <ProForm.Item
                    name="services"
                    label={
                        <p className="SignUpForm__subtitle">
                            Планирую работать в следующих сервисах ЛКП
                        </p>
                    }
                    rules={[
                        {
                            ...validationRules.required,
                            message: "Пожалуйста, укажите сервисы",
                        },
                    ]}
                >
                    <Checkbox.Group style={{ width: "100%" }}>
                        <Row>
                            {props.filteredServices?.map((o) => {
                                return (
                                    <Col key={o.value} span={12}>
                                        <Checkbox value={o.value}>
                                            {o.label}
                                        </Checkbox>
                                    </Col>
                                )
                            })}
                        </Row>
                    </Checkbox.Group>
                </ProForm.Item>
            )
        }
        return null
    }, [props.filteredServices])

    const renderWaresGroup = useMemo(() => {
        if (props.filteredWaresGroups.length > 0) {
            return (
                <ProForm.Item
                    name="waresGroup"
                    label={
                        <p className="SignUpForm__subtitle">
                            Группы товаров поставщика
                        </p>
                    }
                    rules={[
                        {
                            ...validationRules.required,
                            message:
                                "Пожалуйста, укажите группы товаров поставщика",
                        },
                    ]}
                >
                    <Checkbox.Group style={{ width: "100%" }}>
                        <Row>
                            {props.filteredWaresGroups
                                ?.slice()
                                .sort((a, b) => {
                                    return a.groupName.localeCompare(
                                        b.groupName
                                    )
                                })
                                .map((value) => {
                                    return (
                                        <Col key={value.groupId} span={12}>
                                            <Checkbox value={value.groupId}>
                                                {value.groupName}
                                            </Checkbox>
                                        </Col>
                                    )
                                })}
                        </Row>
                    </Checkbox.Group>
                </ProForm.Item>
            )
        }
        return null
    }, [props.filteredWaresGroups])
    return (
        <StepsForm.StepForm
            scrollToFirstError
            name="step3"
            title="Дополнительно"
            className="SignUpForm__stepForm"
        >
            {renderWaresGroup}
            {renderServices}
            {props.showCaptcha && (
                <>
                    <ProFormCheckbox
                        name="agreement"
                        rules={[
                            {
                                validator: (_, value) => {
                                    if (!value) {
                                        return Promise.reject(
                                            new Error(
                                                "Пожалуйста, примите соглашение о обработке персональных данных"
                                            )
                                        )
                                    }

                                    return Promise.resolve()
                                },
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
                            ref={props.captchaRef}
                            sitekey={environment.default.SITE_KEY}
                            onVerify={() => props.setReCaptcha(true)}
                            onRender={() => props.setLoading(false)}
                        />
                    </div>
                </>
            )}
        </StepsForm.StepForm>
    )
})
