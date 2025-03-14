import { ICommercialRulesData } from "api/formSupplier/types"

export const getStaticRulesHint = (
    rule: string,
    rules: ICommercialRulesData[]
): string => {
    const ruleHint = rules.find((r) => {
        return r.name === rule
    })
    const getValue = (value: number | undefined | null): number | string => {
        return value === undefined || value === null ? "[не определено]" : value
    }
    if (ruleHint) {
        return `
        Мин. значение: ${getValue(ruleHint.min)},
        Макс. значение:  ${getValue(ruleHint.max)},
        Мин. типовое значение: ${getValue(ruleHint.typicalConditionMin)},
        Макс. типовое значение:  ${getValue(ruleHint.typicalConditionMax)}
        `
    }
    return `Мин. значение: [не определено], Макс. значение: [не определено], Мин. типовое значение: [не определено], Макс. типовое значение: [не определено]`
}
