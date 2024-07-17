import { Carousel, Typography } from 'antd'
import { commonApi } from 'api/common/api'
import { dotPositions } from 'types/banner'
import './styles.css'

const { Title } = Typography

export const Banner: React.FC = () => {
    const settings = {
        dots: true,
        infinite: true,
        speed: 2000,
        autoplay: true,
        fade: true,
        dotPosition: dotPositions.bottom,
        autoplaySpeed: 10000,
    }
    const { data: response } = commonApi.endpoints.getBanners.useQuery()

    if (!response || !response.data || response.data.length === 0) return <></>

    return (
        <div className="banner">
            {/* <Spin spinning={loading} delay={300}> */}
            <Carousel {...settings}>
                {response?.data.map(
                    ({ title, background, innerHTML }, index: number) => (
                        <div key={index}>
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
                                <>
                                    <div
                                        dangerouslySetInnerHTML={{
                                            __html: innerHTML,
                                        }}
                                    ></div>
                                </>
                            </div>
                        </div>
                    )
                )}
            </Carousel>
            {/* </Spin> */}
        </div>
    )
}
