/* eslint-disable */

import { Invoice } from 'components/services/invoice/invoice';
import React, { useCallback } from 'react';
import { invoicesActions } from 'redux/actions/invoices';
import { ICommonInvoiceProps } from 'types';
import { invoiceApi } from 'api/invoice/api';
import { useAppDispatch } from 'redux/store';

export const InvoiceCommonContainer: React.FC<ICommonInvoiceProps> = (props) => {
    const dispatch = useAppDispatch();

    const [excelInvoicesDownloadPerformFetch] =
        invoiceApi.endpoints.excelInvoiceDownloadBlob.useMutation();

    const excelInvoice = useCallback(
        async (invoiceId: string, title: string) => {
            dispatch(invoicesActions.loadingCommon(true));
            try {
                await excelInvoicesDownloadPerformFetch({
                    invoiceId: invoiceId,
                    title: title,
                }).unwrap();
            } finally {
                dispatch(invoicesActions.loadingCommon(false));
            }
        },
        [dispatch, excelInvoicesDownloadPerformFetch],
    );

    return (
        <Invoice
            visible={props.visible}
            invoiceId={props.invoiceId}
            divId={props.divId}
            closeInvoiceData={props.closeInvoiceData}
            scroll={props.scroll}
            excelInvoice={excelInvoice}
        />
    );
};
