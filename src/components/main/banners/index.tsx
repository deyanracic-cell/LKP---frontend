/* eslint-disable */

import { Modal } from "antd/lib"
import { ReactComponent as BtnArrowIcon } from "../../../icons/btn-arrow-icon.svg"
import { ReactComponent as ModalCloseIcon } from "../../../icons/modal-close-icon.svg"

import "./styles.css"
import { IBanner } from "api/common/types"
import { useState } from "react"

interface IBannerProps {
    data: IBanner[]
    userCurrentSupplier?: string
}

export const Banner: React.FC<IBannerProps> = (props) => {
    const [isModalVisible, setIsModalVisible] = useState(false)
    const [selectedNews, setSelectedNews] = useState<{
        title: string
        content: string
    } | null>(null)

    const showModal = (title: string, innerHTML: string) => {
        setSelectedNews({ title, content: innerHTML })
        setIsModalVisible(true)
    }

    const handleCancel = () => {
        setIsModalVisible(false)
    }

    return (
        <>
            <section
                className={`banner-new ${
                    props.userCurrentSupplier ? "" : "banner-new_vh"
                }`}
            >
                <div className="banner-new__container">
                    <h3 className="banner-new__main-title">Новости</h3>
                    {props.data.map(({ title, innerHTML }, index) => (
                        <article className="banner-new__new" key={index}>
                            <h4 className="banner-new__new-title">
                                {title[0] + title.slice(1).toLocaleLowerCase()}
                            </h4>
                            <div
                                className="banner-new__new-content"
                                dangerouslySetInnerHTML={{
                                    __html: innerHTML,
                                }}
                            ></div>
                            {/* <p className="banner-new__footer-text">
                                Спасибо за вашу поддержку и оставайтесь с нами.
                            </p> */}
                            <div className="banner-new__footer">
                                <p className="banner-new__date">10.05.2024</p>
                                <button
                                    className="banner-new__btn"
                                    onClick={() => showModal(title, innerHTML)}
                                >
                                    <p className="banner-new__btn-text">
                                        Читать подробнее
                                    </p>
                                    <BtnArrowIcon className="banner-new__btn-icon" />
                                </button>
                            </div>
                            <div className="banner-new__divider" />
                        </article>
                    ))}
                </div>
            </section>
            <Modal
                width="560px"
                // centered={true}
                title={
                    selectedNews?.title
                        ? selectedNews.title[0] +
                          selectedNews.title.slice(1).toLocaleLowerCase()
                        : ""
                }
                visible={isModalVisible}
                onCancel={handleCancel}
                className="banner-new__modal"
                footer={null}
                closeIcon={<ModalCloseIcon />}
            >
                <div
                    dangerouslySetInnerHTML={{
                        __html: selectedNews?.content || "",
                    }}
                ></div>
            </Modal>
        </>
    )
}
