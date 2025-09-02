/* eslint-disable */

import { Modal } from 'antd';
import { getScrollPaginationTable } from 'modules/utils';
import React, { useCallback, useEffect, useState } from 'react';
import { useSelector } from 'react-redux';
import { invoicesActions } from 'redux/actions/invoices';
import { IRootState } from 'redux/reducers/state';
import { useAppDispatch } from 'redux/store';
import { InvoiceCommonContainer } from './common';
import './styles.css';

export const InvoiceDataModalContainer: React.FC = () => {
    const stateInvoices = useSelector((state: IRootState) => state.invoices);
    const dispatch = useAppDispatch();
    const [scroll, setScroll] = useState(0);
    const divId = 'modal-invoice-data';

    const closeInvoiceData = useCallback(() => {
        dispatch(invoicesActions.showModalInvoiceData(false));
    }, [dispatch]);

    useEffect(() => {
        if (stateInvoices.showModalInvoiceData) {
            setTimeout(() => {
                const yScroll = getScrollPaginationTable(
                    '',
                    divId + 'table',
                    'div-after',
                    divId,
                ).scroll;
                if (yScroll) setScroll(yScroll);
            }, 500);
        }
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [stateInvoices.showModalInvoiceData]);

    return (
        <Modal
            className="modal info-invoice"
            centered
            keyboard={false}
            maskClosable={true}
            getContainer={false}
            open={stateInvoices.showModalInvoiceData}
            footer={null}
            closable={false}
            onCancel={closeInvoiceData}
            destroyOnClose={true}
        >
            <InvoiceCommonContainer
                visible={stateInvoices.showModalInvoiceData}
                invoiceId={stateInvoices.selectedRowInvoicesKey}
                divId={divId}
                closeInvoiceData={closeInvoiceData}
                scroll={scroll}
            />
        </Modal>
    );
};
