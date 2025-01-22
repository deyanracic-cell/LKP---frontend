/* eslint-disable */

import { Input, Modal, Typography } from "antd"
import React from "react"
import { UserActionFormPropsType } from "types"
import { SelectBatchParameters } from "./selectBatchParameters"
import { SelectReasons } from "./selectReasons"
import "./styles.css"
import { BaseButton } from "components/ui/BaseButton/BaseButton"
import { ButtonDashed } from "components/ui/buttonDashed/buttonDashed"
import { ReactComponent as CloseIcon } from "../../../../icons/cancel-icon.svg"
import { TitleModal } from "components/ui/titleModal/titleModal"

const { Title } = Typography
const { TextArea } = Input

export const UserActionForm: React.FC<UserActionFormPropsType> = (props) => {
    if (props.actionType === "investigation") {
        return (
            <Modal
                className="modal Action"
                title={<TitleModal text="Выяснение причин" />}
                centered
                open={props.actionVisible}
                footer={[
                    <div className="Action__footer-container">
                        <ButtonDashed
                            text="Отмена"
                            onClick={props.handleButtonClick}
                            width={194}
                        />
                        <BaseButton
                            text="Применить"
                            type="button"
                            onClick={props.handleButtonClick}
                            width={250}
                        />
                    </div>,
                ]}
                onCancel={props.handleButtonClick}
                closeIcon={<CloseIcon />}
            >
                <Title level={5}>Применить для</Title>
                <SelectBatchParameters
                    batchParametersRequest={props.batchParametersRequest}
                    setBatchParameterValue={props.setBatchParameterValue}
                    batchParameterValue={props.batchParameterValue}
                />
            </Modal>
        )
    } else {
        return (
            <Modal
                className="modal Action"
                title={<TitleModal text="Подтвердить/оспорить недопоставку" />}
                centered
                open={props.actionVisible}
                footer={[
                    <div className="Action__footer-container">
                        <ButtonDashed
                            text="Отмена"
                            onClick={props.handleButtonClick}
                            width={194}
                        />
                        <BaseButton
                            text="Применить"
                            type="button"
                            onClick={props.handleButtonClick}
                            width={250}
                        />
                    </div>,
                ]}
                //onOk={handleButtonClick}
                closeIcon={<CloseIcon />}
                onCancel={props.handleButtonClick}
            >
                <p className="Action__subtitle">Причина недопоставки</p>
                <SelectReasons
                    reasonId={props.reasonId}
                    setReasonValue={props.setReasonValue}
                />
                {/* <Select
          className="select-reason"
          showSearch
          placeholder="Укажите причину"
          optionFilterProp="children"
          filterOption={(input, option) => inputContainOption(input, option)}
          filterSort={(optionA, optionB) =>
            optionA && optionB && optionA.children && optionB.children
              ? optionA.children
                  .toString()
                  .toLowerCase()
                  .localeCompare(optionB.children.toString().toLowerCase())
              : 0
          }
          value={props.reasonId}
          onChange={(value) => props.setReasonValue(value)}
        >
          {props.reasons.map((reason) => (
            <Option key={reason.id} value={reason.id}>
              {reason.value}
            </Option>
          ))}
        </Select> */}
                <p />
                <p className="Action__subtitle">Комментарий</p>
                <TextArea
                    className="Action__textarea"
                    rows={3}
                    value={props.commentValue}
                    onChange={(event) => {
                        props.setCommentValue(event.target.value)
                    }}
                />
                <p />
                <p className="Action__subtitle">Применить для</p>
                <SelectBatchParameters
                    batchParametersRequest={props.batchParametersRequest}
                    setBatchParameterValue={props.setBatchParameterValue}
                    batchParameterValue={props.batchParameterValue}
                />
                {/* <Select
                    className="select-batchParameters"
                    placeholder="Укажите операцию"
                    value={props.batchParameterValue}
                    onChange={(value) => {
                        props.setBatchParameterValue(value)
                    }}
                >
                    {props.batchParameters.map((param) => (
                        // @ts-ignore
                        <Option key={param.id}>{param.value}</Option>
                    ))}
                </Select> */}
            </Modal>
        )
    }
}
