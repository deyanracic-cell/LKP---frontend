import "./styles.css"
import { TooltipProps } from "recharts"

export const CustomTooltip = (props: TooltipProps<string | number, string>) => {
    const { active, payload, label } = props
    if (active && payload?.[0]) {
        const { payload: obj } = payload[0]
        const { hoursFact, hoursPlan, provision } = obj || {}
        return (
            <div className="PlanFactYearDivergence-customTooltip">
                <p className="PlanFactYearDivergence-customTooltip__label">
                    {label}
                </p>
                <p className="PlanFactYearDivergence-customTooltip__data-fact">
                    Факт ч : {hoursFact} ч
                </p>
                <p className="PlanFactYearDivergence-customTooltip__data-plan">
                    План ч : {hoursPlan} ч
                </p>
                <p className="PlanFactYearDivergence-customTooltip__data">
                    Обе-сть: {provision}
                </p>
            </div>
        )
    }

    return null
}
