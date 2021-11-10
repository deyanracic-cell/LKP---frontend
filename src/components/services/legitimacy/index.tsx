// import React, {createRef, useRef } from 'react'
import { Modal, Button, Checkbox, Row, Col } from 'antd'
import { IUser } from 'types'
import './styles.css'
import ReCAPTCHA from "react-google-recaptcha"

const CheckboxGroup = Checkbox.Group;

interface LegatimacyModalProps{
    user: IUser,
    onChange(list: any): void,
    onCheckAllChange(e: any): void,
    onSubmit(): void,
    checkedList: any,
    setCheckedList: any,
    indeterminate: boolean,
    checkAll:boolean,
    setCheckAll:any,
    plainOptions:any,
    reCapthca: boolean,
    setReCapthca: any,
    // logout(): void,
    visibleModal: boolean,
    setVisibleModal(e: boolean): any
}

export default function LegitimacyComponent(props: LegatimacyModalProps) {
    return (
        <Modal
          visible={props.visibleModal}
          title="Юридическая легитимность"
          width={'80%'}
          closable={false}
          footer={[
            <Checkbox indeterminate={props.indeterminate} onChange={props.onCheckAllChange} checked={props.checkAll}>
                Выбрать все пункты
            </Checkbox>,
            <Button key="submit" type="primary" onClick={props.onSubmit}  
            disabled={!props.reCapthca || !props.checkAll ? true : false}
            title={!props.reCapthca || !props.checkAll ? 'Подтвердите, что вы не робот и выберите все пункты соглашения' : ''}
            >
              Подтвердить
            </Button>,
            <Button key="submit" type="primary" onClick={() => props.setVisibleModal(false)}
            disabled={!props.reCapthca}
            title={!props.reCapthca ? 'Подтвердите, что вы не робот' : ''}
            >
              Не согласен
            </Button>
          ]}
        >
         <CheckboxGroup options={props.plainOptions} value={props.checkedList} onChange={props.onChange} >
         </CheckboxGroup>
         <div className="captcha">
                  <ReCAPTCHA
                    sitekey="6LfOavQcAAAAAD7x7Jcm1dIvN1oSFQ4DBmsVe3KL"
                    onChange={props.setReCapthca}
                  />
          </div>
        </Modal>
    )
}
