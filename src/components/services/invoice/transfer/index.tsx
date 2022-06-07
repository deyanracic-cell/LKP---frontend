import React, { Fragment } from 'react'
import { ReactComponent as ArrowRightIcon } from 'icons/arrow_right.svg'
import { ITransferProps } from 'types'
import { Button } from 'antd'

export const TransferComponent: React.FC<ITransferProps> = (props: ITransferProps) => {

    return (
            <Button 
                size='small'
                title='Добавить выбранные ПН в реестр'
                icon={<ArrowRightIcon style={{verticalAlign: 'inherit'}}/>} 
                onClick={props.addInvoicesRowsRegister} 
                type="primary"
                style={{top: '50%'}}
                // style={{verticalAlign: 'middle', color: '#2B2B2B'}}
                />
    )
}
