/* eslint-disable */

import React, { useState } from 'react';
import { useSelector } from 'react-redux';
import { IRootState } from 'redux/reducers/state';
import { ReportsListForm } from 'components/services/reportsList';
import dayjs from 'dayjs';
import { MONTH } from 'const/constants';

export const ReportsListContainer: React.FC = () => {
    const user = useSelector((state: IRootState) => state.user);
    const currentMonth = dayjs().month();
    const [selectedMonth, setSelectiedMonth] = useState(MONTH[currentMonth]);

    // return (
    //     <>
    //         {user.currentSupplier?.value && (
    //             <ReportsListForm
    //                 user={user}
    //                 currentMonth={currentMonth}
    //                 setSelectiedMonth={setSelectiedMonth}
    //             />
    //         )}
    //     </>
    // )

    return (
        <ReportsListForm
            user={user}
            currentMonth={currentMonth}
            setSelectiedMonth={setSelectiedMonth}
        />
    );
};
