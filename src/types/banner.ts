export interface IBanner {
    background: string
    title: string
    innerHTML: string
}

enum dotPositions {
    right = 'right',
    top = 'top',
    bottom = 'bottom',
    left = 'left',
}

export interface IBannerProps {
    dots: boolean
    infinite: boolean
    speed: number
    autoplay: boolean
    fade: boolean
    dotPosition: dotPositions
    autoplaySpeed: number
    banners: IBanner[]
}
