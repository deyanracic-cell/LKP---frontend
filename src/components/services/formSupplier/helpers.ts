import { IWaresGroupsComm } from 'api/common/types';
import { ICommercialRulesData, IFileData, IWaresGroupForm } from 'api/formSupplier/types';

const requiredFileCodesByCompanyType: Record<string, string[]> = {
    'Юридическое лицо': ['0', '4', '5', '6', '7', '8', '9', '10', '11', '12', '13', '14'],
    'Индивидуальный предприниматель': ['0', '1', '2', '3', '4', '5', '6', '7', '8', '9', '10'],
    'Крестьянско-фермерское хозяйство': ['0', '1', '2', '3', '4', '5', '6', '7', '8', '9', '10'],
    'Частное лицо': ['0', '2', '3', '4', '5', '7', '10', '15'],
};

const sortByRequiredAndTitle = (files: IFileData[]): IFileData[] => {
    return [...files].sort((a, b) => {
        if (a.required !== b.required) {
            return a.required ? -1 : 1;
        }

        return a.title.localeCompare(b.title, 'ru', { sensitivity: 'base' });
    });
};

export const filterRequiredFiles = (fileList: IFileData[], companyType: string): IFileData[] => {
    if (!companyType) return sortByRequiredAndTitle(fileList);

    const requiredFileCodes = requiredFileCodesByCompanyType[companyType] || [];
    const filteredFiles = fileList.filter((file) => requiredFileCodes.includes(file.code));

    return sortByRequiredAndTitle(filteredFiles);
};

const getHintRules = (
    max: number | undefined | null,
    min: number | undefined | null,
    typicalConditionMin: number | undefined | null,
    typicalConditionMax: number | undefined | null,
) => {
    const getValue = (value: number | undefined | null): number | string => {
        return value === undefined || value === null ? '[не определено]' : value;
    };

    return `
        Мин. значение: ${getValue(min)},
        Макс. значение:  ${getValue(max)},
        Мин. типовое значение: ${getValue(typicalConditionMin)},
        Макс. типовое значение:  ${getValue(typicalConditionMax)}
        `;
};

export const getInfoPriorityGroup = (
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    form: React.MutableRefObject<any>[],
    waresGroupsResponseData: IWaresGroupsComm[],
): {
    waresGroups: IWaresGroupForm[];
    waresGroupPriority: IWaresGroupForm | undefined;
    selectedWaresGroupsResponse: IWaresGroupsComm | undefined;
} => {
    const waresGroups: IWaresGroupForm[] = form[0]?.current?.getFieldValue('waresGroups');
    const waresGroupPriority = waresGroups?.find((g) => {
        return g.priority;
    });
    const selectedWaresGroupsResponse = waresGroupsResponseData?.find((e) => {
        return e.groupId === waresGroupPriority?.segmentType;
    });

    return { waresGroups, waresGroupPriority, selectedWaresGroupsResponse };
};
export const getCommercialTermsFieldProps = (
    key: string,
    rules: ICommercialRulesData[] | undefined,
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    form: React.MutableRefObject<any>[],
    waresGroupsResponseData: IWaresGroupsComm[] | undefined,
) => {
    if (rules === undefined || waresGroupsResponseData === undefined) {
        return null;
    }
    const { selectedWaresGroupsResponse } = getInfoPriorityGroup(form, waresGroupsResponseData);
    // возращаем пропсы для поля deferment_of_payment
    if (key === 'deferment_of_payment') {
        const defermentOfPayment = rules.find((r) => {
            return r.name === 'deferment_of_payment';
        });
        return {
            ...(defermentOfPayment && {
                min: defermentOfPayment.min,
                max: defermentOfPayment.max,
                label: defermentOfPayment.title,
                tooltip: getHintRules(
                    defermentOfPayment.min,
                    defermentOfPayment.max,
                    selectedWaresGroupsResponse?.paymentDeferment,
                    defermentOfPayment.max,
                ),
            }),
        };
    }
    // возращаем пропсы для поля period_changes_goods в зависимости он направления
    else if (key === 'period_changes_goods') {
        const periodChangesGoods = rules.find((r) => {
            return r.name === 'period_changes_goods_food';
        });
        const periodChangesNonGoods = rules.find((r) => {
            return r.name === 'period_changes_goods_non_food';
        });
        if (
            selectedWaresGroupsResponse?.waresType === 'Продуктовое направление (FOOD)' &&
            periodChangesGoods
        ) {
            return {
                min: periodChangesGoods.min,
                max: periodChangesGoods.max,
                label: periodChangesGoods.title,
                tooltip: getHintRules(
                    periodChangesGoods.min,
                    periodChangesGoods.max,
                    periodChangesGoods.typicalConditionMin,
                    periodChangesGoods.typicalConditionMax,
                ),
            };
        }
        // если selectedWaresGroupsResponse?.waresType ===("Непродуктовое направление (NON FOOD)") - возвращаем
        return {
            ...(periodChangesNonGoods && {
                min: periodChangesNonGoods.min,
                max: periodChangesNonGoods.max,
                label: periodChangesNonGoods.title,
                tooltip: getHintRules(
                    periodChangesNonGoods.min,
                    periodChangesNonGoods.max,
                    periodChangesNonGoods.typicalConditionMin,
                    periodChangesNonGoods.typicalConditionMax,
                ),
            }),
        };
    }
    // возращаем пропсы для всех остальных (тут статика и не зависит от выбора пользователя приоритетной Группы товара)
    const rule = rules.find((r) => {
        return r.name === key;
    });

    const computedInitialValue =
        rule?.initialValue ??
        (rule?.typicalConditionMin !== null ? rule?.typicalConditionMin : undefined);

    return {
        ...(rule && {
            min: rule.min !== null ? rule.min : undefined,
            max: rule.max !== null ? rule.max : undefined,
            initialValue: computedInitialValue,
            label: rule.title,
            tooltip: getHintRules(
                rule.min,
                rule.max,
                rule.typicalConditionMin,
                rule.typicalConditionMax,
            ),
        }),
    };
};

export const COMPANY_DATA_MISMATCH_FIELD_ERROR =
    'Данные должны соответствовать информации при регистрации';
export const SUPPLIER_IDENTITY_FIELDS = ['inn', 'fullName'];
export type SupplierIdentityField = (typeof SUPPLIER_IDENTITY_FIELDS)[number];

export const buildIdentityValues = (
    source: Partial<Record<SupplierIdentityField, unknown>>,
): Record<SupplierIdentityField, string> => {
    return SUPPLIER_IDENTITY_FIELDS.reduce(
        (acc, field) => {
            const rawValue = source[field];
            if (rawValue === undefined || rawValue === null) {
                acc[field] = '';
                return acc;
            }
            const normalized = String(rawValue).trim();
            if (!normalized) {
                acc[field] = '';
                return acc;
            }

            if (field === 'inn') {
                acc[field] = normalized.replace(/\s+/g, '');
                return acc;
            }

            acc[field] = normalized.toUpperCase();
            return acc;
        },
        {} as Record<SupplierIdentityField, string>,
    );
};
