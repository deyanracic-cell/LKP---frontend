/* eslint-disable */

interface PlanFactDayBlockProps {
    isHead: boolean;
    employeePlan?: Number;
    employeeFact?: Number;
    hoursPlan?: Number;
    hoursFact?: Number;
}

const PlanFactDayBlock: React.FC<PlanFactDayBlockProps> = (props: PlanFactDayBlockProps) => {
    return props.isHead ? (
        <>
            <th>План, чел</th>
            <th>Факт, чел</th>
            <th>План, час</th>
            <th>Факт, час</th>
            <th>% обес-ти</th>
        </>
    ) : (
        <>
            <td className="td_center">{props.employeePlan?.toString()}</td>
            <td className="td_center">{props.employeeFact?.toString()}</td>
            <td className="td_center">{props.hoursPlan?.toString()}</td>
            <td className="td_center">{props.hoursFact?.toString()}</td>
            <td className="td_center">
                {props.hoursFact && props.hoursPlan
                    ? `${(100 * (Number(props.hoursFact) / Number(props.hoursPlan))).toFixed(2)}%`
                    : '0%'}
            </td>
        </>
    );
};

export default PlanFactDayBlock;
