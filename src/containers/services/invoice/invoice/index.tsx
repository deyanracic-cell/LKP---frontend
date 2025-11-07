/* eslint-disable */

import { getScrollPaginationTable } from 'modules/utils';
import React, { useCallback, useEffect, useState } from 'react';
import { useSelector } from 'react-redux';
import { invoicesActions } from 'redux/actions/invoices';
import { IRootState } from 'redux/reducers/state';
import { useAppDispatch } from 'redux/store';
import { InvoiceCommonContainer } from './common';

export const InvoiceDataContainer: React.FC = () => {
    const stateInvoices = useSelector((state: IRootState) => state.invoices);
    const dispatch = useAppDispatch();
    const [scroll, setScroll] = useState(0);

    const closeInvoiceData = useCallback(() => {
        dispatch(invoicesActions.showInvoiceData(false));
        dispatch(invoicesActions.setSelectedRowKeyInvoices(''));
    }, [dispatch]);

    const divId = 'invoice-data';
    useEffect(() => {
        if (stateInvoices.showInvoiceData) {
            setTimeout(() => {
                const yScroll = getScrollPaginationTable(
                    '',
                    divId + 'table',
                    'div-after',
                    divId,
                ).scroll;
                if (yScroll && yScroll > 100) setScroll(yScroll);
                else setScroll(100);
            }, 500);
        }
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [
        stateInvoices.showInvoiceData,
        stateInvoices.collapseRegisters,
        stateInvoices.selectedRowInvoicesKey,
    ]);

    return (
        <>
            {stateInvoices.showInvoiceData && (
                <InvoiceCommonContainer
                    visible={stateInvoices.showInvoiceData}
                    invoiceId={stateInvoices.selectedRowInvoicesKey}
                    divId={divId}
                    closeInvoiceData={closeInvoiceData}
                    scroll={scroll}
                />
            )}
        </>
    );
};
