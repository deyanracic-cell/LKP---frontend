import { FC } from 'react';

import { FormInstance, Modal } from 'antd';
import { ColumnsType } from 'antd/es/table';
import {
    IOutsourcingApplicationsTableRow,
    IOutsourcingEmployeesTableRow,
    ISelectedEmployees,
} from 'api/outsourcing/types';
import { BaseButton } from 'components/ui/BaseButton/BaseButton';
import { ButtonDashed } from 'components/ui/buttonDashed/buttonDashed';
import { TitleModal } from 'components/ui/titleModal/titleModal';
import dayjs from 'dayjs';
import isSameOrAfter from 'dayjs/plugin/isSameOrAfter';
import { ReactComponent as ModalCloseIcon } from 'icons/cancel.svg';
import type { TableProps as RcTableProps } from 'rc-table/lib/Table';
import { DatePickerOnChangeHandlerType } from 'types';

import OutsourcingApplicationLegend from '../../legend/legend';
import { OutsourcingApplicationRowAddFormComponent } from './rowForm';
import { OutsourcingApplicationRowAddTableComponent } from './rowTable';

import './styles.css';

dayjs.extend(isSameOrAfter);

interface IOutsourcingApplicationRowAddComponentProps {
    form: FormInstance;
    listEmployees: IOutsourcingEmployeesTableRow[];
    addRowRecord: IOutsourcingApplicationsTableRow;
    datePickerOnChangeHandler: DatePickerOnChangeHandlerType;
    changeTableEmployee: (employees: ISelectedEmployees[]) => void;
    columns: ColumnsType;
    tableRows: RcTableProps['data'];
    visible: boolean;
    isLoading: boolean;
    close: () => void;
    applyParameters: () => void;
    isDisabledBtnSendEmployees: boolean;
    resetTableData: () => void;
    endDate: string;
}

/**
 * Проверяет, можно ли редактировать смены в периоде.
 * Разрешено: если конечная дата периода >= сегодня (по местному времени пользователя).
 */
const isPeriodEditable = (endDate: string): boolean => {
    if (!endDate) return true;

    const todayLocal = dayjs().startOf('day');
    const periodEndDate = dayjs(endDate, 'DD.MM.YYYY').startOf('day');

    return periodEndDate.isSameOrAfter(todayLocal);
};

export const OutsourcingApplicationRowAddComponent: FC<
    IOutsourcingApplicationRowAddComponentProps
> = ({
    form,
    listEmployees,
    addRowRecord,
    datePickerOnChangeHandler,
    changeTableEmployee,
    columns,
    tableRows,
    visible,
    isLoading,
    close,
    applyParameters,
    isDisabledBtnSendEmployees,
    resetTableData,
    endDate,
}) => {
    const closeRowAddModal = () => {
        resetTableData();
        close();
    };

    return (
        <Modal
            className="modal OutsourcingApplicationRowAddComponent"
            centered
            keyboard={false}
            maskClosable={false}
            getContainer={false}
            forceRender
            title={
                <TitleModal
                    text={`${addRowRecord.shop}: ${addRowRecord.direction}, ${addRowRecord.typeWork}, ${addRowRecord.gender}`}
                />
            }
            open={visible}
            closeIcon={<ModalCloseIcon />}
            onCancel={closeRowAddModal}
            footer={
                <div className="OutsourcingApplicationRowAddComponent__btns">
                    <ButtonDashed
                        width={200}
                        text="Отмена"
                        key="close"
                        onClick={closeRowAddModal}
                    />
                    <BaseButton
                        width={200}
                        type="button"
                        disabled={
                            isLoading || isDisabledBtnSendEmployees || !isPeriodEditable(endDate)
                        }
                        key="save"
                        onClick={() => {
                            applyParameters();
                            resetTableData();
                        }}
                        text="Сохранить"
                    />
                </div>
            }
        >
            <OutsourcingApplicationRowAddFormComponent
                form={form}
                listEmployees={listEmployees}
                datePickerOnChangeHandler={datePickerOnChangeHandler}
                changeTableEmployee={changeTableEmployee}
            />
            <OutsourcingApplicationLegend redText="не назначен" greenText="назначен" />
            <OutsourcingApplicationRowAddTableComponent columns={columns} tableRows={tableRows} />
        </Modal>
    );
};
