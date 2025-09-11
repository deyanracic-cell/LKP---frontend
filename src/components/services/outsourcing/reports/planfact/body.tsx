import { FC } from 'react';

import { Flex } from 'antd/lib';
import { IOutsourcingPlanFactData } from 'api/outsourcing/types';
import { ButtonDashed } from 'components/ui/buttonDashed/buttonDashed';

import { PlanFactTemplate } from './template';
// import { downloadExcel } from "./exportToExcel"

interface IOutsourcingPlanFactReportBodyProps {
    supplier: string;
    reportResult: IOutsourcingPlanFactData;
    printTemplate: (template: JSX.Element) => void;
}

export const OutsourcingPlanFactReportBody: FC<IOutsourcingPlanFactReportBodyProps> = ({
    supplier,
    reportResult,
    printTemplate,
}) => {
    const templateProps = {
        dateFrom:
            reportResult && reportResult.reportHeader
                ? new Date(reportResult.reportHeader.dateFrom)
                : new Date(),

        dateTo:
            reportResult && reportResult.reportHeader
                ? new Date(reportResult.reportHeader.dateTo)
                : new Date(),

        supplier,
        data: reportResult as IOutsourcingPlanFactData,
    };

    // const handleDownload = () => {
    //     downloadExcel(templateProps)
    // }

    return reportResult && reportResult?.rows?.length > 0 ? (
        <>
            <Flex style={{ padding: '20px 10px 10px 10px' }} justify="center" gap={8}>
                {/* <ButtonDashed */}
                {/*    onClick={handleDownload} */}
                {/*    width={200} */}
                {/*    text="Скачать отчет" */}
                {/* /> */}
                <ButtonDashed
                    onClick={() =>
                        printTemplate(<PlanFactTemplate {...templateProps} isPrint key="pf_1" />)
                    }
                    width={200}
                    text="Печатать"
                />
            </Flex>
            <PlanFactTemplate {...templateProps} isPrint={false} key="pf_2" />
        </>
    ) : (
        <p className="OutsourcingPlanFactReportBody__notInfo">Нет данных</p>
    );
};
