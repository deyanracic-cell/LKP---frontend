import React from "react"
import { Link } from "react-router-dom"
import { Spin } from "antd"

// import { commonApi } from "api/common/api"

import "./styles.css"

const response = {
    data: [
        {
            id: 1,
            title: "Видеокурс для оказание услуг на Суперсторах (торговый зал)",
            url: "/material/1",
        },
        {
            id: 2,
            title: "Видеокурс для оказание услуг на Супермаркетах от Самбери и Еврофреш",
            url: "/material/2",
        },
        {
            id: 3,
            title: "Видеокурс для оказание услуг на Дискаунтерах",
            url: "/material/3",
        },
        {
            id: 4,
            title: "Видеокурс для оказание услуг на Централизованном Производстве",
            url: "/material/4",
        },
    ],
}

export const EducationalMaterialsComponent: React.FC = () => {
    // todo remove mock and add api data
    // const { data: response, isFetching } = commonApi.endpoints.getBanners.useQuery()
    //
    // if (response?.data?.length === 0) {
    //     return <></>
    // }

    return (
        <div className="EducationalMaterials-wrapper">
            <div className="EducationalMaterials-container">
                <h3>Обучающий материал для сотрудников аутсорса</h3>
                <Spin spinning={false}>
                    <ol className="EducationalMaterials-list">
                        {response?.data?.map((el) => (
                            <li key={`educMat-${el.id}`}>
                                <Link
                                    className="EducationalMaterials-link"
                                    to={el.url}
                                >
                                    {el.title}
                                </Link>
                            </li>
                        ))}
                    </ol>
                </Spin>
            </div>
        </div>
    )
}
