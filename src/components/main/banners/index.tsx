import { Carousel, Typography } from 'antd'
import React, { Fragment } from 'react'
import { IBannerProps } from 'types/banner'
import './styles.css'

const { Title, Link, Text } = Typography

enum dotPositions {
    right = 'right',
    top = 'top',
    bottom = 'bottom',
    left = 'left',
}

export const Banner: React.FC<IBannerProps> = (props: IBannerProps) => {
    const space = <span>&nbsp;</span>
    const tab = <span>&nbsp;&nbsp;&nbsp;&nbsp;</span>
    const settings = {
        dots: true,
        infinite: true,
        speed: 2000,
        autoplay: true,
        fade: true,
        dotPosition: dotPositions.bottom,
        autoplaySpeed: 10000,
    }

    if (!props || !props.banners || props.banners.length === 0)
        return <Fragment />

    return (
        <div className="banner">
            <Carousel {...settings}>
                {props.banners.map(({ title, background, lines }) => (
                    <div className="banner">
                        <img src={background} alt="" />
                        <Title
                            type="secondary"
                            level={4}
                            className="banner-title"
                            style={{ color: 'black' }}
                        >
                            {title}
                        </Title>
                        <div className="banner-container">
                            {lines.map(({ text, bold, highlight, link }) => (
                                <Fragment>
                                    {link && (
                                        <Link
                                            className="banner-link"
                                            href={link}
                                            target="_blank"
                                            style={{
                                                color: '#25A4FF',
                                                textDecoration: 'underline',
                                            }}
                                        >
                                            {text}
                                        </Link>
                                    )}

                                    {highlight && (
                                        <Text className="banner-highlight">
                                            {text}
                                        </Text>
                                    )}

                                    {!link &&
                                        !highlight &&
                                        text !== '{<br />}' && (
                                            <Text
                                                style={{ textAlign: 'justify' }}
                                                className="banner-text-font"
                                            >
                                                {text}
                                            </Text>
                                        )}
                                    {text === '{<br />}' && (
                                        <Text>{<br />}</Text>
                                    )}
                                </Fragment>
                            ))}
                        </div>
                    </div>
                ))}
            </Carousel>
        </div>
    )
}
