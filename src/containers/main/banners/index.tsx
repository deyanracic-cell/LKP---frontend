import { Carousel, Space, Typography } from 'antd'
import React from 'react'
import './styles.css'
import background from 'assets/images/background.jpg'
const { Title, Paragraph, Link, Text } = Typography

export const BannersContainer: React.FC = () => {
    const space = <span>&nbsp;</span>
    const tab = <span>&nbsp;&nbsp;&nbsp;&nbsp;</span>
    const props = {
        dots: true,
        infinite: true,
        speed: 2000,
        autoplay: true,
        fade: true,
        dotPosition: 'right',
        autoplaySpeed: 10000,
    }

    return (
        <div style={{ margin: '-5px' }}>
            <Carousel {...props} dotPosition="right">
                <div className="banner">
                    <img src={background} />
                    <Title type="secondary" level={4} className="banner-title">
                        Уважаемые партнеры!
                    </Title>
                    <Space direction="vertical" className="banner-text">
                        <Paragraph style={{ fontSize: 12 }}>
                            Сообщаем вам, что в личном кабинете разработан
                            сервис: {<Text mark>диспетчер документов</Text>}. С
                            помощью данного сервиса Вы можете: {<br />} {tab}-
                            отслеживать документы на контроле (попавшие в
                            стоп-оплату). Формировать реестры документов для
                            передачи в бухгалтерию.
                            {<br />} {tab}- отслеживать дату принятия документов
                            бухгалтером{<br />}
                            {tab}- отслеживать ошибки в документах{<br />}
                            Обращаем ваше внимание, что к сервису есть: {<br />}
                            1.{space}
                            {
                                <Link
                                    href="https://ant.design"
                                    target="_blank"
                                    style={{ color: 'darkblue' }}
                                >
                                    Инструкция по работе
                                </Link>
                            }
                            {space}
                            (глава 6, инструкции поставщика по ЛКП).{<br />} 2.
                            {space}
                            {
                                <Link
                                    href="https://ant.design"
                                    target="_blank"
                                    style={{ color: 'darkblue' }}
                                >
                                    Памятка от бухгалтерии
                                </Link>
                            }
                            , при каких ошибках и какие документы необходимо
                            предоставлять.
                        </Paragraph>
                    </Space>
                </div>
                <div className="banner">
                    <img src={background} />
                    <Title type="secondary" level={4} className="banner-title">
                        Уважаемые партнеры!
                    </Title>
                    <Space direction="vertical" className="banner-text">
                        <Paragraph style={{ fontSize: 12 }}>
                            Ставим Вас в известность о том, что с 6 ноября 2020
                            г. меняется процесс установки{<Text> </Text>}
                            {<Text mark>дополнительных мест продажи</Text>}
                            (стойки, холодильники и проч.) в магазинах
                            "Самбери". Новый алгоритм работы отражен в памятке
                            для поставщика. Все ДМП должны быть представлены в
                            магазин исключительно через зону приёмки. При
                            установке любого ДМП необходимо распечатать
                            специальный packing-лист, который Вы получите от
                            сотрудника ДТ, при согласовании заявки на
                            размещение. Без данного packing-листа размещение в
                            магазине доп. оборудования будет НЕ ВОЗМОЖНО!
                            {<br />}
                            Отказы магазина в размещении ДМП необходимо
                            фиксировать в пиьсменном виде. Иначе будет
                            считаться, что ДМП не было привезено в магазин.
                            {<br />}Требуйте от сотрудников зоны приёмки подпись
                            и комментарии на packing-листе.
                        </Paragraph>
                    </Space>
                </div>
            </Carousel>
        </div>
    )
}
