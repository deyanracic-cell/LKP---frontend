import { ReactComponent as BtnArrowIcon} from '../../../icons/btn-arrow-icon.svg';
import './styles.css'
import { IBanner} from 'api/common/types';

interface IBannerProps {
    data: IBanner[]
}

export const Banner: React.FC<IBannerProps> = (props) => {
    // const mockData = [
    //     {
    //         id: '1212',
    //         title: 'Новые поставки',
    //         shortDescription:
    //             'Мы рады сообщить, что наши поставки в продуктовый магазин успешно осуществлены. Благодаря этому, теперь вы можете найти наши продукты прямо в вашем любимом магазине. Мы работаем над тем, чтобы наши продукты были доступны везде, где они вам нужны.',
    //         longDescription: '',
    //         date: '10.05.2024',
    //         photos: [],
    //     },
    //     {
    //         id: '1212',
    //         title: 'Новые поставки',
    //         shortDescription:
    //             'Мы рады сообщить, что наши поставки в продуктовый магазин успешно осуществлены. Благодаря этому, теперь вы можете найти наши продукты прямо в вашем любимом магазине. Мы работаем над тем, чтобы наши продукты были доступны везде, где они вам нужны.',
    //         longDescription: '',
    //         date: '10.05.2024',
    //         photos: [],
    //     },
    //     {
    //         id: '1212',
    //         title: 'Новые поставки',
    //         shortDescription:
    //             'Мы рады сообщить, что наши поставки в продуктовый магазин успешно осуществлены. Благодаря этому, теперь вы можете найти наши продукты прямо в вашем любимом магазине. Мы работаем над тем, чтобы наши продукты были доступны везде, где они вам нужны.',
    //         longDescription: '',
    //         date: '10.05.2024',
    //         photos: [],
    //     },
    //     {
    //         id: '1212',
    //         title: 'Новые поставки',
    //         shortDescription:
    //             'Мы рады сообщить, что наши поставки в продуктовый магазин успешно осуществлены. Благодаря этому, теперь вы можете найти наши продукты прямо в вашем любимом магазине. Мы работаем над тем, чтобы наши продукты были доступны везде, где они вам нужны.',
    //         longDescription: '',
    //         date: '10.05.2024',
    //         photos: [],
    //     },
    // ]
    return (
        <section className="banner-new">
            <div className="banner-new__container">
                <h3 className="banner-new__main-title">Новости</h3>
                {props.data.map(({ title, innerHTML }, index) => (
                    <article className="banner-new__new" key={index}>
                        <h4 className="banner-new__new-title">
                            {title[0] + title.slice(1).toLocaleLowerCase()}
                        </h4>
                        <div
                            dangerouslySetInnerHTML={{
                                __html: innerHTML,
                            }}
                        ></div>
                        {/* <p className="banner-new__description"></p> */}
                        <p className="banner-new__footer-text">
                            Спасибо за вашу поддержку и оставайтесь с нами.
                        </p>
                        <div className="banner-new__footer">
                            <p className="banner-new__date">10.05.2024</p>
                            <button className="banner-new__btn">
                                <p className="banner-new__btn-text">
                                    Читать подробнее
                                </p>
                                <BtnArrowIcon className="banner-new__btn-icon" />
                            </button>
                        </div>
                        <div className="banner-new__divider"/>
                    </article>
                ))}
            </div>
        </section>
    )
}
