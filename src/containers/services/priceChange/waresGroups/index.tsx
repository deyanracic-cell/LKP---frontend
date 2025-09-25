import { useEffect } from 'react';
import { useSelector } from 'react-redux';

import { priceChangeApi } from 'api/priceChange/api';
import { IWaresGroupsResponse } from 'api/priceChange/types';
import { WaresGroupsComponent } from 'components/services/priceChange/waresGroups';
import { priceChangeActions } from 'redux/actions';
import { IRootState } from 'redux/reducers/state';
import { useAppDispatch } from 'redux/store';

export const WaresGroupsContainer = () => {
    const dispatch = useAppDispatch();
    const supplierId = useSelector((state: IRootState) => state.user.currentSupplier.id);
    const priceChangeState = useSelector((state: IRootState) => state.priceChange);

    const {
        data: waresGroups,
        isFetching: isFetchingWaresGroups,
        refetch: refetchWaresGroups,
    } = priceChangeApi.endpoints.getWaresGroupsInPriceChange.useQuery({
        supplierId,
        showDisabled: priceChangeState.waresGroupDisabled,
    });

    useEffect(() => {
        if (priceChangeState.reLoadApplications) {
            refetchWaresGroups();
            dispatch(priceChangeActions.reLoadWaresgroups(false));
        }
    }, [dispatch, priceChangeState.reLoadApplications, refetchWaresGroups]);

    const handleClickOnRowInTable = (record: IWaresGroupsResponse) => {
        dispatch(
            priceChangeActions.setWaresGroup({
                id: record.id,
                value: record.name,
            }),
        );
    };

    return (
        <WaresGroupsComponent
            isLoading={isFetchingWaresGroups}
            waresGroups={waresGroups ?? []}
            clickOnRowInTable={handleClickOnRowInTable}
            selectedWaresGroup={priceChangeState.waresGroup}
        />
    );
};
