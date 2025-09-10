import { IApplicationApi } from 'api/priceChange/types';
import { INITIAL_INFO_ABOUT_PRICE } from 'const/constants';
import { IInfoAboutPrice } from 'types';

export const showInfoAboutPrice = (application: IApplicationApi): IInfoAboutPrice => {
    if (!application) {
        return INITIAL_INFO_ABOUT_PRICE;
    }

    const pairs = application.waresList.flatMap((w) => w.regionsPrice);
    const allDecrease = pairs.every((p) => p.lastPrice > p.newPrice);
    const allIncrease = pairs.every((p) => p.newPrice > p.lastPrice);

    if (allDecrease) {
        return { show: true, isIncrease: false };
    }

    if (allIncrease) {
        return { show: true, isIncrease: true };
    }

    return INITIAL_INFO_ABOUT_PRICE;
};
