/* eslint-disable */
import React, {
    Dispatch,
    FC,
    memo,
    MutableRefObject,
    SetStateAction,
} from "react"
import Reaptcha from "reaptcha"
import { DebouncedFunc } from "lodash"
import { ProFormInstance, StepsForm } from "@ant-design/pro-components"
import { TitleModal } from "components/ui/titleModal/titleModal"
import { renameButton } from "utils/renameButtom"
import { CustomValidateErrorEntity } from "api/formSupplier/types"
import { validationStepMessage } from "utils/validationRules"
import { IContactErrorInfo, ISignUpFormService, IValueLabel } from "types"
import { ILegitimacy, IWaresGroupsComm } from "api/common/types"
import { SignUpFormStepOne } from "./steps/stepOne"
import { SignUpFormStepTwo } from "./steps/stepTwo"
import { SignUpFormStepThree } from "./steps/stepThree"
import SignUpFormStepFour from "./steps/stepFour"
import "./styles.css"

export interface ISignUpFormProps {
    submitRegistration: (values: any) => Promise<void>
    formMapRef: MutableRefObject<MutableRefObject<ProFormInstance>[]>
    setLoading: Dispatch<SetStateAction<boolean>>
    setReCaptcha: Dispatch<SetStateAction<boolean>>
    captchaRef: React.LegacyRef<Reaptcha>
    contactErrorInfo: IContactErrorInfo
    checkContact: (contactValue: number) => void
    debouncedInnSearch: DebouncedFunc<(inn: string) => Promise<void>>
    filteredServices: ISignUpFormService[]
    filteredWaresGroups: IWaresGroupsComm[]
    handleTypeChange: (value: string) => void
    typeValues: IValueLabel[] | undefined
    checkHandleEmail: (email: string) => void
    loadingCheckEmail: boolean
    emailCheckError: string | undefined
    loadingCheckPhone: boolean
    checkHandlePhone: (phone: string) => void
    phoneCheckError: string | undefined
    legitimacy: ILegitimacy[]
}

export const SignUpForm: FC<ISignUpFormProps> = memo((props) => {
    const typeCounterparty: string =
        props.formMapRef.current[0]?.current?.getFieldValue("type")

    return (
        <div className="sign-up-form SignUpForm">
            <TitleModal text="Регистрация учетной записи контрагента" />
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
                    showCaptcha={typeCounterparty !== "supplier"}
                    captchaRef={props.captchaRef}
                    setReCaptcha={props.setReCaptcha}
                    setLoading={props.setLoading}
                />
                {typeCounterparty === "supplier" && (
                    <SignUpFormStepFour
                        captchaRef={props.captchaRef}
                        setReCaptcha={props.setReCaptcha}
                        setLoading={props.setLoading}
                        legitimacy={props.legitimacy}
                    />
                )}
            </StepsForm>
        </div>
    )
})
