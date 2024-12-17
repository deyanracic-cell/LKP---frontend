import { commonApi } from 'api/common/api'
import { ReactComponent as BtnArrowIcon} from '../../../icons/btn-arrow-icon.svg';
import './styles.css'

export const Banner: React.FC = () => {
    const { data: response } = commonApi.endpoints.getBanners.useQuery()

    if (!response || !response.data || response.data.length === 0) return <></>
    const mockData = [
        {
            id: '1212',
            title: 'Новые поставки',
            shortDescription:
                'Мы рады сообщить, что наши поставки в продуктовый магазин успешно осуществлены. Благодаря этому, теперь вы можете найти наши продукты прямо в вашем любимом магазине. Мы работаем над тем, чтобы наши продукты были доступны везде, где они вам нужны.',
            longDescription: '',
            date: '10.05.2024',
            photos: [],
        },
        {
            id: '1212',
            title: 'Новые поставки',
            shortDescription:
                'Мы рады сообщить, что наши поставки в продуктовый магазин успешно осуществлены. Благодаря этому, теперь вы можете найти наши продукты прямо в вашем любимом магазине. Мы работаем над тем, чтобы наши продукты были доступны везде, где они вам нужны.',
            longDescription: '',
            date: '10.05.2024',
            photos: [],
        },
        {
            id: '1212',
            title: 'Новые поставки',
            shortDescription:
                'Мы рады сообщить, что наши поставки в продуктовый магазин успешно осуществлены. Благодаря этому, теперь вы можете найти наши продукты прямо в вашем любимом магазине. Мы работаем над тем, чтобы наши продукты были доступны везде, где они вам нужны.',
            longDescription: '',
            date: '10.05.2024',
            photos: [],
        },
        {
            id: '1212',
            title: 'Новые поставки',
            shortDescription:
                'Мы рады сообщить, что наши поставки в продуктовый магазин успешно осуществлены. Благодаря этому, теперь вы можете найти наши продукты прямо в вашем любимом магазине. Мы работаем над тем, чтобы наши продукты были доступны везде, где они вам нужны.',
            longDescription: '',
            date: '10.05.2024',
            photos: [],
        },
    ]
    return (
        <section className="banner-new">
            <div className="banner-new__container">
                <h3 className="banner-new__main-title">Новости</h3>
                {mockData.map(({ id, title, shortDescription, date }) => (
                    <article className="banner-new__new" key={id}>
                        <h4 className="banner-new__new-title">{title}</h4>
                        <p className="banner-new__description">
                            {shortDescription}
                        </p>
                        <p className="banner-new__footer-text">
                            Спасибо за вашу поддержку и оставайтесь с нами.
                        </p>
                        <div className="banner-new__footer">
                            <p className="banner-new__date">{date}</p>
                            <button className="banner-new__btn">
                                <p className="banner-new__btn-text">
                                    Читать подробнее
                                </p>
                                <BtnArrowIcon className="banner-new__btn-icon" />
                            </button>
                        </div>
                    </article>
                ))}
            </div>
        </section>
    )
}
