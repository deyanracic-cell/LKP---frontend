import { FC, Fragment } from 'react';

import { Flex } from 'antd/lib';
import { ButtonDashed } from 'components/ui/buttonDashed/buttonDashed';
import { IOutsourcingSheetCompletedReportProps, IOutsourcingSheetCompletedTemplProps } from 'types';

import { downloadExcel } from './exportToExcel';
import { SheetCompletedTemplate } from './template';

export const OutsourcingSheetCompletedReportBody: FC<IOutsourcingSheetCompletedReportProps> = (
    props,
) => {
    if (!props.reportResult || props.reportResult.reports.length === 0) {
        return <p className="OutsourcingSheetCompletedReportBody__notInfo">Нет данных</p>;
    }

    const { dateFrom = new Date(), dateTo = new Date() } = props.reportResult;

    const handleDownload = (templateProps: IOutsourcingSheetCompletedTemplProps) => {
        downloadExcel(templateProps);
    };

    return (
        <>
            {(props.reportResult?.reports || []).map((report, idx) => {
                const templateProps = {
                    key: idx,
                    dateFrom,
                    dateTo,
                    supplier: props.supplier,
                    data: report,
                };

                return (
                    // eslint-disable-next-line react/no-array-index-key
                    <Fragment key={`sheet-completed-body-${idx}`}>
                        <Flex style={{ padding: '20px 10px 10px 10px' }} justify="center" gap={8}>
                            <ButtonDashed
                                onClick={() => handleDownload(templateProps)}
                                width={200}
                                text="Скачать отчет"
                            />
                            <ButtonDashed
                                onClick={() => {
                                    props.printTemplate(
                                        <SheetCompletedTemplate {...templateProps} />,
                                    );
                                }}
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
