/* eslint-disable @typescript-eslint/no-explicit-any */

import { AutoComplete, Spin, Typography } from "antd"
import "../styles.css"
import { RuleObject } from "antd/es/form"
import {
    ProCard,
    ProFormCheckbox,
    ProFormDatePicker,
    ProFormDateRangePicker,
    ProFormDependency,
    ProFormGroup,
    ProFormItem,
    ProFormList,
    ProFormSelect,
    ProFormText,
    StepsForm,
} from "@ant-design/pro-components"
import { DateFormat, IFormSupplierStepOneProps } from "types"
import { getWaresGroupUniqueData } from "api/common/util"
import { openNotification } from "modules/common"
import { BaseButton } from "components/ui/BaseButton/BaseButton"
import { YES_NO_VALUES, NO_NUMBER } from "const/constants"
import {
    validateInn,
    validateKpp,
    validateOgrn,
    validateOkpo,
    validateCurrentAccount,
    validateCorrespondentAccount,
    validateBik,
    validateAddress,
    validateOnlyRussianLetter,
    validatePhoneNumber,
    validationRules,
    createDependentFieldsValidator,
} from "utils/validationRules"
import { memo } from "react"
import dayjs from "dayjs"

const { Link } = Typography

export const FormSupplierStepOne: React.FC<IFormSupplierStepOneProps> = memo(
    (props) => {
        return (
            <StepsForm.StepForm
                className="FormSupplierComponent__step"
                dateFormatter="string"
                disabled={props.disabledForm}
                name="step1"
                scrollToFirstError
                title="Общие сведения"
                grid
                initialValues={{
                    alcoTable: [],
                    waresGroups: [{}],
                }}
                onFinish={async () => {
                    if (props.blockingFiled) {
                        return true
                    }
                    if (
                        !props.formMapRef?.current?.[0]?.current?.getFieldValue(
                            "documentViceManager"
                        ) &&
                        props.formMapRef?.current?.[0]?.current?.getFieldValue(
                            "documentViceManagerNumber"
                        ) === NO_NUMBER
                    ) {
                        props.formMapRef.current[0].current.setFieldsValue({
                            documentViceManagerNumber: "",
                        })
                    }
                    const success = await props.submitStepRegistration(0, false)
                    return success
                }}
            >
                <ProFormItem
                    name="fullName"
                    label={
                        <p className="FormSupplierComponent__subtitle">
                            Полное наименование
                        </p>
                    }
                    style={{ width: "100%" }}
                    rules={[validationRules.required]}
                >
                    <AutoComplete
                        disabled={props.blockingFiled}
                        placeholder="Организационно-правовая форма, Название"
                        options={props.infoByName?.options}
                        onSelect={(value) => {
                            const data = props.infoByName?.result[value].data
                            props.formMapRef.current[0].current.setFieldsValue({
                                shortName: data?.name.short_with_opf,
                                fullName: data?.name.full_with_opf,
                                type: props.organizationTypesResponse?.data.find(
                                    (t) => {
                                        return t.code === data?.type
                                    }
                                )?.value,
                                inn: data?.inn,
                                kpp: data?.kpp,
                                ogrn: data?.ogrn,
                                okpo: data?.okpo,
                                jurAddr: data?.address.value,
                                // не нашел использование этих полей - пока закоммитил
                                // boss2: data?.management?.name,
                                // contactinfo12:
                                //     data?.management?.name,
                                // contactinfo11:
                                //     data?.management?.post,
                                // boss1: data?.management?.post,
                            })
                            if (data?.inn) {
                                props.diadocCounteragentsFetch(data?.inn)
                            }
                        }}
                        onSearch={(text) => {
                            if (text.length > 1) {
                                props.debouncedFetch(text)
                            }
                        }}
                    />
                </ProFormItem>
                <ProFormText
                    disabled={props.blockingFiled}
                    label={
                        <p className="FormSupplierComponent__subtitle">
                            Сокращенное наименование
                        </p>
                    }
                    placeholder="Название, организационно-правовая форма"
                    name="shortName"
                    rules={[validationRules.required]}
                />
                <ProFormSelect
                    disabled={props.blockingFiled}
                    label={
                        <p className="FormSupplierComponent__subtitle">
                            Вид поставщика
                        </p>
                    }
                    name="type"
                    rules={[validationRules.required]}
                    options={
                        props.organizationTypesResponse?.data
                            ? props.organizationTypesResponse.data
                            : []
                    }
                />
                <ProFormText
                    disabled={props.blockingFiled}
                    label={
                        <p className="FormSupplierComponent__subtitle">
                            Наименование холдинга (если поставщик входит в
                            холдинг)
                        </p>
                    }
                    name="holdingName"
                />
                <ProFormText
                    disabled={props.blockingFiled}
                    label={
                        <p className="FormSupplierComponent__subtitle">
                            Предыдущее название поставщика (в случае смены
                            юридического лица поставщика)
                        </p>
                    }
                    name="previousName"
                />
                <ProFormText
                    disabled={props.blockingFiled}
                    label={
                        <p className="FormSupplierComponent__subtitle">ИНН</p>
                    }
                    colProps={{ md: 18, xl: 12 }}
                    name="inn"
                    rules={[
                        validationRules.required,
                        {
                            validator(_: RuleObject, value: string) {
                                if (!value) return Promise.resolve()
                                return validateInn(
                                    value,
                                    props.diadocCounteragentsFetch
                                )
                            },
                        },
                    ]}
                />
                <ProFormDependency name={["type"]}>
                    {({ type }) => {
                        // поле обязательно, только если указали Юридическое лицо
                        const isKppRequired = type === "Юридическое лицо"
                        return (
                            <ProFormText
                                disabled={props.blockingFiled}
                                label={
                                    <p className="FormSupplierComponent__subtitle">
                                        КПП
                                    </p>
                                }
                                colProps={{ md: 18, xl: 12 }}
                                name="kpp"
                                rules={[
                                    {
                                        required: isKppRequired,
                                        message:
                                            "Поле обязательно для заполнения",
                                    },
                                    { validator: validateKpp },
                                ]}
                            />
                        )
                    }}
                </ProFormDependency>
                <ProFormText
                    disabled={props.blockingFiled}
                    label={
                        <p className="FormSupplierComponent__subtitle">ОГРН</p>
                    }
                    colProps={{ md: 18, xl: 12 }}
                    name="ogrn"
                    rules={[
                        validationRules.required,
                        { validator: validateOgrn },
                    ]}
                />
                <ProFormText
                    disabled={props.blockingFiled}
                    label={
                        <p className="FormSupplierComponent__subtitle">ОКПО</p>
                    }
                    colProps={{ md: 18, xl: 12 }}
                    name="okpo"
                    rules={[
                        validationRules.required,
                        { validator: validateOkpo },
                    ]}
                />
                <ProFormSelect
                    disabled={props.blockingFiled}
                    label={
                        <p className="FormSupplierComponent__subtitle">
                            Плательщик НДС
                        </p>
                    }
                    name="nds"
                    rules={[validationRules.required]}
                    colProps={{ md: 12, xl: 6 }}
                    options={YES_NO_VALUES}
                />
                <ProFormDependency name={["nds"]}>
                    {({ nds }) => {
                        return (
                            <ProFormSelect
                                disabled={props.blockingFiled}
                                label={
                                    <p className="FormSupplierComponent__subtitle">
                                        Система налогообложения
                                    </p>
                                }
                                name="taxWay"
                                colProps={{ md: 12, xl: 8 }}
                                rules={[validationRules.required]}
                                options={props.taxSystemsResponse?.data.filter(
                                    (t) => {
                                        return (
                                            t.payerVAT === Boolean(nds) ||
                                            t.payerVAT === null
                                        )
                                    }
                                )}
                            />
                        )
                    }}
                </ProFormDependency>
                <ProFormDatePicker
                    disabled={props.blockingFiled}
                    name="companyCreatedDate"
                    fieldProps={{
                        format: DateFormat.toStringDDDot,
                        maxDate: dayjs().endOf("day"),
                    }}
                    label={
                        <p className="FormSupplierComponent__subtitle">
                            Дата создания компании (холдинга)
                        </p>
                    }
                    rules={[validationRules.required]}
                />
                <ProFormText
                    disabled={props.blockingFiled}
                    label={
                        <p className="FormSupplierComponent__subtitle">
                            Юр. адрес (адрес регистрации)
                        </p>
                    }
                    name="jurAddr"
                    placeholder="Индекс, город, улица, дом, корпус или строение, номер офиса или квартиры"
                    rules={[
                        validationRules.required,
                        { validator: validateAddress },
                    ]}
                />
                <ProFormText
                    disabled={props.blockingFiled}
                    label={
                        <p className="FormSupplierComponent__subtitle">
                            Фактическое местонахождение офиса
                        </p>
                    }
                    name="officeAddr"
                    placeholder="Индекс, город, улица, дом, корпус или строение, номер офиса или квартиры"
                    rules={[
                        validationRules.required,
                        { validator: validateAddress },
                    ]}
                />
                <ProFormText
                    disabled={props.blockingFiled}
                    label={
                        <p className="FormSupplierComponent__subtitle">
                            Почтовый адрес
                        </p>
                    }
                    name="postAddr"
                    placeholder="Индекс, город, улица, дом, корпус или строение, номер офиса или квартиры"
                    rules={[
                        validationRules.required,
                        { validator: validateAddress },
                    ]}
                />
                <ProFormText
                    disabled={props.blockingFiled}
                    label={
                        <p className="FormSupplierComponent__subtitle">
                            Сайт и социальные сети компании
                        </p>
                    }
                    name="site"
                    tooltip="Официальный сайт, социальные сети, каналы в мессенджерах компании"
                />

                <ProCard
                    title="Банковские реквизиты"
                    bordered
                    headerBordered
                    style={{
                        marginBlockEnd: 24,
                    }}
                >
                    <ProFormGroup>
                        <ProFormText
                            disabled={props.blockingFiled}
                            label={
                                <p className="FormSupplierComponent__subtitle">
                                    БИК
                                </p>
                            }
                            name="bik"
                            colProps={{ md: 12, xl: 6 }}
                            rules={[
                                validationRules.required,
                                {
                                    validator: (
                                        _: RuleObject,
                                        value: string
                                    ) => {
                                        return validateBik(_, value)
                                    },
                                },
                            ]}
                            fieldProps={{
                                maxLength: 9,
                                onChange: (
                                    e: React.ChangeEvent<HTMLInputElement>
                                ) => {
                                    props.handleBikDataFetch(e.target.value)
                                },
                            }}
                        />
                        <ProFormText
                            fieldProps={{
                                maxLength: 20,
                                suffix: props.loadingInfoBankData ? (
                                    <Spin size="small" />
                                ) : null,
                            }}
                            disabled={
                                props.loadingInfoBankData || props.blockingFiled
                            }
                            label={
                                <p className="FormSupplierComponent__subtitle">
                                    Корреспондентский счет
                                </p>
                            }
                            name="correspondentAccount"
                            colProps={{ md: 12, xl: 6 }}
                            rules={[
                                validationRules.required,
                                {
                                    validator: validateCorrespondentAccount,
                                },
                            ]}
                        />
                        <ProFormText
                            fieldProps={{
                                maxLength: 200,
                                suffix: props.loadingInfoBankData ? (
                                    <Spin size="small" />
                                ) : null,
                            }}
                            disabled={
                                props.loadingInfoBankData || props.blockingFiled
                            }
                            label={
                                <p className="FormSupplierComponent__subtitle">
                                    В банке
                                </p>
                            }
                            name="bank"
                            colProps={{ md: 12, xl: 6 }}
                            rules={[validationRules.required]}
                        />
                        <ProFormText
                            fieldProps={{
                                maxLength: 20,
                            }}
                            disabled={props.blockingFiled}
                            label={
                                <p className="FormSupplierComponent__subtitle">
                                    Основной расчетный счет
                                </p>
                            }
                            name="mainCurrentAccount"
                            colProps={{ md: 12, xl: 6 }}
                            rules={[
                                validationRules.required,
                                {
                                    validator: validateCurrentAccount,
                                },
                            ]}
                        />
                    </ProFormGroup>
                    <ProFormGroup>
                        <ProFormText
                            disabled={props.blockingFiled}
                            label={
                                <p className="FormSupplierComponent__subtitle">
                                    Дополнительный БИК
                                </p>
                            }
                            colProps={{ md: 12, xl: 8 }}
                            name="additionalBik"
                            dependencies={[
                                "additionalCurrentAccount",
                                "additionalBank",
                            ]}
                            rules={[
                                ({ getFieldValue }) => {
                                    return {
                                        validator(
                                            _: RuleObject,
                                            value: string
                                        ) {
                                            return createDependentFieldsValidator(
                                                _,
                                                value,
                                                getFieldValue,
                                                [
                                                    "additionalCurrentAccount",
                                                    "additionalBank",
                                                ],
                                                validateBik
                                            )
                                        },
                                    }
                                },
                            ]}
                            fieldProps={{
                                maxLength: 9,
                                onChange: (
                                    e: React.ChangeEvent<HTMLInputElement>
                                ) => {
                                    props.handleAdditionalBikDataFetch(
                                        e.target.value
                                    )
                                },
                            }}
                        />
                        <ProFormText
                            disabled={
                                props.blockingFiled ||
                                props.loadingAdditionalInfoBankData
                            }
                            fieldProps={{
                                maxLength: 200,
                                suffix: props.loadingAdditionalInfoBankData ? (
                                    <Spin size="small" />
                                ) : null,
                            }}
                            label={
                                <p className="FormSupplierComponent__subtitle">
                                    В банке
                                </p>
                            }
                            colProps={{ md: 12, xl: 8 }}
                            name="additionalBank"
                            dependencies={[
                                "additionalCurrentAccount",
                                "additionalBik",
                            ]}
                            rules={[
                                ({ getFieldValue }) => {
                                    return {
                                        validator(_, value) {
                                            return createDependentFieldsValidator(
                                                _,
                                                value,
                                                getFieldValue,
                                                [
                                                    "additionalCurrentAccount",
                                                    "additionalBik",
                                                ]
                                            )
                                        },
                                    }
                                },
                            ]}
                        />

                        <ProFormText
                            disabled={props.blockingFiled}
                            fieldProps={{
                                maxLength: 20,
                            }}
                            label={
                                <p className="FormSupplierComponent__subtitle">
                                    Дополнительный расчетный счет
                                </p>
                            }
                            colProps={{ md: 12, xl: 8 }}
                            name="additionalCurrentAccount"
                            dependencies={["additionalBank", "additionalBik"]}
                            rules={[
                                ({ getFieldValue }) => {
                                    return {
                                        validator(
                                            _: RuleObject,
                                            value: string
                                        ) {
                                            return createDependentFieldsValidator(
                                                _,
                                                value,
                                                getFieldValue,
                                                [
                                                    "additionalBank",
                                                    "additionalBik",
                                                ],
                                                validateCurrentAccount
                                            )
                                        },
                                    }
                                },
                            ]}
                        />
                    </ProFormGroup>
                </ProCard>
                <ProCard
                    title="Руководители организации"
                    bordered
                    headerBordered
                    style={{
                        marginBlockEnd: 24,
                    }}
                >
                    <ProFormGroup>
                        <ProFormText
                            disabled={props.blockingFiled}
                            label={
                                <p className="FormSupplierComponent__subtitle">
                                    Должность
                                </p>
                            }
                            colProps={{ md: 10, xl: 6 }}
                            name="positionManager"
                            rules={[
                                validationRules.required,
                                {
                                    validator: validateOnlyRussianLetter,
                                },
                            ]}
                        />
                        <ProFormText
                            disabled={props.blockingFiled}
                            label={
                                <p className="FormSupplierComponent__subtitle">
                                    ФИО (полностью)
                                </p>
                            }
                            colProps={{ md: 13, xl: 9 }}
                            name="fioManager"
                            rules={[
                                validationRules.required,
                                {
                                    validator: validateOnlyRussianLetter,
                                },
                            ]}
                        />
                        <ProFormText
                            disabled={props.blockingFiled}
                            label={
                                <p className="FormSupplierComponent__subtitle">
                                    Действует на основании
                                </p>
                            }
                            colProps={{ md: 13, xl: 9 }}
                            name="documentManager"
                            rules={[validationRules.required]}
                        />
                    </ProFormGroup>
                    <ProFormGroup>
                        <ProFormSelect
                            disabled={props.blockingFiled}
                            label={
                                <p className="FormSupplierComponent__subtitle">
                                    Без номера
                                </p>
                            }
                            name="documentManagerNoNumber"
                            dependencies={[
                                "positionManager",
                                "fioManager",
                                "documentManager",
                            ]}
                            colProps={{ md: 9, xl: 6 }}
                            rules={[validationRules.required]}
                            fieldProps={{
                                onChange: (v) => {
                                    props.handleNoNumberChange(v)
                                },
                            }}
                            options={YES_NO_VALUES}
                        />

                        <ProFormDependency name={["documentManagerNoNumber"]}>
                            {({ documentManagerNoNumber }) => {
                                return documentManagerNoNumber === 0 ? (
                                    <>
                                        <ProFormText
                                            disabled={props.blockingFiled}
                                            label={
                                                <p className="FormSupplierComponent__subtitle">
                                                    Номер
                                                </p>
                                            }
                                            colProps={{ md: 9, xl: 6 }}
                                            dependencies={[
                                                "positionManager",
                                                "fioManager",
                                                "documentManager",
                                                "dateBegin",
                                            ]}
                                            rules={[
                                                ({ getFieldValue }) => {
                                                    return {
                                                        validator(_, value) {
                                                            const positionManager =
                                                                getFieldValue(
                                                                    "positionManager"
                                                                )
                                                            const fioManager =
                                                                getFieldValue(
                                                                    "fioManager"
                                                                )
                                                            const documentManager =
                                                                getFieldValue(
                                                                    "documentManager"
                                                                )
                                                            const documentManagerNoNumberVal =
                                                                getFieldValue(
                                                                    "documentManagerNoNumber"
                                                                )

                                                            if (
                                                                props.blockingFiled
                                                            ) {
                                                                return Promise.resolve()
                                                            }

                                                            if (
                                                                (!value &&
                                                                    positionManager) ||
                                                                (!value &&
                                                                    fioManager) ||
                                                                (!value &&
                                                                    documentManager) ||
                                                                (!value &&
                                                                    documentManagerNoNumberVal &&
                                                                    documentManagerNoNumberVal ===
                                                                        0)
                                                            ) {
                                                                return Promise.reject(
                                                                    new Error(
                                                                        "Обязателен при заполнении других полей"
                                                                    )
                                                                )
                                                            }
                                                            return Promise.resolve()
                                                        },
                                                    }
                                                },
                                            ]}
                                            name="documentManagerNumber"
                                        />

                                        <ProFormDatePicker
                                            disabled={props.blockingFiled}
                                            label={
                                                <p className="FormSupplierComponent__subtitle">
                                                    от
                                                </p>
                                            }
                                            name="dateBegin"
                                            colProps={{ md: 9, xl: 9 }}
                                            fieldProps={{
                                                format: DateFormat.toStringDDDot,
                                                maxDate: dayjs(),
                                            }}
                                            dependencies={[
                                                "positionManager",
                                                "fioManager",
                                                "documentManager",
                                                "documentManagerNumber",
                                            ]}
                                            rules={[
                                                ({ getFieldValue }: any) => {
                                                    return {
                                                        validator(
                                                            _: RuleObject,
                                                            value: any
                                                        ) {
                                                            const positionManager =
                                                                getFieldValue(
                                                                    "positionManager"
                                                                )
                                                            const fioManager =
                                                                getFieldValue(
                                                                    "fioManager"
                                                                )
                                                            const documentManager =
                                                                getFieldValue(
                                                                    "documentManager"
                                                                )
                                                            const documentManagerNumber =
                                                                getFieldValue(
                                                                    "documentManagerNumber"
                                                                )

                                                            if (
                                                                props.blockingFiled
                                                            ) {
                                                                return Promise.resolve()
                                                            }

                                                            if (
                                                                (!value &&
                                                                    positionManager) ||
                                                                (!value &&
                                                                    fioManager) ||
                                                                (!value &&
                                                                    documentManager) ||
                                                                (!value &&
                                                                    documentManagerNumber &&
                                                                    documentManagerNumber !==
                                                                        NO_NUMBER)
                                                            ) {
                                                                return Promise.reject(
                                                                    new Error(
                                                                        "Обязателен при заполнении других полей"
                                                                    )
                                                                )
                                                            }
                                                            return Promise.resolve()
                                                        },
                                                    }
                                                },
                                            ]}
                                        />
                                    </>
                                ) : null
                            }}
                        </ProFormDependency>
                    </ProFormGroup>
                    <ProFormText
                        disabled={props.blockingFiled}
                        label={
                            <p className="FormSupplierComponent__subtitle">
                                ФИО Главного бухгалтера (полностью)
                            </p>
                        }
                        name="fioChiefAccountant"
                        rules={[
                            validationRules.required,
                            {
                                validator: validateOnlyRussianLetter,
                            },
                        ]}
                    />
                    <p className="FormSupplierComponent__subtitle FormSupplierComponent__subtitle_italic">
                        Лицо уполномоченное на подписание договоров (заполняется
                        в случае если подписывать Договор будет не Руководитель
                        организации):
                    </p>
                    <ProFormGroup>
                        <ProFormText
                            disabled={props.blockingFiled}
                            label={
                                <p className="FormSupplierComponent__subtitle">
                                    Должность
                                </p>
                            }
                            colProps={{ md: 18, xl: 12 }}
                            dependencies={[
                                "fioViceManager",
                                "documentViceManager",
                                "documentViceManagerNoNumber",
                                "documentViceManagerNumber",
                                "dateBeginDover",
                            ]}
                            rules={[
                                {
                                    validator: validateOnlyRussianLetter,
                                },
                                ({ getFieldValue }) => {
                                    return {
                                        validator(_, value) {
                                            const fioViceManager =
                                                getFieldValue("fioViceManager")
                                            const documentViceManager =
                                                getFieldValue(
                                                    "documentViceManager"
                                                )
                                            const documentViceManagerNumber =
                                                getFieldValue(
                                                    "documentViceManagerNumber"
                                                )
                                            const dateBeginDover =
                                                getFieldValue("dateBeginDover")
                                            if (
                                                (!value && fioViceManager) ||
                                                (!value &&
                                                    documentViceManager) ||
                                                (!value &&
                                                    documentViceManagerNumber &&
                                                    documentViceManagerNumber !==
                                                        NO_NUMBER) ||
                                                (!value && dateBeginDover)
                                            ) {
                                                return Promise.reject(
                                                    new Error(
                                                        "Обязателен при заполнении других полей"
                                                    )
                                                )
                                            }
                                            return Promise.resolve()
                                        },
                                    }
                                },
                            ]}
                            name="positionViceManager"
                        />
                        <ProFormText
                            disabled={props.blockingFiled}
                            label={
                                <p className="FormSupplierComponent__subtitle">
                                    ФИО (полностью)
                                </p>
                            }
                            colProps={{ md: 18, xl: 12 }}
                            dependencies={[
                                "positionViceManager",
                                "documentViceManager",
                                "documentViceManagerNoNumber",
                                "documentViceManagerNumber",
                                "dateBeginDover",
                            ]}
                            rules={[
                                {
                                    validator: validateOnlyRussianLetter,
                                },
                                ({ getFieldValue }) => {
                                    return {
                                        validator(_, value) {
                                            const positionViceManager =
                                                getFieldValue(
                                                    "positionViceManager"
                                                )
                                            const documentViceManager =
                                                getFieldValue(
                                                    "documentViceManager"
                                                )
                                            const documentViceManagerNumber =
                                                getFieldValue(
                                                    "documentViceManagerNumber"
                                                )
                                            const dateBeginDover =
                                                getFieldValue("dateBeginDover")
                                            if (
                                                (!value &&
                                                    positionViceManager) ||
                                                (!value &&
                                                    documentViceManager) ||
                                                (!value &&
                                                    documentViceManagerNumber &&
                                                    documentViceManagerNumber !==
                                                        NO_NUMBER) ||
                                                (!value && dateBeginDover)
                                            ) {
                                                return Promise.reject(
                                                    new Error(
                                                        "Обязателен при заполнении других полей"
                                                    )
                                                )
                                            }
                                            return Promise.resolve()
                                        },
                                    }
                                },
                            ]}
                            name="fioViceManager"
                        />
                    </ProFormGroup>
                    <ProFormGroup>
                        <ProFormText
                            disabled={props.blockingFiled}
                            label={
                                <p className="FormSupplierComponent__subtitle">
                                    Действует на основании
                                </p>
                            }
                            colProps={{ md: 9, xl: 6 }}
                            dependencies={[
                                "positionViceManager",
                                "fioViceManager",
                                "documentViceManagerNoNumber",
                                "documentViceManagerNumber",
                                "dateBeginDover",
                            ]}
                            rules={[
                                ({ getFieldValue }) => {
                                    return {
                                        validator(_, value) {
                                            const positionViceManager =
                                                getFieldValue(
                                                    "positionViceManager"
                                                )
                                            const fioViceManager =
                                                getFieldValue("fioViceManager")
                                            const documentViceManagerNumber =
                                                getFieldValue(
                                                    "documentViceManagerNumber"
                                                )
                                            const dateBeginDover =
                                                getFieldValue("dateBeginDover")
                                            if (
                                                (!value &&
                                                    positionViceManager) ||
                                                (!value && fioViceManager) ||
                                                (!value &&
                                                    documentViceManagerNumber &&
                                                    documentViceManagerNumber !==
                                                        NO_NUMBER) ||
                                                (!value && dateBeginDover)
                                            ) {
                                                return Promise.reject(
                                                    new Error(
                                                        "Обязателен при заполнении других полей"
                                                    )
                                                )
                                            }
                                            return Promise.resolve()
                                        },
                                    }
                                },
                            ]}
                            name="documentViceManager"
                        />
                        <ProFormSelect
                            disabled={props.blockingFiled}
                            label={
                                <p className="FormSupplierComponent__subtitle">
                                    Без номера
                                </p>
                            }
                            name="documentViceManagerNoNumber"
                            dependencies={[
                                "positionViceManager",
                                "fioViceManager",
                                "documentViceManager",
                            ]}
                            colProps={{ md: 9, xl: 6 }}
                            rules={[
                                ({ getFieldValue }) => {
                                    return {
                                        validator(_, value) {
                                            const positionViceManager =
                                                getFieldValue(
                                                    "positionViceManager"
                                                )
                                            const fioViceManager =
                                                getFieldValue("fioViceManager")
                                            const documentViceManager =
                                                getFieldValue(
                                                    "documentViceManager"
                                                )
                                            const documentViceManagerNumber =
                                                getFieldValue(
                                                    "documentViceManagerNumber"
                                                )
                                            const dateBeginDover =
                                                getFieldValue("dateBeginDover")
                                            const valueSelected =
                                                value === 1 || value === 0
                                            if (
                                                (!valueSelected &&
                                                    positionViceManager) ||
                                                (!valueSelected &&
                                                    fioViceManager) ||
                                                (!valueSelected &&
                                                    documentViceManager) ||
                                                (!valueSelected &&
                                                    documentViceManagerNumber &&
                                                    documentViceManagerNumber !==
                                                        NO_NUMBER) ||
                                                (!valueSelected &&
                                                    dateBeginDover)
                                            ) {
                                                return Promise.reject(
                                                    new Error(
                                                        "Обязателен при заполнении других полей"
                                                    )
                                                )
                                            }
                                            return Promise.resolve()
                                        },
                                    }
                                },
                            ]}
                            fieldProps={{
                                onChange: (v) => {
                                    props.handleViceNoNumberChange(v)
                                },
                            }}
                            options={YES_NO_VALUES}
                        />

                        <ProFormDependency
                            name={["documentViceManagerNoNumber"]}
                        >
                            {({ documentViceManagerNoNumber }) => {
                                return documentViceManagerNoNumber === 0 ? (
                                    <>
                                        <ProFormText
                                            disabled={props.blockingFiled}
                                            label={
                                                <p className="FormSupplierComponent__subtitle">
                                                    Номер
                                                </p>
                                            }
                                            colProps={{ md: 9, xl: 6 }}
                                            dependencies={[
                                                "positionViceManager",
                                                "fioViceManager",
                                                "documentViceManager",
                                                "dateBeginDover",
                                            ]}
                                            rules={[
                                                ({ getFieldValue }) => {
                                                    return {
                                                        validator(_, value) {
                                                            const positionViceManager =
                                                                getFieldValue(
                                                                    "positionViceManager"
                                                                )
                                                            const fioViceManager =
                                                                getFieldValue(
                                                                    "fioViceManager"
                                                                )
                                                            const documentViceManager =
                                                                getFieldValue(
                                                                    "documentViceManager"
                                                                )
                                                            const dateBeginDover =
                                                                getFieldValue(
                                                                    "dateBeginDover"
                                                                )

                                                            if (
                                                                props.blockingFiled
                                                            ) {
                                                                return Promise.resolve()
                                                            }

                                                            if (
                                                                (!value &&
                                                                    positionViceManager) ||
                                                                (!value &&
                                                                    fioViceManager) ||
                                                                (!value &&
                                                                    documentViceManager) ||
                                                                (!value &&
                                                                    dateBeginDover)
                                                            ) {
                                                                return Promise.reject(
                                                                    new Error(
                                                                        "Обязателен при заполнении других полей"
                                                                    )
                                                                )
                                                            }
                                                            return Promise.resolve()
                                                        },
                                                    }
                                                },
                                            ]}
                                            name="documentViceManagerNumber"
                                        />
                                        <ProFormDatePicker
                                            disabled={props.blockingFiled}
                                            label={
                                                <p className="FormSupplierComponent__subtitle">
                                                    от
                                                </p>
                                            }
                                            name="dateBeginDover"
                                            colProps={{ md: 9, xl: 6 }}
                                            fieldProps={{
                                                format: DateFormat.toStringDDDot,
                                                maxDate: dayjs(),
                                            }}
                                            dependencies={[
                                                "positionViceManager",
                                                "fioViceManager",
                                                "documentViceManager",
                                                "documentViceManagerNumber",
                                            ]}
                                            rules={[
                                                ({ getFieldValue }: any) => {
                                                    return {
                                                        validator(
                                                            _: RuleObject,
                                                            value: any
                                                        ) {
                                                            const positionViceManager =
                                                                getFieldValue(
                                                                    "positionViceManager"
                                                                )
                                                            const fioViceManager =
                                                                getFieldValue(
                                                                    "fioViceManager"
                                                                )
                                                            const documentViceManager =
                                                                getFieldValue(
                                                                    "documentViceManager"
                                                                )
                                                            const documentViceManagerNumber =
                                                                getFieldValue(
                                                                    "documentViceManagerNumber"
                                                                )

                                                            if (
                                                                props.blockingFiled
                                                            ) {
                                                                return Promise.resolve()
                                                            }

                                                            if (
                                                                (!value &&
                                                                    positionViceManager) ||
                                                                (!value &&
                                                                    fioViceManager) ||
                                                                (!value &&
                                                                    documentViceManager) ||
                                                                (!value &&
                                                                    documentViceManagerNumber &&
                                                                    documentViceManagerNumber !==
                                                                        NO_NUMBER)
                                                            ) {
                                                                return Promise.reject(
                                                                    new Error(
                                                                        "Обязателен при заполнении других полей"
                                                                    )
                                                                )
                                                            }
                                                            return Promise.resolve()
                                                        },
                                                    }
                                                },
                                            ]}
                                        />
                                    </>
                                ) : null
                            }}
                        </ProFormDependency>
                    </ProFormGroup>
                    <ProFormList
                        name="employees"
                        creatorButtonProps={false}
                        deleteIconProps={false}
                        copyIconProps={false}
                    >
                        {(f, index) => {
                            const employee =
                                props.contactListResponse?.data[index]
                            const isGroupRequired = employee?.required

                            return (
                                <div>
                                    <ProFormGroup size="small">
                                        <ProFormText name="code" hidden />

                                        <ProFormText
                                            disabled={props.blockingFiled}
                                            label={
                                                <p className="FormSupplierComponent__subtitle">
                                                    Роль
                                                </p>
                                            }
                                            colProps={{ md: 3 }}
                                            name="post"
                                            style={{
                                                margin: "0px",
                                            }}
                                            readonly
                                        >
                                            <p className="FormSupplierComponent__subtitle">
                                                {employee?.value}
                                                <span
                                                    style={{
                                                        color: "red",
                                                    }}
                                                >{`${
                                                    isGroupRequired ? "*" : ""
                                                }`}</span>
                                            </p>
                                        </ProFormText>
                                        <ProFormText
                                            disabled={props.blockingFiled}
                                            label={
                                                <p className="FormSupplierComponent__subtitle">
                                                    Должность
                                                </p>
                                            }
                                            colProps={{
                                                flex: "auto",
                                            }}
                                            name="job"
                                            dependencies={[
                                                ["employees", index, "fio"],
                                                ["employees", index, "phone"],
                                                ["employees", index, "email"],
                                            ]}
                                            rules={[
                                                {
                                                    required: isGroupRequired,
                                                    message:
                                                        "Поле обязательно для заполнения",
                                                },
                                                {
                                                    validator:
                                                        validateOnlyRussianLetter,
                                                },
                                                ({ getFieldValue }) => {
                                                    return {
                                                        validator(_, value) {
                                                            if (
                                                                !isGroupRequired
                                                            ) {
                                                                const fio =
                                                                    getFieldValue(
                                                                        [
                                                                            "employees",
                                                                            index,
                                                                            "fio",
                                                                        ]
                                                                    )
                                                                const phone =
                                                                    getFieldValue(
                                                                        [
                                                                            "employees",
                                                                            index,
                                                                            "phone",
                                                                        ]
                                                                    )
                                                                const email =
                                                                    getFieldValue(
                                                                        [
                                                                            "employees",
                                                                            index,
                                                                            "email",
                                                                        ]
                                                                    )
                                                                if (
                                                                    !value &&
                                                                    !fio &&
                                                                    !phone &&
                                                                    !email
                                                                ) {
                                                                    return Promise.resolve()
                                                                }
                                                                if (
                                                                    (!value &&
                                                                        fio) ||
                                                                    (!value &&
                                                                        phone) ||
                                                                    (!value &&
                                                                        email)
                                                                ) {
                                                                    return Promise.reject(
                                                                        new Error(
                                                                            "Обязателен при заполнении других полей"
                                                                        )
                                                                    )
                                                                }
                                                            }

                                                            return Promise.resolve()
                                                        },
                                                    }
                                                },
                                            ]}
                                        />
                                        <ProFormText
                                            disabled={props.blockingFiled}
                                            label={
                                                <p className="FormSupplierComponent__subtitle">
                                                    ФИО
                                                </p>
                                            }
                                            colProps={{
                                                flex: "auto",
                                            }}
                                            name="fio"
                                            dependencies={[
                                                ["employees", index, "job"],
                                                ["employees", index, "phone"],
                                                ["employees", index, "email"],
                                            ]}
                                            rules={[
                                                {
                                                    required: isGroupRequired,
                                                    message:
                                                        "Поле обязательно для заполнения",
                                                },
                                                {
                                                    validator:
                                                        validateOnlyRussianLetter,
                                                },
                                                ({ getFieldValue }) => {
                                                    return {
                                                        validator(_, value) {
                                                            if (
                                                                !isGroupRequired
                                                            ) {
                                                                const job =
                                                                    getFieldValue(
                                                                        [
                                                                            "employees",
                                                                            index,
                                                                            "job",
                                                                        ]
                                                                    )
                                                                const phone =
                                                                    getFieldValue(
                                                                        [
                                                                            "employees",
                                                                            index,
                                                                            "phone",
                                                                        ]
                                                                    )
                                                                const email =
                                                                    getFieldValue(
                                                                        [
                                                                            "employees",
                                                                            index,
                                                                            "email",
                                                                        ]
                                                                    )
                                                                if (
                                                                    !value &&
                                                                    !job &&
                                                                    !phone &&
                                                                    !email
                                                                ) {
                                                                    return Promise.resolve()
                                                                }
                                                                if (
                                                                    (!value &&
                                                                        job) ||
                                                                    (!value &&
                                                                        phone) ||
                                                                    (!value &&
                                                                        email)
                                                                ) {
                                                                    return Promise.reject(
                                                                        new Error(
                                                                            "Обязателен при заполнении других полей"
                                                                        )
                                                                    )
                                                                }
                                                            }

                                                            return Promise.resolve()
                                                        },
                                                    }
                                                },
                                            ]}
                                        />
                                        <ProFormText
                                            disabled={props.blockingFiled}
                                            label={
                                                <p className="FormSupplierComponent__subtitle">
                                                    Телефон
                                                </p>
                                            }
                                            colProps={{
                                                flex: "auto",
                                            }}
                                            name="phone"
                                            dependencies={[
                                                ["employees", index, "job"],
                                                ["employees", index, "fio"],
                                                ["employees", index, "email"],
                                            ]}
                                            rules={[
                                                {
                                                    required: isGroupRequired,
                                                    message:
                                                        "Поле обязательно для заполнения",
                                                },
                                                {
                                                    validator:
                                                        validatePhoneNumber,
                                                },
                                                ({ getFieldValue }) => {
                                                    return {
                                                        validator(_, value) {
                                                            if (
                                                                !isGroupRequired
                                                            ) {
                                                                const job =
                                                                    getFieldValue(
                                                                        [
                                                                            "employees",
                                                                            index,
                                                                            "job",
                                                                        ]
                                                                    )
                                                                const fio =
                                                                    getFieldValue(
                                                                        [
                                                                            "employees",
                                                                            index,
                                                                            "fio",
                                                                        ]
                                                                    )
                                                                const email =
                                                                    getFieldValue(
                                                                        [
                                                                            "employees",
                                                                            index,
                                                                            "email",
                                                                        ]
                                                                    )
                                                                if (
                                                                    !value &&
                                                                    !job &&
                                                                    !fio &&
                                                                    !email
                                                                ) {
                                                                    return Promise.resolve()
                                                                }
                                                                if (
                                                                    (!value &&
                                                                        job) ||
                                                                    (!value &&
                                                                        fio) ||
                                                                    (!value &&
                                                                        email)
                                                                ) {
                                                                    return Promise.reject(
                                                                        new Error(
                                                                            "Обязателен при заполнении других полей"
                                                                        )
                                                                    )
                                                                }
                                                            }

                                                            return Promise.resolve()
                                                        },
                                                    }
                                                },
                                            ]}
                                        />
                                        <ProFormText
                                            disabled={props.blockingFiled}
                                            label={
                                                <p className="FormSupplierComponent__subtitle">
                                                    Эл.адрес
                                                </p>
                                            }
                                            colProps={{
                                                flex: "auto",
                                            }}
                                            name="email"
                                            dependencies={[
                                                ["employees", index, "job"],
                                                ["employees", index, "fio"],
                                                ["employees", index, "phone"],
                                            ]}
                                            rules={[
                                                {
                                                    required: isGroupRequired,
                                                    message:
                                                        "Поле обязательно для заполнения",
                                                },
                                                {
                                                    type: "email",
                                                    message:
                                                        "Пожалуйста, введите корректный E-mail!",
                                                },
                                                ({ getFieldValue }) => {
                                                    return {
                                                        validator(_, value) {
                                                            if (
                                                                !isGroupRequired
                                                            ) {
                                                                const job =
                                                                    getFieldValue(
                                                                        [
                                                                            "employees",
                                                                            index,
                                                                            "job",
                                                                        ]
                                                                    )
                                                                const phone =
                                                                    getFieldValue(
                                                                        [
                                                                            "employees",
                                                                            index,
                                                                            "phone",
                                                                        ]
                                                                    )
                                                                const fio =
                                                                    getFieldValue(
                                                                        [
                                                                            "employees",
                                                                            index,
                                                                            "fio",
                                                                        ]
                                                                    )
                                                                if (
                                                                    !value &&
                                                                    !job &&
                                                                    !phone &&
                                                                    !fio
                                                                ) {
                                                                    return Promise.resolve()
                                                                }
                                                                if (
                                                                    (!value &&
                                                                        job) ||
                                                                    (!value &&
                                                                        phone) ||
                                                                    (!value &&
                                                                        fio)
                                                                ) {
                                                                    return Promise.reject(
                                                                        new Error(
                                                                            "Обязателен при заполнении других полей"
                                                                        )
                                                                    )
                                                                }
                                                            }

                                                            return Promise.resolve()
                                                        },
                                                    }
                                                },
                                            ]}
                                        />
                                    </ProFormGroup>
                                </div>
                            )
                        }}
                    </ProFormList>
                </ProCard>

                <ProCard
                    title="Алкогольная лицензия"
                    bordered
                    headerBordered
                    style={{
                        marginBlockEnd: 24,
                    }}
                >
                    <ProFormSelect
                        disabled={props.blockingFiled}
                        label={
                            <p className="FormSupplierComponent__subtitle">
                                Наличие алкогольной лицензии
                            </p>
                        }
                        name="alcoIs"
                        rules={[validationRules.required]}
                        colProps={{ md: 12, xl: 8 }}
                        options={YES_NO_VALUES}
                    />
                    <ProFormDependency name={["alcoIs"]}>
                        {({ alcoIs }) => {
                            props.setIsAlco(alcoIs)
                            return alcoIs ? (
                                <>
                                    <ProFormGroup>
                                        <ProFormText
                                            disabled={props.blockingFiled}
                                            label={
                                                <p className="FormSupplierComponent__subtitle">
                                                    Серия
                                                </p>
                                            }
                                            name="alcoLicensingSeries"
                                            colProps={{
                                                md: 12,
                                                xl: 8,
                                            }}
                                            rules={[
                                                {
                                                    ...validationRules.required,
                                                    max: 8,
                                                },
                                            ]}
                                        />

                                        <ProFormText
                                            disabled={props.blockingFiled}
                                            label={
                                                <p className="FormSupplierComponent__subtitle">
                                                    Номер
                                                </p>
                                            }
                                            name="alcoLicensingNumber"
                                            colProps={{
                                                md: 12,
                                                xl: 8,
                                            }}
                                            rules={[
                                                {
                                                    ...validationRules.required,
                                                    max: 12,
                                                },
                                            ]}
                                        />
                                    </ProFormGroup>
                                    <ProFormGroup>
                                        <ProFormText
                                            disabled={props.blockingFiled}
                                            label={
                                                <p className="FormSupplierComponent__subtitle">
                                                    Лицензионный орган
                                                </p>
                                            }
                                            name="alcoLicensingAuth"
                                            colProps={{
                                                md: 18,
                                                xl: 12,
                                            }}
                                            rules={[validationRules.required]}
                                        />
                                        <ProFormDateRangePicker
                                            disabled={props.blockingFiled}
                                            label={
                                                <p className="FormSupplierComponent__subtitle">
                                                    Период действия
                                                </p>
                                            }
                                            fieldProps={{
                                                format: DateFormat.toStringDDDot,
                                            }}
                                            name="alcoDateRange"
                                            colProps={{
                                                md: 18,
                                                xl: 12,
                                            }}
                                            rules={[validationRules.required]}
                                        />
                                    </ProFormGroup>
                                    <p className="FormSupplierComponent__subtitle FormSupplierComponent__subtitle_italic">
                                        Обособленные подразделения (Перечислить
                                        обособленные подразделения, указанные в
                                        лицензии на продажу алкогольной
                                        продукции)
                                    </p>
                                    <ProFormList
                                        name="alcoTable"
                                        min={1}
                                        creatorButtonProps={
                                            props.blockingFiled
                                                ? false
                                                : {
                                                      creatorButtonText:
                                                          "Добавить строку",
                                                  }
                                        }
                                        deleteIconProps={
                                            props.blockingFiled
                                                ? false
                                                : {
                                                      tooltipText:
                                                          "Удалить строку",
                                                  }
                                        }
                                        copyIconProps={
                                            props.blockingFiled
                                                ? false
                                                : {
                                                      tooltipText:
                                                          "Копировать строку",
                                                  }
                                        }

                                        // copyIconProps={false}
                                    >
                                        <ProFormGroup>
                                            <ProFormText
                                                disabled={props.blockingFiled}
                                                label={
                                                    <p className="FormSupplierComponent__subtitle">
                                                        Адрес
                                                    </p>
                                                }
                                                colProps={{
                                                    md: 16,
                                                    xl: 12,
                                                }}
                                                placeholder="Индекс, город, улица, дом, корпус или строение, номер офиса или квартиры"
                                                name="adr"
                                                rules={[
                                                    validationRules.required,
                                                ]}
                                            />
                                            <ProFormText
                                                disabled={props.blockingFiled}
                                                label={
                                                    <p className="FormSupplierComponent__subtitle">
                                                        КПП ОП
                                                    </p>
                                                }
                                                colProps={{
                                                    md: 10,
                                                    xl: 6,
                                                }}
                                                placeholder="_ _ _ _ _ _ _ _ _ (9 цифр)"
                                                name="kpp"
                                                rules={[
                                                    {
                                                        ...validationRules.required,
                                                        max: 9,
                                                    },
                                                ]}
                                            />
                                            <ProFormText
                                                disabled={props.blockingFiled}
                                                label={
                                                    <p className="FormSupplierComponent__subtitle">
                                                        Площадь
                                                    </p>
                                                }
                                                colProps={{
                                                    md: 10,
                                                    xl: 6,
                                                }}
                                                placeholder="Например, 10,1 кв.м."
                                                name="square"
                                                rules={[
                                                    validationRules.required,
                                                ]}
                                            />
                                        </ProFormGroup>
                                    </ProFormList>
                                </>
                            ) : (
                                // eslint-disable-next-line react/jsx-no-useless-fragment
                                <></>
                            )
                        }}
                    </ProFormDependency>
                </ProCard>

                <ProCard
                    title="Группы товаров"
                    bordered
                    headerBordered
                    style={{
                        marginBlockEnd: 24,
                    }}
                >
                    <ProFormList
                        name="waresGroups"
                        min={1}
                        creatorButtonProps={
                            props.blockingFiled
                                ? false
                                : {
                                      creatorButtonText: "Добавить строку",
                                  }
                        }
                        deleteIconProps={
                            props.blockingFiled
                                ? false
                                : {
                                      tooltipText: "Удалить строку",
                                  }
                        }
                        copyIconProps={false}
                        rules={[
                            {
                                validator: async (_, waresGroups) => {
                                    const hasPriority = waresGroups?.some(
                                        (item: any) => {
                                            return item.priority === true
                                        }
                                    )
                                    if (!hasPriority) {
                                        throw new Error(
                                            "Необходимо выбрать одну группу товаров как приоритетную"
                                        )
                                    }
                                },
                            },
                        ]}
                    >
                        {(f, index) => {
                            return (
                                <ProFormGroup size="small">
                                    <ProFormSelect
                                        disabled={props.blockingFiled}
                                        label={
                                            <p className="FormSupplierComponent__subtitle">
                                                Направление
                                            </p>
                                        }
                                        colProps={{ flex: "auto" }}
                                        name="waresFood"
                                        rules={[validationRules.required]}
                                        options={
                                            props.waresGroupsResponse?.waresType
                                        }
                                        onChange={() => {
                                            return props.handleWaresFoodChange(
                                                index
                                            )
                                        }}
                                    />
                                    <ProFormDependency name={["waresFood"]}>
                                        {(depValues) => {
                                            return (
                                                <ProFormSelect
                                                    disabled={
                                                        props.blockingFiled
                                                    }
                                                    label={
                                                        <p className="FormSupplierComponent__subtitle">
                                                            Группа
                                                        </p>
                                                    }
                                                    colProps={{
                                                        flex: "auto",
                                                    }}
                                                    name="groupType"
                                                    rules={[
                                                        validationRules.required,
                                                    ]}
                                                    options={getWaresGroupUniqueData(
                                                        props.waresGroupsResponse?.data.filter(
                                                            (d) => {
                                                                return (
                                                                    d.waresType ===
                                                                    depValues.waresFood
                                                                )
                                                            }
                                                        ),
                                                        "groupTypeId",
                                                        "groupTypeName"
                                                    )}
                                                    onChange={() => {
                                                        return props.handleWaresGroupChange(
                                                            index
                                                        )
                                                    }}
                                                />
                                            )
                                        }}
                                    </ProFormDependency>
                                    <ProFormDependency
                                        name={["waresFood", "groupType"]}
                                    >
                                        {({ waresFood, groupType }) => {
                                            return (
                                                <ProFormSelect
                                                    disabled={
                                                        props.blockingFiled
                                                    }
                                                    label={
                                                        <p className="FormSupplierComponent__subtitle">
                                                            Сегменты
                                                        </p>
                                                    }
                                                    colProps={{
                                                        flex: "auto",
                                                    }}
                                                    name="segmentType"
                                                    onChange={() => {
                                                        return props.handleSegmentsChange(
                                                            index
                                                        )
                                                    }}
                                                    options={props.optionsDisabledAlco(
                                                        props.waresGroupsResponse?.data
                                                            .filter((d) => {
                                                                return (
                                                                    d.waresType ===
                                                                        waresFood &&
                                                                    d.groupTypeId ===
                                                                        groupType
                                                                )
                                                            })
                                                            .map((d) => {
                                                                return {
                                                                    value: d.groupId,
                                                                    label: d.groupName,
                                                                    // groupCode:
                                                                    //     d.groupCode,
                                                                }
                                                            }),
                                                        props.isAlco
                                                    )}
                                                    rules={[
                                                        validationRules.required,
                                                    ]}
                                                />
                                            )
                                        }}
                                    </ProFormDependency>
                                    <ProFormCheckbox
                                        disabled={props.blockingFiled}
                                        label={
                                            <p className="FormSupplierComponent__subtitle">
                                                Приоритетный
                                            </p>
                                        }
                                        name={["priority"]}
                                        rules={[
                                            {
                                                required:
                                                    props.requiredPriority,
                                                message:
                                                    "Необходимо выбрать одну группу товаров как приоритетную",
                                            },
                                        ]}
                                        colProps={{ flex: "auto" }}
                                        fieldProps={{
                                            onChange: (e) => {
                                                return props.handlePriorityChange(
                                                    e,
                                                    index
                                                )
                                            },
                                        }}
                                        tooltip="Приоритетная группа в коммерческом предложении. По ней будет определяться основной согласователь КП"
                                    />

                                    <ProFormText
                                        disabled={props.blockingFiled}
                                        label={
                                            <p className="FormSupplierComponent__subtitle">
                                                Торговые марки
                                            </p>
                                        }
                                        colProps={{ flex: "auto" }}
                                        name="brands"
                                    />
                                    <ProFormSelect
                                        disabled={props.blockingFiled}
                                        label={
                                            <p className="FormSupplierComponent__subtitle">
                                                Статус в отношении категории или
                                                ТМ
                                            </p>
                                        }
                                        colProps={{ flex: "auto" }}
                                        name="status"
                                        rules={[validationRules.required]}
                                        options={
                                            props.organizationStatusTMResponse
                                                ?.data
                                                ? props
                                                      .organizationStatusTMResponse
                                                      ?.data
                                                : []
                                        }
                                    />
                                </ProFormGroup>
                            )
                        }}
                    </ProFormList>
                </ProCard>
                <ProFormDependency name={["waresGroups"]}>
                    {({ waresGroups }) => {
                        let mercury
                        if (waresGroups.length) {
                            // eslint-disable-next-line no-restricted-syntax
                            for (const w of waresGroups) {
                                if (w.segmentType) {
                                    mercury =
                                        props.waresGroupsResponse?.data.find(
                                            (d) => {
                                                return (
                                                    d.groupId === w.segmentType
                                                )
                                            }
                                        )?.mercury
                                    if (mercury) break
                                }
                            }
                        }
                        return mercury ? (
                            <ProFormText
                                disabled={props.blockingFiled}
                                //   label={
                                //       <Space>
                                //           GUID (хозяйствующего субъекта, а
                                //           не площадки) поставщика в базе
                                //           Меркурий (обязателен для некоторых
                                //           групп товаров)
                                //           <Link
                                //               href={
                                //                   'https://cerberus.vetrf.ru/cerberus/hs/'
                                //               }
                                //               target="_blank"
                                //           >
                                //               Цербер
                                //           </Link>
                                //       </Space>
                                //   }
                                label={
                                    <p className="FormSupplierComponent__subtitle">
                                        GUID (хозяйствующего субъекта, а не
                                        площадки) поставщика в базе Меркурий
                                        (обязателен для некоторых групп товаров)
                                        <Link
                                            href="https://cerberus.vetrf.ru/cerberus/hs/"
                                            target="_blank"
                                        >
                                            Цербер
                                        </Link>
                                    </p>
                                }
                                name="mercuryGuid"
                                rules={[validationRules.required]}
                            />
                        ) : (
                            // eslint-disable-next-line react/jsx-no-useless-fragment
                            <></>
                        )
                    }}
                </ProFormDependency>

                <ProFormSelect
                    disabled={props.blockingFiled}
                    mode="multiple"
                    label={
                        <p className="FormSupplierComponent__subtitle">
                            {`Формат торговой сети для поставок (суперсторы Самбери,
                        супермаркеты "Самбери", "Еврофреш", дискаунтеры
                        "Ценохит", "Близкий", минимаркеты "Раз-Два".)`}
                        </p>
                    }
                    name="format"
                    rules={[validationRules.required]}
                    options={props.formatsResponse?.data}
                />

                <ProFormSelect
                    disabled={props.blockingFiled}
                    label={
                        <p className="FormSupplierComponent__subtitle">
                            Возможность производства товаров под Собственной
                            торговой маркой (СТМ)
                        </p>
                    }
                    colProps={{ md: 18, xl: 12 }}
                    name="stm"
                    rules={[validationRules.required]}
                    options={YES_NO_VALUES}
                />

                <ProFormSelect
                    disabled={props.blockingFiled}
                    label={
                        <p className="FormSupplierComponent__subtitle">
                            Вид коммерческого предложения * (Статус договора)
                        </p>
                    }
                    colProps={{ md: 18, xl: 12 }}
                    name="commercialOffer"
                    rules={[validationRules.required]}
                    options={
                        props.commercialOfferTypesResponse?.data
                            ? props.commercialOfferTypesResponse?.data
                            : []
                    }
                />

                <ProFormSelect
                    disabled={props.blockingFiled}
                    label={
                        <p className="FormSupplierComponent__subtitle">
                            Возможность электронного обмена документами в
                            системе EDI
                        </p>
                    }
                    name="edi"
                    rules={[validationRules.required]}
                    options={YES_NO_VALUES}
                />

                <ProFormSelect
                    disabled={props.blockingFiled}
                    label={
                        <p className="FormSupplierComponent__subtitle">
                            Подтверждаю возможность работы с юридически
                            значимыми документами по ЭДО
                        </p>
                    }
                    name="edo"
                    rules={[
                        validationRules.required,
                        {
                            validator: (_, value) => {
                                const isListEmpty =
                                    props.diadocCounteragentsResponse
                                        ?.length === 0
                                // если спиок ЭДО пуст и выбран, что есть ЭДО
                                if (isListEmpty && value === 1) {
                                    return Promise.reject(
                                        new Error(
                                            "Отсуствует возможность электронного документооборота. Снимите галочку, для заполнения анкеты"
                                        )
                                    )
                                }
                                return Promise.resolve()
                            },
                        },
                    ]}
                    options={YES_NO_VALUES}
                />

                <ProFormDependency name={["edo", "inn"]}>
                    {({ edo, inn }) => {
                        if (!edo) {
                            return null
                        }
                        return (
                            // eslint-disable-next-line react/jsx-no-useless-fragment
                            <>
                                <ProFormSelect
                                    disabled={props.blockingFiled}
                                    label={
                                        <div className="FormSupplierComponent__flex-sb">
                                            <p className="FormSupplierComponent__subtitle">
                                                Выберите провайдера и ваш ID в
                                                системе ЭДО
                                            </p>
                                            <BaseButton
                                                text="Обновить данные"
                                                type="button"
                                                width={145}
                                                onClick={() => {
                                                    if (inn) {
                                                        props.diadocCounteragentsFetch(
                                                            inn
                                                        )
                                                    } else {
                                                        openNotification(
                                                            "info",
                                                            "ИНН",
                                                            "Заполните поле ИНН"
                                                        )
                                                    }
                                                    // очищаем ранее выбранное значение
                                                    props.formMapRef.current[0].current.setFieldValue(
                                                        "diadocCounteragents"
                                                    )
                                                }}
                                            />
                                        </div>
                                    }
                                    name="diadocCounteragents"
                                    rules={[
                                        validationRules.required,
                                        {
                                            validator: async (_, value) => {
                                                const selected =
                                                    props.diadocCounteragentsResponse?.find(
                                                        (item) => {
                                                            return (
                                                                item.boxId ===
                                                                value
                                                            )
                                                        }
                                                    )
                                                if (selected?.error) {
                                                    throw new Error(
                                                        selected?.message
                                                            ? selected?.message
                                                            : "Ошибка выбора провайдера"
                                                    )
                                                }
                                                return Promise.resolve()
                                            },
                                        },
                                    ]}
                                    options={props.diadocCounteragentsResponse?.map(
                                        (conteragent) => {
                                            return {
                                                value: conteragent.boxId,
                                                label: `${conteragent.title} / ${conteragent.fnsParticipantId}`,
                                                key: `${conteragent.boxId}-${conteragent.fnsParticipantId}`,
                                            }
                                        }
                                    )}
                                />
                            </>
                        )
                    }}
                </ProFormDependency>

                <ProFormSelect
                    disabled={props.blockingFiled}
                    label={
                        <p className="FormSupplierComponent__subtitle">
                            Наличие возможности печати маркировочных ярлыков с
                            указанием штрих-кодов
                        </p>
                    }
                    name="barcodePossibility"
                    rules={[validationRules.required]}
                    options={YES_NO_VALUES}
                />

                <ProFormCheckbox
                    disabled={props.blockingFiled}
                    name="personalAgree"
                    rules={[validationRules.required]}
                >
                    <p className="FormSupplierComponent__subtitle">
                        Настоящим при размещении (вводе) своих персональных
                        данных на Интернет-сайте lkp-new.samberi.com я даю свое
                        СОГЛАСИЕ на обработку своих персональных данных,
                        указанных в настоящей Анкете, и подтверждаю, что даю
                        такое согласие, действуя в своей воле и в своем
                        интересе.
                    </p>
                </ProFormCheckbox>
            </StepsForm.StepForm>
        )
    }
)
