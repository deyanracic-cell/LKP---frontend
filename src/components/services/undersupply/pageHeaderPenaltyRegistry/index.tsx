import { FC } from 'react';
import { useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';

import { PageHeader } from '@ant-design/pro-layout';
import { PenaltyRegistryResponse } from 'api/undersupply/types';
import { authorizedServices, Services } from 'base/router';
import { ButtonDashed } from 'components/ui/buttonDashed/buttonDashed';
import { ButtonIcon } from 'components/ui/buttonIcon/buttonIcon';
import { TitlePage } from 'components/ui/titlePage/titlePage';
import { ReactComponent as FilterIcon } from 'icons/btn-filter.svg';
import { ReactComponent as ManualIcon } from 'icons/btn-instruction.svg';
import { ReactComponent as RefreshIcon } from 'icons/btn-refresh.svg';
import { ReactComponent as DowloadIcon } from 'icons/dowload-black.svg';
import { IRootState } from 'redux/reducers/state';

import { downloadExcelPenaltyRegistry } from '../exportExcel/penaltyRegistry';

import './style.css';

interface IPageHeaderPenaltyRegistryFormProps {
    refreshTableContent: () => void;
    onOpenFiltersModal: () => void;
    tableContent: PenaltyRegistryResponse[];
}

const PageHeaderPenaltyRegistryForm: FC<IPageHeaderPenaltyRegistryFormProps> = ({
    refreshTableContent,
    onOpenFiltersModal,
    tableContent,
}) => {
    const navigate = useNavigate();
    const roles = useSelector((state: IRootState) => state.user.roles);
    const authServices = authorizedServices(roles);
    const instruction = useSelector(
        (state: IRootState) => state.common.instruction.penaltyregistry,
    );

    const handleDownload = async () => {
        await downloadExcelPenaltyRegistry(tableContent);
    };

    return (
        <PageHeader
            className="site-page-header PageHeaderPenaltyRegistryForm"
            backIcon={false}
            title={
                <div className="PageHeaderPenaltyRegistryForm__header-container">
                    <TitlePage title="Реестр штрафов" />
                    <ButtonDashed
                        text="Скачать"
                        icon={<DowloadIcon />}
                        className="PageHeaderPenaltyRegistryForm__download"
                        onClick={handleDownload}
                    />
                </div>
            }
            extra={
                <div className="PageHeaderPenaltyRegistryForm__container">
                    <div className="PageHeaderPenaltyRegistryForm__btns">
                        <ButtonIcon
                            title="Фильтры"
                            className="button-filter"
                            icon={<FilterIcon />}
                            onClick={onOpenFiltersModal}
                        />
                        <ButtonIcon
                            title="Обновить"
                            className="button-refresh"
                            icon={<RefreshIcon />}
                            onClick={refreshTableContent}
                        />
                        {instruction && (
                            <a
                                key="instruction"
                                download
                                target="_blank"
                                rel="noreferrer"
                                href={instruction}
                            >
                                <ButtonIcon title="Инструкция" icon={<ManualIcon />} />
                            </a>
                        )}
                    </div>
                    {authServices.has(Services.supplierUndersupply) && (
                        <ButtonDashed
                            text="Назад"
                            onClick={() =>
                                navigate(authServices.get(Services.supplierUndersupply).path)
                            }
                            className="PageHeaderPenaltyRegistryForm__back invoice"
                        />
                    )}
                </div>
            }
        />
    );
};

export default PageHeaderPenaltyRegistryForm;
