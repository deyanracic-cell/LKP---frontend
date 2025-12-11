import React, { memo, useCallback, useMemo, useState } from 'react';
import { useSelector } from 'react-redux';

import { Button, Dropdown, Flex, Form, MenuProps, Modal, Tooltip } from 'antd';
import {
    useCreateMerchandisingTemplate,
    useDeleteMerchandisingTemplate,
    useUpdateMerchandisingTemplate,
} from 'api/merchandisingScheduleTemlates/api';
import { IMerchandisingScheduleTemplateDetail } from 'api/merchandisingScheduleTemlates/types';
import { Dayjs } from 'dayjs';
import { ReactComponent as BasketIcon } from 'icons/button-cancel-black.svg';
import { ReactComponent as PasteIntoFileIcon } from 'icons/paste-into-file.svg';
import { ReactComponent as PlusIcon } from 'icons/plus.svg';
import { IRootState } from 'redux/reducers/state';
import { useMerchandisingScheduleDetailPageActions } from 'redux/slices/merchandising';
import { getMerchandisingScheduleDetailSelectors } from 'selectors/merchandising/merchandisingScheduleDetailPageSelectors';

import { TitleModal } from '../../../../../ui/titleModal/titleModal';
import { MerchandisersModal } from '../MerchandisersModal/MerchandisersModal.async';
import { MerchandisingApplyTemplateModal } from '../MerchandisingApplyTemplateModal';
import { TemplateModal } from '../Templates/TemplateModal/TemplateModal';
import { TemplatesModal } from '../Templates/TemplatesModal/TemplatesModal';

interface MerchandisingScheduleActionsProps {
    className?: string;
    multiMode?: boolean;
    toggleMulti: () => void;
    addAllMerchandisers: () => void;
    canMultiSelect?: boolean;
    period: Dayjs | null | undefined;
    isAddAllLoading?: boolean;
    isNewSchedulePage?: boolean;
    disabled?: boolean;
}

