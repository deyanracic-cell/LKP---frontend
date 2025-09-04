import { FC, Fragment } from 'react';

import { Flex } from 'antd/lib';
import { IOutsourcingSheetCompletedData } from 'api/outsourcing/types';
import { ButtonDashed } from 'components/ui/buttonDashed/buttonDashed';
import { uuidv4 } from 'modules/undersupply';
import { IOutsourcingSheetCompletedTemplProps } from 'types';

import { downloadExcel } from './exportToExcel';
import { SheetCompletedTemplate } from './template';

interface IOutsourcingSheetCompletedReportBodyProps {
    reportResult: IOutsourcingSheetCompletedData;
    supplier: string;
    printTemplate: (template: JSX.Element) => void;
}

export const OutsourcingSheetCompletedReportBody: FC<IOutsourcingSheetCompletedReportBodyProps> = ({
    reportResult,
    supplier,
    printTemplate,
}) => {
    if (!reportResult || reportResult.reports.length === 0) {
        return <p className="OutsourcingSheetCompletedReportBody__notInfo">Нет данных</p>;
    }

    const { dateFrom = new Date(), dateTo = new Date() } = reportResult;

    const handleDownload = async (templateProps: IOutsourcingSheetCompletedTemplProps) => {
        await downloadExcel(templateProps);
    };

    return (
        <>
            {(reportResult?.reports || []).map((report, idx) => {
                const templateProps = {
                    key: idx,
                    dateFrom,
                    dateTo,
                    supplier,
                    data: report,
                };

                return (
                    <Fragment key={`sheet-completed-body-${uuidv4()}`}>
                        <Flex style={{ padding: '20px 10px 10px 10px' }} justify="center" gap={8}>
                            <ButtonDashed
                                onClick={() => handleDownload(templateProps)}
                                width={200}
                                text="Скачать отчет"
                            />
                            <ButtonDashed
                                onClick={() =>
                                    printTemplate(<SheetCompletedTemplate {...templateProps} />)
                                }
                                width={200}
                                text="Печатать"
                            />
                        </Flex>
                        <SheetCompletedTemplate {...templateProps} />
                    </Fragment>
                );
            })}
        </>
    );
};
