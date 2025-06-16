import "./styles.css"
import { TooltipProps } from "recharts"

export const CustomTooltip = (props: TooltipProps<string | number, string>) => {
    const { active, payload, label } = props
    if (active && payload?.[0]) {
        const { payload: obj } = payload[0]
        const { hoursFact, hoursPlan, provision } = obj || {}
        return (
            <div className="PlanFactDivergence-customTooltip">
                <p className="PlanFactDivergence-customTooltip__label">
                    {label}
                </p>
                <p className="PlanFactDivergence-customTooltip__data-fact">
                    Факт ч : {hoursFact} ч
                </p>
                <p className="PlanFactDivergence-customTooltip__data-plan">
                    План ч : {hoursPlan} ч
                </p>
                <p className="PlanFactDivergence-customTooltip__data">
                    Обе-сть: {provision}
                </p>
            </div>
        )
    }

    return null
}
