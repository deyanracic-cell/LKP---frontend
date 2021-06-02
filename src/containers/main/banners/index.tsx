import React, { useEffect } from 'react'
import './styles.css'
import { Banner } from 'components/main/banners'
import { BANNERS } from 'modules/endpoints'
import { useFetch } from 'hooks'
import { IBanner, IBannerProps } from 'types/banner'

enum dotPositions {
    right = 'right',
    top = 'top',
    bottom = 'bottom',
    left = 'left',
}

export const BannersContainer: React.FC = () => {
    const settings = {
        dots: true,
        infinite: true,
        speed: 2000,
        autoplay: true,
        fade: true,
        dotPosition: dotPositions.right,
        autoplaySpeed: 10000,
    }

    const { response: bannersRes, performFetch: bannersPFetch } = useFetch(
        BANNERS
    )
    const { data } = bannersRes
    const bannerProps: IBannerProps = {
        ...settings,
        banners: data ? (data.data as IBanner[]) : ([] as IBanner[]),
    } as IBannerProps

    useEffect(() => {
        bannersPFetch(undefined)
    }, [bannersPFetch])

    return <Banner {...bannerProps} />
}
