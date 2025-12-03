import React, { memo, useCallback, useEffect, useMemo, useState } from 'react';
import { useSelector } from 'react-redux';

import type { ModalProps } from 'antd';
import { Button, Flex, Input, Modal, Radio, RadioChangeEvent, Spin, Tooltip } from 'antd';
import { useGetAllMerchandisingTemplates } from 'api/merchandisingScheduleTemlates/api';
import { IMerchandisingScheduleTemplateDetail } from 'api/merchandisingScheduleTemlates/types';
import { ReactComponent as ModalCloseIcon } from 'icons/cancel.svg';
import { IRootState } from 'redux/reducers/state';
import { getMerchandisingScheduleDetailSelectors } from 'selectors/merchandising/merchandisingScheduleDetailPageSelectors';

type OnCancelArg = Parameters<NonNullable<ModalProps['onCancel']>>[0];

interface TemplatesModalProps extends ModalProps {
    className?: string;
    onOpenCreateTemplateModal: () => void;
    selectedTemplate: IMerchandisingScheduleTemplateDetail | undefined;
    setSelectedTemplate: (value: IMerchandisingScheduleTemplateDetail | undefined) => void;
    onChangeTemplateModalOpen: () => void;
    setIsApplyTemplateModalOpened: (val: boolean) => void;
}

export const TemplatesModal = memo((props: TemplatesModalProps) => {
    const {
        className,
        onOpenCreateTemplateModal,
        selectedTemplate,
        setSelectedTemplate,
        onChangeTemplateModalOpen,
        setIsApplyTemplateModalOpened,
        ...otherProps
    } = props;

    const supplierId = useSelector((state: IRootState) => {
        return state.user.currentSupplier.id;
    });

    const { selectedWorkingHours } = useSelector(getMerchandisingScheduleDetailSelectors);

    const { data: templates, isLoading } = useGetAllMerchandisingTemplates(
        { supplierId },
        { skip: !supplierId || !otherProps.open, refetchOnMountOrArgChange: true },
    );

    const onChangeHandler = useCallback(
        (e: RadioChangeEvent) => {
            setSelectedTemplate(e.target.value);
        },
        [setSelectedTemplate],
    );

    const hasData = (templates?.data?.length ?? 0) > 0;
    const buttons = useMemo(() => {
        return [
            {
                label: 'Создать',
                onClick: () => {
                    // открываем модалку шаблона для создания
                    onOpenCreateTemplateModal();
                },
                disabled: false,
                tooltipText: null,
            },
            {
                label: 'Изменить',
                onClick: () => {
                    // открываем модалку шаблона для изменения
                    onChangeTemplateModalOpen();
                },
                disabled: !selectedTemplate,
                tooltipText: !selectedTemplate ? 'Выберите шаблон' : null,
            },
            {
                label: 'Применить',
                onClick: () => {
                    setIsApplyTemplateModalOpened(true);
                },
                disabled: !selectedTemplate || !selectedWorkingHours.length,
                tooltipText: !selectedTemplate
                    ? 'Выберите шаблон'
                    : !selectedWorkingHours.length
                      ? 'Выберите сотрудников'
                      : null,
            },
        ];
    }, [
        onChangeTemplateModalOpen,
        onOpenCreateTemplateModal,
        selectedTemplate,
        selectedWorkingHours.length,
        setIsApplyTemplateModalOpened,
    ]);

    const onCancel = React.useCallback(
        (e: OnCancelArg) => {
            setSelectedTemplate(undefined);
            otherProps.onCancel?.(e); // ← пробрасываем событие
        },
        [setSelectedTemplate, otherProps],
    );

    // -------- Поиск --------
    const [query, setQuery] = useState('');
    // очищаем поиск при закрытии модалки
    useEffect(() => {
        if (!otherProps.open) setQuery('');
    }, [otherProps.open]);

    const filtered = useMemo(() => {
        const list = templates?.data ?? [];
        const q = query.trim().toLowerCase();
        if (!q) return list;
        return list.filter((item) => item.name.toLowerCase().includes(q));
    }, [templates?.data, query]);

    return (
        <Modal
            className={`modal ${className}`}
            keyboard={false}
            maskClosable={false}
            footer={null}
            closeIcon={<ModalCloseIcon />}
            styles={{
                body: {
                    height: '70vh',
                    overflow: 'hidden',
                    display: 'flex',
                    flexDirection: 'column',
                    paddingRight: 0,
                },
            }}
            style={{ maxWidth: 'initial' }}
            {...otherProps}
            onCancel={onCancel}
        >
            <Flex vertical gap={20} style={{ height: '100%' }}>
                <Flex gap={20}>
                    {buttons.map((button) => (
                        <Tooltip title={button.tooltipText}>
                            <Button
                                key={button.label}
                                onClick={button.onClick}
                                disabled={button.disabled}
                            >
                                {button.label}
                            </Button>
                        </Tooltip>
                    ))}
                </Flex>

                {hasData && (
                    <Input
                        allowClear
                        placeholder="Поиск по названию"
                        value={query}
                        onChange={(e) => setQuery(e.target.value)}
                    />
                )}

                {!hasData && !isLoading && (
                    <span>У вас пока нет шаблонов. Нажмите „Создать“, чтобы добавить первый</span>
                )}

                {isLoading && <Spin spinning={isLoading} />}

                {templates && (
                    <div
                        style={{
                            flex: '1 1 auto',
                            minHeight: 0,
                            overflowY: 'auto',
                            paddingRight: '20px',
                        }}
                    >
                        <Radio.Group value={selectedTemplate} onChange={onChangeHandler}>
                            <Flex vertical gap={10}>
                                {filtered.map((item) => (
                                    <div key={item.guid} data-guid={item.guid}>
                                        <Radio value={item} style={{ maxWidth: 'max-content' }}>
                                            {item.name}
                                        </Radio>
                                    </div>
                                ))}
                            </Flex>
                        </Radio.Group>
                    </div>
                )}
            </Flex>
        </Modal>
    );
});
