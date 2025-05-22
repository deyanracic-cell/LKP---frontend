import React from "react"
import { Link } from "react-router-dom"
import { Spin } from "antd"

import { commonApi } from "api/common/api"

import "./styles.css"

export const EducationalMaterialsComponent: React.FC = () => {
    const {
        data: response,
        isLoading,
        isFetching,
    } = commonApi.endpoints.getTutorials.useQuery()
    const tutorials = response?.data || []

    return (
        <div className="EducationalMaterials-wrapper">
            <div className="EducationalMaterials-container">
                <h3>Обучающий материал для сотрудников аутсорса</h3>
                <Spin spinning={isLoading || isFetching}>
                    {tutorials.length > 0 && (
                        <ol className="EducationalMaterials-list">
                            {tutorials.map((el) => (
                                <li key={`educMat-${el.id}`}>
                                    <Link
                                        className="EducationalMaterials-link"
                                        to={el.url}
                                        target="_blank"
                                    >
                                        {el.title}
                                    </Link>
                                </li>
                            ))}
                        </ol>
                    )}
                    {!isLoading && !isFetching && tutorials.length === 0 && (
                        <span className="EducationalMaterials-not-data">
                            Нет обучающих материалов.
                        </span>
                    )}
                </Spin>
            </div>
        </div>
    )
}
