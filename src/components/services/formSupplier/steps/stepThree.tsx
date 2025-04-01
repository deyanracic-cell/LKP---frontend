/* eslint-disable @typescript-eslint/no-explicit-any */
import "../styles.css"
import {
    ProForm,
    ProFormDigit,
    ProFormSelect,
    StepsForm,
} from "@ant-design/pro-components"
import React, { memo } from "react"
import { validationRules } from "utils/validationRules"
import { IFormSupplierStepThreeProps } from "types"
import { getCommercialTermsFieldProps } from "../helpers"

export const FormSupplierStepThree: React.FC<IFormSupplierStepThreeProps> =
    memo((props) => {
        return (
            <StepsForm.StepForm
                className="FormSupplierComponent__step FormSupplierComponent__step_three"
                name="step3"
                title="Коммерческие условия"
                disabled={props.disabledForm}
                scrollToFirstError
                grid
                onFinish={async () => {
                    if (props.blockingFiled) {
                        return true
                    }
                    const success = await props.submitStepRegistration(2, false)
                    return success
                    // return await props.submitStepRegistration(2, false)
                }}
            >
                {/* необходимо, чтобы подгрузились initial значения правил */}
                {props.commercialRulesResponse?.data &&
                props.waresGroupsResponse?.data ? (
                    <>
                        <ProForm.Item
                            noStyle
                            shouldUpdate={(
                                prevValues: any,
                                currentValues: any
                            ) => {
                                return (
                                    prevValues.deferment_of_payment !==
                                    currentValues.deferment_of_payment
                                )
                            }}
                        >
                            {({ getFieldValue }: any) => {
                                return (
                                    <ProFormDigit
                                        disabled={props.blockingFiled}
                                        name="deferment_of_payment"
                                        colProps={{ md: 18, xl: 12 }}
                                        // вычисляем значения по дефолту при выборе priority
                                        {...getCommercialTermsFieldProps(
                                            "deferment_of_payment",
                                            props.commercialRulesResponse?.data,
                                            props.formMapRef.current,
                                            props.waresGroupsResponse?.data
                                        )}
                                        {...props.propsRulesTypicalConditions(
                                            getFieldValue(
                                                "deferment_of_payment"
                                            ),
                                            "deferment_of_payment",
                                            "дней"
                                        )}
                                    />
                                )
                            }}
                        </ProForm.Item>
                        <ProForm.Item
                            noStyle
                            shouldUpdate={(
                                prevValues: any,
                                currentValues: any
                            ) => {
                                return (
                                    prevValues.transfer_of_ownership !==
                                    currentValues.transfer_of_ownership
                                )
                            }}
                        >
                            {({ getFieldValue }: any) => {
                                return (
                                    <ProFormSelect
                                        colProps={{ md: 18, xl: 12 }}
                                        disabled={props.blockingFiled}
                                        label={
                                            <p className="FormSupplierComponent__subtitle">
                                                Переход права собственности
                                            </p>
                                        }
                                        name="transfer_of_ownership"
                                        {...props.propsTypicalConditions(
                                            getFieldValue(
                                                "transfer_of_ownership"
                                            ),
                                            props.transferOfOwnershipResponse
                                                ?.data
                                        )}
                                        options={
                                            props.transferOfOwnershipResponse
                                                ?.data
                                                ? props
                                                      .transferOfOwnershipResponse
                                                      ?.data
                                                : []
                                        }
                                        rules={[validationRules.required]}
                                    />
                                )
                            }}
                        </ProForm.Item>
                        <ProForm.Item
                            noStyle
                            shouldUpdate={(
                                prevValues: any,
                                currentValues: any
                            ) => {
                                return prevValues.goods !== currentValues.goods
                            }}
                        >
                            {({ getFieldValue }: any) => {
                                return (
                                    <ProFormDigit
                                        disabled={props.blockingFiled}
                                        name="goods"
                                        colProps={{ md: 18, xl: 12 }}
                                        {...getCommercialTermsFieldProps(
                                            "goods",
                                            props.commercialRulesResponse?.data,
                                            props.formMapRef.current,
                                            props.waresGroupsResponse?.data
                                        )}
                                        {...props.propsRulesTypicalConditions(
                                            getFieldValue("goods"),
                                            "goods",
                                            "%"
                                        )}
                                    />
                                )
                            }}
                        </ProForm.Item>
                        <ProForm.Item
                            noStyle
                            shouldUpdate={(
                                prevValues: any,
                                currentValues: any
                            ) => {
                                return prevValues.promo !== currentValues.promo
                            }}
                        >
                            {({ getFieldValue }: any) => {
                                return (
                                    <ProFormDigit
                                        disabled={props.blockingFiled}
                                        name="promo"
                                        colProps={{ md: 18, xl: 12 }}
                                        {...getCommercialTermsFieldProps(
                                            "promo",
                                            props.commercialRulesResponse?.data,
                                            props.formMapRef.current,
                                            props.waresGroupsResponse?.data
                                        )}
                                        {...props.propsRulesTypicalConditions(
                                            getFieldValue("promo"),
                                            "promo",
                                            "%"
                                        )}
                                    />
                                )
                            }}
                        </ProForm.Item>
                        <ProForm.Item
                            noStyle
                            shouldUpdate={(
                                prevValues: any,
                                currentValues: any
                            ) => {
                                return (
                                    prevValues.service_for_orders !==
                                    currentValues.service_for_orders
                                )
                            }}
                        >
                            {({ getFieldValue }: any) => {
                                return (
                                    <ProFormDigit
                                        disabled={props.blockingFiled}
                                        name="service_for_orders"
                                        colProps={{ md: 18, xl: 12 }}
                                        {...getCommercialTermsFieldProps(
                                            "service_for_orders",
                                            props.commercialRulesResponse?.data,
                                            props.formMapRef.current,
                                            props.waresGroupsResponse?.data
                                        )}
                                        {...props.propsRulesTypicalConditions(
                                            getFieldValue("service_for_orders"),
                                            "service_for_orders",
                                            "%"
                                        )}
                                    />
                                )
                            }}
                        </ProForm.Item>
                        <ProForm.Item
                            noStyle
                            shouldUpdate={(
                                prevValues: any,
                                currentValues: any
                            ) => {
                                return (
                                    prevValues.payment_premiums !==
                                    currentValues.payment_premiums
                                )
                            }}
                        >
                            {({ getFieldValue }: any) => {
                                return (
                                    <ProFormDigit
                                        disabled={props.blockingFiled}
                                        name="payment_premiums"
                                        colProps={{ md: 18, xl: 12 }}
                                        {...getCommercialTermsFieldProps(
                                            "payment_premiums",
                                            props.commercialRulesResponse?.data,
                                            props.formMapRef.current,
                                            props.waresGroupsResponse?.data
                                        )}
                                        {...props.propsRulesTypicalConditions(
                                            getFieldValue("payment_premiums"),
                                            "payment_premiums",
                                            "%"
                                        )}
                                    />
                                )
                            }}
                        </ProForm.Item>
                        <ProForm.Item
                            noStyle
                            shouldUpdate={(
                                prevValues: any,
                                currentValues: any
                            ) => {
                                return (
                                    prevValues.payment_goods !==
                                    currentValues.payment_goods
                                )
                            }}
                        >
                            {({ getFieldValue }: any) => {
                                return (
                                    <ProFormDigit
                                        disabled={props.blockingFiled}
                                        name="payment_goods"
                                        colProps={{ md: 18, xl: 12 }}
                                        {...getCommercialTermsFieldProps(
                                            "payment_goods",
                                            props.commercialRulesResponse?.data,
                                            props.formMapRef.current,
                                            props.waresGroupsResponse?.data
                                        )}
                                        {...props.propsRulesTypicalConditions(
                                            getFieldValue("payment_goods"),
                                            "payment_goods",
                                            "%"
                                        )}
                                    />
                                )
                            }}
                        </ProForm.Item>
                        <ProForm.Item
                            noStyle
                            shouldUpdate={(
                                prevValues: any,
                                currentValues: any
                            ) => {
                                return (
                                    prevValues.shipment_alco !==
                                    currentValues.shipment_alco
                                )
                            }}
                        >
                            {({ getFieldValue }: any) => {
                                return (
                                    <ProFormDigit
                                        disabled={props.blockingFiled}
                                        name="shipment_alco"
                                        colProps={{ md: 18, xl: 12 }}
                                        {...getCommercialTermsFieldProps(
                                            "shipment_alco",
                                            props.commercialRulesResponse?.data,
                                            props.formMapRef.current,
                                            props.waresGroupsResponse?.data
                                        )}
                                        {...props.propsRulesTypicalConditions(
                                            getFieldValue("shipment_alco"),
                                            "shipment_alco",
                                            "руб"
                                        )}
                                    />
                                )
                            }}
                        </ProForm.Item>
                        <ProForm.Item
                            noStyle
                            shouldUpdate={(
                                prevValues: any,
                                currentValues: any
                            ) => {
                                return (
                                    prevValues.alco_warehouse !==
                                    currentValues.alco_warehouse
                                )
                            }}
                        >
                            {({ getFieldValue }: any) => {
                                return (
                                    <ProFormDigit
                                        disabled={props.blockingFiled}
                                        name="alco_warehouse"
                                        colProps={{ md: 18, xl: 12 }}
                                        {...getCommercialTermsFieldProps(
                                            "alco_warehouse",
                                            props.commercialRulesResponse?.data,
                                            props.formMapRef.current,
                                            props.waresGroupsResponse?.data
                                        )}
                                        {...props.propsRulesTypicalConditions(
                                            getFieldValue("alco_warehouse"),
                                            "alco_warehouse",
                                            "%"
                                        )}
                                    />
                                )
                            }}
                        </ProForm.Item>
                        <ProForm.Item
                            noStyle
                            shouldUpdate={(
                                prevValues: any,
                                currentValues: any
                            ) => {
                                return (
                                    prevValues.loaded_pallet !==
                                    currentValues.loaded_pallet
                                )
                            }}
                        >
                            {({ getFieldValue }: any) => {
                                return (
                                    <ProFormDigit
                                        disabled={props.blockingFiled}
                                        name="loaded_pallet"
                                        colProps={{ md: 18, xl: 12 }}
                                        {...getCommercialTermsFieldProps(
                                            "loaded_pallet",
                                            props.commercialRulesResponse?.data,
                                            props.formMapRef.current,
                                            props.waresGroupsResponse?.data
                                        )}
                                        {...props.propsRulesTypicalConditions(
                                            getFieldValue("loaded_pallet"),
                                            "loaded_pallet",
                                            "руб"
                                        )}
                                    />
                                )
                            }}
                        </ProForm.Item>
                        <ProForm.Item
                            noStyle
                            shouldUpdate={(
                                prevValues: any,
                                currentValues: any
                            ) => {
                                return (
                                    prevValues.wrong_data_supplier !==
                                    currentValues.wrong_data_supplier
                                )
                            }}
                        >
                            {({ getFieldValue }: any) => {
                                return (
                                    <ProFormDigit
                                        disabled={props.blockingFiled}
                                        name="wrong_data_supplier"
                                        colProps={{ md: 18, xl: 12 }}
                                        {...getCommercialTermsFieldProps(
                                            "wrong_data_supplier",
                                            props.commercialRulesResponse?.data,
                                            props.formMapRef.current,
                                            props.waresGroupsResponse?.data
                                        )}
                                        {...props.propsRulesTypicalConditions(
                                            getFieldValue(
                                                "wrong_data_supplier"
                                            ),
                                            "wrong_data_supplier",
                                            "руб"
                                        )}
                                    />
                                )
                            }}
                        </ProForm.Item>

                        <ProForm.Item
                            noStyle
                            shouldUpdate={(
                                prevValues: any,
                                currentValues: any
                            ) => {
                                return (
                                    prevValues.wrong_data_goods !==
                                    currentValues.wrong_data_goods
                                )
                            }}
                        >
                            {({ getFieldValue }: any) => {
                                return (
                                    <ProFormDigit
                                        disabled={props.blockingFiled}
                                        name="wrong_data_goods"
                                        colProps={{ md: 18, xl: 12 }}
                                        {...getCommercialTermsFieldProps(
                                            "wrong_data_goods",
                                            props.commercialRulesResponse?.data,
                                            props.formMapRef.current,
                                            props.waresGroupsResponse?.data
                                        )}
                                        {...props.propsRulesTypicalConditions(
                                            getFieldValue("wrong_data_goods"),
                                            "wrong_data_goods",
                                            "руб"
                                        )}
                                    />
                                )
                            }}
                        </ProForm.Item>
                        <ProForm.Item
                            noStyle
                            shouldUpdate={(
                                prevValues: any,
                                currentValues: any
                            ) => {
                                return (
                                    prevValues.forgery_goods !==
                                    currentValues.forgery_goods
                                )
                            }}
                        >
                            {({ getFieldValue }: any) => {
                                return (
                                    <ProFormDigit
                                        disabled={props.blockingFiled}
                                        name="forgery_goods"
                                        colProps={{ md: 18, xl: 12 }}
                                        {...getCommercialTermsFieldProps(
                                            "forgery_goods",
                                            props.commercialRulesResponse?.data,
                                            props.formMapRef.current,
                                            props.waresGroupsResponse?.data
                                        )}
                                        {...props.propsRulesTypicalConditions(
                                            getFieldValue("forgery_goods"),
                                            "forgery_goods",
                                            "%"
                                        )}
                                    />
                                )
                            }}
                        </ProForm.Item>
                        <ProForm.Item
                            noStyle
                            shouldUpdate={(
                                prevValues: any,
                                currentValues: any
                            ) => {
                                return (
                                    prevValues.price_fixing_period !==
                                    currentValues.price_fixing_period
                                )
                            }}
                        >
                            {({ getFieldValue }: any) => {
                                return (
                                    <ProFormDigit
                                        disabled={props.blockingFiled}
                                        name="price_fixing_period"
                                        colProps={{ md: 18, xl: 12 }}
                                        {...getCommercialTermsFieldProps(
                                            "price_fixing_period",
                                            props.commercialRulesResponse?.data,
                                            props.formMapRef.current,
                                            props.waresGroupsResponse?.data
                                        )}
                                        {...props.propsRulesTypicalConditions(
                                            getFieldValue(
                                                "price_fixing_period"
                                            ),
                                            "price_fixing_period",
                                            "дней"
                                        )}
                                    />
                                )
                            }}
                        </ProForm.Item>
                        <ProForm.Item
                            noStyle
                            shouldUpdate={(
                                prevValues: any,
                                currentValues: any
                            ) => {
                                return (
                                    prevValues.period_changes_goods !==
                                    currentValues.period_changes_goods
                                )
                            }}
                        >
                            {({ getFieldValue }: any) => {
                                return (
                                    <ProFormDigit
                                        disabled={props.blockingFiled}
                                        name="period_changes_goods"
                                        colProps={{ md: 18, xl: 12 }}
                                        {...getCommercialTermsFieldProps(
                                            "period_changes_goods",
                                            props.commercialRulesResponse?.data,
                                            props.formMapRef.current,
                                            props.waresGroupsResponse?.data
                                        )}
                                        {...props.propsRulesTypicalConditions(
                                            getFieldValue(
                                                "period_changes_goods"
                                            ),
                                            "period_changes_goods",
                                            "дней"
                                        )}
                                    />
                                )
                            }}
                        </ProForm.Item>
                        <ProForm.Item
                            noStyle
                            shouldUpdate={(
                                prevValues: any,
                                currentValues: any
                            ) => {
                                return (
                                    prevValues.period_termination_contract !==
                                    currentValues.period_termination_contract
                                )
                            }}
                        >
                            {({ getFieldValue }: any) => {
                                return (
                                    <ProFormDigit
                                        disabled={props.blockingFiled}
                                        name="period_termination_contract"
                                        colProps={{ md: 18, xl: 12 }}
                                        {...getCommercialTermsFieldProps(
                                            "period_termination_contract",
                                            props.commercialRulesResponse?.data,
                                            props.formMapRef.current,
                                            props.waresGroupsResponse?.data
                                        )}
                                        {...props.propsRulesTypicalConditions(
                                            getFieldValue(
                                                "period_termination_contract"
                                            ),
                                            "period_termination_contract",
                                            "дней"
                                        )}
                                    />
                                )
                            }}
                        </ProForm.Item>
                    </>
                ) : null}
            </StepsForm.StepForm>
        )
    })
