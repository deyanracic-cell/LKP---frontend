import { TableColumnsType } from 'antd';
import { IOutsourcingPlanFactData, IOutsourcingPlanFactReportRow } from 'api/outsourcing/types';
import { dateToISO } from 'modules/utils';

interface PfTitleDay {
    key: string;
    title: string;
}

const findDay = (record: IOutsourcingPlanFactReportRow, dayKey: string) =>
    record.days.find((x) => `pf_${x.date}` === dayKey);

const makeDayChildren = (dayKey: string): TableColumnsType<IOutsourcingPlanFactReportRow> => [
    {
        title: 'План, чел',
        align: 'center',
        width: 70,
        render: (_: IOutsourcingPlanFactReportRow, r) => findDay(r, dayKey)?.employeePlan ?? '',
    },
    {
        title: 'Факт, чел',
        align: 'center',
        width: 70,
        render: (_: IOutsourcingPlanFactReportRow, r) => findDay(r, dayKey)?.employeeFact ?? '',
    },
    {
        title: 'План, час',
        align: 'center',
        width: 70,
        render: (_: IOutsourcingPlanFactReportRow, r) => findDay(r, dayKey)?.hoursPlan ?? '',
    },
    {
        title: 'Факт, час',
        align: 'center',
        width: 70,
        render: (_: IOutsourcingPlanFactReportRow, r) => findDay(r, dayKey)?.hoursFact ?? '',
    },
    {
        title: '% обес-ти',
        align: 'center',
        width: 75,
        render: (_: IOutsourcingPlanFactReportRow, r) => {
            const d = findDay(r, dayKey);
            const plan = d?.hoursPlan ?? 0;
            const fact = d?.hoursFact ?? 0;
            if (!plan) return '0%';
            return `${((fact / plan) * 100).toFixed(2)}%`;
        },
    },
];

const totalChildren: TableColumnsType<IOutsourcingPlanFactReportRow> = [
    {
        title: 'План, чел',
        align: 'center',
        fixed: 'right',
        width: 70,
        className: 'PlanFactTemplate__withBorder',
        render: (_: IOutsourcingPlanFactReportRow, r) => r?.storeEmpPlan?.toString(),
    },
    {
        title: 'Факт, чел',
        align: 'center',
        fixed: 'right',
        width: 70,
        className: 'PlanFactTemplate__withBorder',
        render: (_: IOutsourcingPlanFactReportRow, r) => r?.storeEmpFact?.toString(),
    },
    {
        title: 'План, час',
        align: 'center',
        fixed: 'right',
        width: 70,
        className: 'PlanFactTemplate__withBorder',
        render: (_: IOutsourcingPlanFactReportRow, r) => r?.storeHoursPlan?.toString(),
    },
    {
        title: 'Факт, час',
        align: 'center',
        fixed: 'right',
        width: 70,
        className: 'PlanFactTemplate__withBorder',
        render: (_: IOutsourcingPlanFactReportRow, r) => r?.storeHoursFact?.toString(),
    },
    {
        title: '% обес-ти',
        align: 'center',
        fixed: 'right',
        width: 75,
        className: 'PlanFactTemplate__withBorder',
        render: (_: IOutsourcingPlanFactReportRow, r) => {
            return r.storeHoursFact && r.storeHoursPlan
                ? `${(100 * (Number(r.storeHoursFact) / Number(r.storeHoursPlan))).toFixed(2)}%`
                : '0%';
        },
    },
];

export const generateDays = (dateFrom: Date, dateTo: Date) => {
    const result = [];

    const day1 = new Date(dateFrom);

    while (day1 <= dateTo) {
        result.push({
            key: `pf_${dateToISO(day1)}`,
            title: day1.toLocaleDateString(),
        } as PfTitleDay);
        day1.setDate(day1.getDate() + 1);
    }
    return result;
};

export const buildColumns = (
    days: PfTitleDay[],
    isPrint: boolean,
): TableColumnsType<IOutsourcingPlanFactReportRow> => {
    return [
        {
            title: 'ГМ',
            dataIndex: 'store',
            align: 'center',
            fixed: !isPrint && 'left',
            width: 200,
        },
        ...days.map((d, idxParen) => ({
            title: d.title,
            className:
                idxParen === 0
                    ? 'PlanFactTemplate__firstParentWithBorder PlanFactTemplate__parentWithBorder'
                    : 'PlanFactTemplate__parentWithBorder',
            children: makeDayChildren(d.key).map((child, index) => ({
                ...child,
                className:
                    idxParen === 0 && index === 0
                        ? 'PlanFactTemplate__firstWithBorder PlanFactTemplate__withBorder'
                        : 'PlanFactTemplate__withBorder',
            })),
        })),
        {
            title: 'ИТОГО',
            align: 'center',
            className: 'PlanFactTemplate__parentWithBorderTotal',
            children: !isPrint
                ? totalChildren
                : totalChildren.map((c) => ({ ...c, fixed: undefined })),
        },
    ];
};

export const updateDataSource = (data: IOutsourcingPlanFactData, days: PfTitleDay[]) => {
    const total: IOutsourcingPlanFactReportRow = {
        store: 'ИТОГО',
        storeEmpFact: 0,
        storeEmpPlan: 0,
        storeHoursFact: 0,
        storeHoursPlan: 0,
        days: [],
    };

    days.forEach((day) => {
        const totalDay = data.reportHeader.totalDays?.find(
            (v) => `pf_${v.date}` === String(day.key),
        );

        if (totalDay) {
            total.storeEmpFact += totalDay.employeeFact;
            total.storeEmpPlan += totalDay.employeePlan;
            total.storeHoursFact += totalDay.hoursFact;
            total.storeHoursPlan += totalDay.hoursPlan;
            total.days.push(totalDay);
        }
    });

    return [...data.rows, total];
};
