import React, { FC } from "react"
import { Checkbox, Form } from "antd"
import { StepsForm } from "@ant-design/pro-components"
import { ILegitimacy } from "api/common/types"
import { REQUIRED_POINTS_OF_LEGITIMACY } from "const/constants"

interface IFormSupplierStepFourProps {
    isDisabledForm: boolean
    legitimacy: ILegitimacy[]
}

const FormSupplierStepFour: FC<IFormSupplierStepFourProps> = ({
    isDisabledForm,
    legitimacy,
}) => {
    return (
        <StepsForm.StepForm
            className="FormSupplierComponent__step"
            name="step4"
            title="Подтверждение работы в ЛКП"
            disabled={isDisabledForm}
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
                            className="FormSupplierComponent__step_four__wrapper"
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
                                <div className="FormSupplierComponent__step_four__checkbox_wrapper">
                                    <span>{idx + 1}.&nbsp;</span>
                                    <div
                                        className="FormSupplierComponent__step_four__title"
                                        dangerouslySetInnerHTML={{
                                            __html: content.body.innerHTML,
                                        }}
                                    />
                                </div>
                            </Checkbox>
                        </Form.Item>
                    )
                })}
        </StepsForm.StepForm>
    )
}

export default FormSupplierStepFour
