import { ReactComponent as ArrowRightIcon } from "icons/arrow_right.svg"
import { ReactComponent as CheckAllIcon } from "icons/check-all.svg"
import { ITransferProps } from "types"
import "./styles.css"
import { ButtonActionIcon } from "components/ui/buttonActionIcon/buttonActionIcon"

export const TransferComponent: React.FC<ITransferProps> = (
    props: ITransferProps
) => {
    return (
        <div className="TransferComponent">
            <ButtonActionIcon
                className="action-accept"
                title="Выбрать все на странице"
                icon={
                    <CheckAllIcon
                        style={{ verticalAlign: "inherit", fill: "white" }}
                    />
                }
                onClick={props.checkAllRow}
            />
            <ButtonActionIcon
                className="action-accept"
                title="Добавить выбранные ПН в реестр"
                icon={
                    <ArrowRightIcon
                        style={{
                            verticalAlign: "inherit",
                            fill: "white",
                            color: "white",
                        }}
                    />
                }
                onClick={props.addInvoicesRowsRegister}
            />
        </div>
    )
}
