/* eslint-disable */

// import React, {createRef, useRef } from 'react'
import { Modal, Button, Checkbox, Spin, Row, Col } from "antd"
import { IUser } from "types"
import "./styles.css"
import Reaptcha from "reaptcha"
import environment from "config"

const CheckboxGroup = Checkbox.Group

interface LegatimacyModalProps {
    user: IUser
    onChange(list: any): void
    onCheckAllChange(e: any): void
    onSubmit(): void
    checkedList: any
    setCheckedList: any
    indeterminate: boolean
    checkAll: boolean
    setCheckAll: any
    plainOptions: { value: never; label: JSX.Element }[]
    reCapthca: boolean
    setReCapthca: any
    // logout(): void,
    visibleModal: boolean
    setVisibleModal(e: boolean): any
    loading: boolean
    setLoading(loading: boolean): any
    captchaRef: any
}

export const LegitimacyComponent: React.FC<LegatimacyModalProps> = (props) => {
    return (
        <Modal
            open={props.visibleModal}
            title="Юридическая легитимность"
            width={"80%"}
            closable={false}
            footer={[
                <Checkbox
                    key="all"
                    indeterminate={props.indeterminate}
                    onChange={props.onCheckAllChange}
                    checked={props.checkAll}
                >
                    Выбрать все пункты
                </Checkbox>,
                <Button
                    key="submit"
                    type="primary"
                    onClick={props.onSubmit}
                    disabled={
                        !props.reCapthca || !props.checkAll ? true : false
                    }
                    title={
                        !props.reCapthca || !props.checkAll
                            ? "Подтвердите, что вы не робот и выберите все пункты соглашения"
                            : ""
                    }
                >
                    Подтвердить
                </Button>,
                <Button
                    key="cancel"
                    type="primary"
                    onClick={() => props.setVisibleModal(false)}
                    disabled={!props.reCapthca}
                    title={
                        !props.reCapthca ? "Подтвердите, что вы не робот" : ""
                    }
                >
                    Не согласен
                </Button>,
            ]}
        >
            <Spin spinning={props.loading}>
                {/* <CheckboxGroup
          options={props.plainOptions}
          value={props.checkedList}
          onChange={props.onChange}
        ></CheckboxGroup> */}

                <Checkbox.Group
                    style={{ width: "100%" }}
                    onChange={props.onChange}
                    value={props.checkedList}
                >
                    <Row gutter={[16, 24]}>
                        {props.plainOptions.map((o) => (
                            <Col key={o.value} span={12}>
                                <Checkbox value={o.value}>{o.label}</Checkbox>
                            </Col>
                        ))}
                    </Row>
                </Checkbox.Group>
                <div className="captcha">
                    <br />
                    <Reaptcha
                        ref={props.captchaRef}
                        sitekey={environment.default.SITE_KEY}
                        onVerify={props.setReCapthca}
                        onRender={() => props.setLoading(false)}
                        // size="invisible"
                    />
                </div>
            </Spin>
        </Modal>
    )
}
