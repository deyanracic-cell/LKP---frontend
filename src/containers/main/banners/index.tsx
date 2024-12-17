import React from 'react'
import { Banner } from 'components/main/banners'
import { commonApi } from 'api/common/api'

export const BannersContainer: React.FC = () => {
    const { data: response } = commonApi.endpoints.getBanners.useQuery()

    if (!response || !response.data || response.data.length === 0){
        return <></>
    }
    return <Banner data={response.data} />
}
