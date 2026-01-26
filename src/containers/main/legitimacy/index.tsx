import { useCallback } from 'react';
import { useSelector } from 'react-redux';

import BannerLegitimacy from 'components/main/legitimacy';
import { appActions } from 'redux/actions';
import { IRootState } from 'redux/reducers/state';
import { useAppDispatch } from 'redux/store';

export const LegitimacyContainer = () => {
    const dispatch = useAppDispatch();
    const needChkLegitimacy = useSelector((state: IRootState) => state.user.needChkLegitimacy);
    const currentSupplier = useSelector((state: IRootState) => state.user.currentSupplier);

    const handleOpenModalLegitimacy = useCallback(
        (e: boolean) => {
            dispatch(appActions.modalLegitimacy(e));
        },
        [dispatch],
    );

    return needChkLegitimacy && currentSupplier ? (
        <BannerLegitimacy onOpenModalLegitimacy={handleOpenModalLegitimacy} />
    ) : null;
};
