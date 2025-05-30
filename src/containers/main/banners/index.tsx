/* eslint-disable */

import React from "react"
import { Banner } from "components/main/banners"
import { commonApi } from "api/common/api"
import { useSelector } from "react-redux"
import { IRootState } from "redux/reducers/state"

export const BannersContainer: React.FC = () => {
    const userCurrentSupplier = useSelector(
        (state: IRootState) => state.user.currentSupplier?.value
    )
    const { data: response } = commonApi.endpoints.getBanners.useQuery(
        undefined,
        {
            refetchOnMountOrArgChange: true,
        }
    )

    if (!response || !response.data || response.data.length === 0) {
        return <></>
    }

    return (
        <Banner
            data={response.data}
            userCurrentSupplier={userCurrentSupplier}
        />
    )
}
