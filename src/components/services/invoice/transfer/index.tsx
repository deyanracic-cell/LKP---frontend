/* eslint-disable */

import { ReactComponent as ArrowRightIcon } from "icons/arrow_right.svg"
import { ReactComponent as CheckAllIcon } from "icons/check-all.svg"
import { ITransferProps } from "types"
import { Button } from "antd"

export const TransferComponent: React.FC<ITransferProps> = (
    props: ITransferProps
) => {
    return (
        <>
            <Button
                size="small"
                title="Выбрать все на странице"
                icon={
                    <CheckAllIcon
                        style={{ verticalAlign: "inherit", fill: "white" }}
                    />
                }
                onClick={props.checkAllRow}
                type="primary"
                style={{ top: "50%" }}
            />
            <br></br>
            <Button
                size="small"
                title="Добавить выбранные ПН в реестр"
                icon={<ArrowRightIcon style={{ verticalAlign: "inherit" }} />}
                onClick={props.addInvoicesRowsRegister}
                type="primary"
                style={{ top: "50%" }}
            />
        </>
    )
}
