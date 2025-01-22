/* eslint-disable */

import { useRef, useState } from "react"
import Modal, { ModalProps } from "antd/lib/modal/index"

import Draggable, { DraggableData, DraggableEvent } from "react-draggable"

export const ModalDraggable = (props: ModalProps) => {
    const [disabled, setDisabled] = useState(false)
    const [bounds, setBounds] = useState({
        left: 0,
        top: 0,
        bottom: 0,
        right: 0,
    })
    const draggleRef = useRef(null)
    const onStart = (_event: DraggableEvent, uiData: DraggableData) => {
        const { clientWidth, clientHeight } = window.document.documentElement
        // @ts-ignore
        const targetRect = draggleRef.current?.getBoundingClientRect()

        if (!targetRect) {
            return
        }

        setBounds({
            left: -targetRect.left + uiData.x,
            right: clientWidth - (targetRect.right - uiData.x),
            top: -targetRect.top + uiData.y,
            bottom: clientHeight - (targetRect.bottom - uiData.y),
        })
    }

    return (
        <Modal
            {...props}
            title={
                <div
                    style={{
                        width: "100%",
                        cursor: "move",
                    }}
                    onMouseOver={() => {
                        if (disabled) {
                            setDisabled(false)
                        }
                    }}
                    onMouseOut={() => {
                        setDisabled(true)
                    }} // fix eslintjsx-a11y/mouse-events-have-key-events
                    // https://github.com/jsx-eslint/eslint-plugin-jsx-a11y/blob/master/docs/rules/mouse-events-have-key-events.md
                    onFocus={() => {}}
                    onBlur={() => {}} // end
                >
                    {props.title}
                </div>
            }
            modalRender={(modal) => (
                <Draggable
                    disabled={disabled}
                    bounds={bounds}
                    onStart={(event: any, uiData: any) =>
                        onStart(event, uiData)
                    }
                >
                    <div ref={draggleRef}>{modal}</div>
                </Draggable>
            )}
        ></Modal>
    )
}
