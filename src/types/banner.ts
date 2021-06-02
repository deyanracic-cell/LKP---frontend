export interface IBannerLine {
    text: string
    bold: boolean
    highlight: boolean
    link: string
}

export interface IBanner {
    background: string
    title: string
    lines: IBannerLine[]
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
