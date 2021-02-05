import React, {Fragment} from 'react';
import TableSupplierContainer from './supplier/tableSupplier'
// import UndersupplyUserAction from "./Common/UndersupplyUserAction";

function UndersupplyContainer(props: any) {
    return (
        <Fragment>
            <TableSupplierContainer/>
            {/*<UserActionContainer/>*/}
        </Fragment>
    );
}

export default UndersupplyContainer;