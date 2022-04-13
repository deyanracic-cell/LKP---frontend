import React from 'react'
import { ReactComponent as ArrowRightIcon } from 'icons/arrow_right.svg'
import { ITransferProps } from 'types'

export const TransferComponent: React.FC<ITransferProps> = (props: ITransferProps) => {

    return (<ArrowRightIcon onClick={props.addInvoicesRowsRegister} style={{verticalAlign: 'middle', height: '100%', color: '#2B2B2B'}}/>
    )
}
