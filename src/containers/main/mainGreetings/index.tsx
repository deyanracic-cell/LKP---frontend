/* eslint-disable */

import { MainGreetingsComponent } from 'components/main/mainGreetings';
import { useSelector } from 'react-redux';
import { IRootState } from 'redux/reducers/state';

export const MainGreetingContainer = () => {
    // const user = useSelector((state: IRootState) => state.user)
    const userName = useSelector((state: IRootState) => state.user.name);
    return (
        <>
            {/* {user.currentSupplier?.value && (
                <MainGreetingsComponent userName={user.name} />
            )} */}
            <MainGreetingsComponent userName={userName} />
        </>
    );
};
