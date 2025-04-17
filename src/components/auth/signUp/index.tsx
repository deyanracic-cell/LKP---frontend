import "./styles.css"
import { StepsForm } from "@ant-design/pro-components"
import React, { memo } from "react"
import { TitleModal } from "components/ui/titleModal/titleModal"
import { renameButton } from "utils/renameButtom"
import { CustomValidateErrorEntity } from "api/formSupplier/types"
import { validationStepMessage } from "utils/validationRules"
import { ISignUpFormProps } from "types"
import { SignUpFormStepOne } from "./steps/stepOne"
import { SignUpFormStepTwo } from "./steps/stepTwo"
import { SignUpFormStepThree } from "./steps/stepThree"

export const SignUpForm: React.FC<ISignUpFormProps> = memo((props) => {
    return (
        <div className="sign-up-form SignUpForm">
            <TitleModal text="Регистрация контрагента" />
            <StepsForm
                formMapRef={props.formMapRef}
                onFinish={(values) => {
                    return props.submitRegistration(values)
                }}
                submitter={{
                    render: (_, dom) => {
                        return React.Children.map(dom, (child) => {
                            return React.cloneElement(child, {
                                className: "SignUpForm__btn BaseButton",
                                children: renameButton(
                                    child.key,
                                    child.props.children
                                ),
                                disabled: props.contactErrorInfo.visible,
                                onClick: async () => {
                                    // если шаг назад, то не валидируем поля
                                    if (child.key === "pre") {
                                        child.props.onClick?.() // переход к следующему шагу
                                    } else {
                                        try {
                                            await props.formMapRef.current[
                                                _.step
                                            ].current?.validateFields()
                                            child.props.onClick?.() // переход к следующему шагу
                                        } catch (errorInfo) {
                                            const actionType =
                                                (child.key as string) ===
                                                "submit"
                                                    ? "submit"
                                                    : "next"
                                            validationStepMessage(
                                                _.step,
                                                errorInfo as CustomValidateErrorEntity,
                                                actionType,
                                                props.formMapRef
                                            )
                                        }
                                    }
                                },
                            })
                        })
                    },
                }}
            >
                <SignUpFormStepOne
                    typeValues={props.typeValues}
                    handleTypeChange={props.handleTypeChange}
                    checkContact={props.checkContact}
                    debouncedInnSearch={props.debouncedInnSearch}
                    contactErrorInfo={props.contactErrorInfo}
                />
                <SignUpFormStepTwo
                    checkHandleEmail={props.checkHandleEmail}
                    loadingCheckEmail={props.loadingCheckEmail}
                    emailCheckError={props.emailCheckError}
                    loadingCheckPhone={props.loadingCheckPhone}
                    checkHandlePhone={props.checkHandlePhone}
                    phoneCheckError={props.phoneCheckError}
                />
                <SignUpFormStepThree
                    filteredWaresGroups={props.filteredWaresGroups}
                    filteredServices={props.filteredServices}
                    captchaRef={props.captchaRef}
                    setReCapthca={props.setReCapthca}
                    setLoading={props.setLoading}
                />
            </StepsForm>
        </div>
    )
})