export const MerchandisingScheduleActions = memo(
    ({
        className,
        multiMode,
        toggleMulti,
        addAllMerchandisers,
        canMultiSelect,
        period,
        isAddAllLoading,
        isNewSchedulePage,
        disabled,
    }: MerchandisingScheduleActionsProps) => {
        const supplierId = useSelector((state: IRootState) => {
            return state.user.currentSupplier.id;
        });
        const [form] = Form.useForm();
        const { setIsMerchandisersModalOpened, clearAllMerchandisers } =
            useMerchandisingScheduleDetailPageActions();
        const [isTemplateModalVisible, setIsTemplateModalVisible] = useState(false);
        const [isTemplatesModalVisible, setIsTemplatesModalVisible] = useState(false);
        const [isClearModalVisible, setIsClearModalVisible] = useState(false);

        const { isMerchandisersModalOpened } = useSelector(getMerchandisingScheduleDetailSelectors);

        const [selectedTemplate, setSelectedTemplate] = useState<
            IMerchandisingScheduleTemplateDetail | undefined
        >(undefined);

        const [createTemplate, { isLoading }] = useCreateMerchandisingTemplate();
        const [updateTemplate, { isLoading: isLoadingUpdate }] = useUpdateMerchandisingTemplate();
        const [deleteTemplate, { isLoading: isLoadingDelete }] = useDeleteMerchandisingTemplate();

        const loading = useMemo(() => {
            return isLoading || isLoadingUpdate || isLoadingDelete;
        }, [isLoading, isLoadingDelete, isLoadingUpdate]);

        const [isTemplateModalEdit, setIsTemplateModalEdit] = useState(false);

        const closeTemplateModal = useCallback(() => {
            setIsTemplateModalVisible(false);
        }, []);

        const onMerchandisersModalClose = () => {
            setIsMerchandisersModalOpened(false);
        };

        const closeTemplatesModal = useCallback(() => {
            setIsTemplatesModalVisible(false);
        }, []);

        const openCreateTemplateModal = useCallback(() => {
            form.resetFields();
            setIsTemplateModalEdit(false);
            setIsTemplateModalVisible(true);
        }, [form]);
        const [closeCreateModalAfterSave, setCloseCreateModalAfterSave] = useState(false);

        const save = useCallback(
            async ({
                payload,
            }: {
                payload: IMerchandisingScheduleTemplateDetail;
                openTemplatesModal?: boolean;
            }) => {
                // после создания открываем модалку со списком шаблона и устанавливаем созданный шаблон в выбранный
                if (!isTemplateModalEdit) {
                    const res = await createTemplate({
                        body: payload,
                        params: {
                            supplierId,
                        },
                    }).unwrap();

                    if (closeCreateModalAfterSave) {
                        form.resetFields();
                        setIsTemplateModalVisible(false);
                        setCloseCreateModalAfterSave(false);
                        return;
                    }

                    if (!closeCreateModalAfterSave) {
                        setIsTemplateModalVisible(false);
                        setSelectedTemplate(res.data);
                        setIsTemplatesModalVisible(true);
                    }
                } else {
                    await updateTemplate({
                        body: payload,
                        params: {
                            supplierId,
                        },
                    });
                    setIsTemplateModalVisible(false);
                    form.resetFields();
                    if (payload.guid) {
                        setSelectedTemplate(payload);
                    }
                    setIsTemplatesModalVisible(true);
                }
            },
            [
                closeCreateModalAfterSave,
                createTemplate,
                form,
                isTemplateModalEdit,
                supplierId,
                updateTemplate,
            ],
        );

        const onChangeTemplateModalOpen = useCallback(() => {
            setIsTemplateModalEdit(true);
            setIsTemplateModalVisible(true);
        }, []);

        const openMerchandisersModal = useCallback(() => {
            setIsMerchandisersModalOpened(true);
        }, [setIsMerchandisersModalOpened]);

        const onDelete = useCallback(() => {
            if (!selectedTemplate?.guid) return;
            deleteTemplate({
                body: {
                    deleteMark: true,
                    guid: selectedTemplate?.guid,
                    supplierId,
                },
            });
            form.resetFields();
            setIsTemplateModalEdit(false);
            setIsTemplateModalVisible(false);
        }, [deleteTemplate, form, selectedTemplate, supplierId]);

        const templateDropdownItems: MenuProps['items'] = useMemo(
            () => [
                {
                    key: 'create',
                    label: 'Создать шаблон',
                    icon: <PlusIcon />,
                    onClick: () => {
                        setCloseCreateModalAfterSave(true);
                        setIsTemplateModalVisible(true);
                    },
                },
                {
                    key: 'open',
                    label: 'Применить шаблон',
                    icon: <PasteIntoFileIcon />,
                    onClick: () => {
                        setIsTemplatesModalVisible(true);
                    },
                },
            ],
            [],
        );

        const [isApplyTemplateModalOpened, setIsApplyTemplateModalOpened] = useState(false);

        const onCloseApplyTemplateModal = () => {
            setIsApplyTemplateModalOpened(false);
        };

        const closeTemplatesModals = useCallback(() => {
            setIsApplyTemplateModalOpened(false);
            setIsTemplatesModalVisible(false);
            if (multiMode) {
                toggleMulti();
            }
        }, [multiMode, toggleMulti]);

        const clearSchedule = useCallback(() => {
            clearAllMerchandisers();
            // eslint-disable-next-line react-hooks/exhaustive-deps
        }, []);

        const handleConfirmClear = useCallback(() => {
            clearSchedule();
            setIsClearModalVisible(false);
        }, [clearSchedule]);

        const handleCancelClear = useCallback(() => {
            setIsClearModalVisible(false);
        }, []);

        return (
            <div className={className}>
                <Flex gap={20}>
                    <Button
                        icon={<PlusIcon />}
                        onClick={openMerchandisersModal}
                        disabled={disabled}
                    >
                        Добавить сотрудника
                    </Button>

                    <Dropdown
                        menu={{ items: templateDropdownItems }}
                        trigger={['click']}
                        placement="bottom"
                        disabled={disabled}
                    >
                        <Button icon={<PasteIntoFileIcon />} disabled={disabled}>
                            Шаблоны
                        </Button>
                    </Dropdown>

                    <Tooltip title="Для применения шаблона к графику">
                        <Button onClick={toggleMulti} disabled={disabled || !canMultiSelect}>
                            {multiMode ? 'Один выбор' : 'Выбрать несколько'}
                        </Button>
                    </Tooltip>

                    <Button
                        icon={<BasketIcon />}
                        onClick={() => setIsClearModalVisible(true)}
                        disabled={disabled}
                    >
                        Очистить график
                    </Button>
                </Flex>

                <TemplatesModal
                    zIndex={500}
                    width="600px"
                    title={<TitleModal text="Шаблоны" />}
                    centered
                    open={isTemplatesModalVisible}
                    onCancel={closeTemplatesModal}
                    onOpenCreateTemplateModal={openCreateTemplateModal}
                    selectedTemplate={selectedTemplate}
                    setSelectedTemplate={setSelectedTemplate}
                    onChangeTemplateModalOpen={onChangeTemplateModalOpen}
                    setIsApplyTemplateModalOpened={(val) => setIsApplyTemplateModalOpened(val)}
                />

                <Modal
                    open={isClearModalVisible}
                    title="Очистить график?"
                    okText="Да, очистить"
                    cancelText="Отмена"
                    okType="danger"
                    onCancel={handleCancelClear}
                    onOk={handleConfirmClear}
                    centered
                >
                    Все данные графика будут безвозвратно удалены. Вы уверены, что хотите
                    продолжить?
                </Modal>

                <TemplateModal
                    visible={isTemplateModalVisible}
                    onClose={closeTemplateModal}
                    onSave={save}
                    isEdit={isTemplateModalEdit}
                    selectedTemplate={selectedTemplate}
                    isLoading={loading}
                    form={form}
                    onDelete={onDelete}
                />

                <MerchandisersModal
                    visible={isMerchandisersModalOpened}
                    onClose={onMerchandisersModalClose}
                    addAllMerchandisers={addAllMerchandisers}
                    isAddAllLoading={isAddAllLoading}
                    isNewSchedulePage={isNewSchedulePage}
                />

                <MerchandisingApplyTemplateModal
                    open={isApplyTemplateModalOpened}
                    selectedTemplate={selectedTemplate}
                    onCancel={onCloseApplyTemplateModal}
                    closeTemplatesModals={closeTemplatesModals}
                    period={period}
                />
            </div>
        );
    },
);
