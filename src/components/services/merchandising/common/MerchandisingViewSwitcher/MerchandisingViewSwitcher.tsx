import React, { useCallback, useEffect, useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';

import { Button, Flex, Modal } from 'antd';

import { ReactComponent as ModalCloseIcon } from '../../../../../icons/cancel.svg';
import { classNames } from '../../../../../utils/classNames/classNames';
import { BaseButton } from '../../../../ui/BaseButton/BaseButton';

interface MerchandisingTabsProps {
    confirmOnNavigate?: boolean;
    onConfirm?: () => Promise<boolean> | boolean;
}

// eslint-disable-next-line no-shadow
enum Tab {
    schedule = 'schedule',
    merchandisers = 'merchandisers',
}

interface MerchandisingTabItem {
    value: string;
    content: string;
    link: string;
}

const tabs: MerchandisingTabItem[] = [
    {
        value: Tab.schedule,
        content: 'Графики',
        link: '/services/merchandising',
    },
    {
        value: Tab.merchandisers,
        content: 'Сотрудники',
        link: '/services/merchandising/merchandisers',
    },
];

export const MerchandisingViewSwitcher = ({
    confirmOnNavigate,
    onConfirm,
}: MerchandisingTabsProps) => {
    const { pathname } = useLocation();

    const navigate = useNavigate();

    const [visible, setVisible] = useState(false);
    const [currentTab, setCurrentTab] = useState(tabs[0]);

    useEffect(() => {
        const foundTab = tabs.find((tab) => tab.link === pathname);
        if (foundTab) {
            setCurrentTab(foundTab);
        }
    }, [pathname]);

    const handleClick = useCallback(
        (tab: MerchandisingTabItem) => () => {
            if (!tab.link) return;
            if (!confirmOnNavigate) {
                navigate(tab.link);
                return;
            }

            setCurrentTab(tab);
            setVisible(true);
        },
        [confirmOnNavigate, navigate],
    );

    const [pending, setPending] = useState(false);
    const confirmHandler = useCallback(async () => {
        if (!currentTab.link) return;

        let ok = true;
        if (confirmOnNavigate && onConfirm) {
            try {
                setPending(true);
                ok = await onConfirm();
            } finally {
                setPending(false);
            }
        }

        if (ok) {
            setVisible(false);
            navigate(currentTab.link);
        }
    }, [confirmOnNavigate, onConfirm, currentTab, navigate]);

    const close = useCallback(() => {
        setVisible(false);
    }, []);

    const navigateWithoutSave = useCallback(() => {
        setVisible(false);
        navigate(currentTab.link);
    }, [currentTab.link, navigate]);

    return (
        <>
            <Flex gap={10} align="center">
                {tabs.map((tab) => {
                    const isSelected = pathname === tab.link;
                    return (
                        <div key={tab.value}>
                            <BaseButton
                                text={tab.content}
                                type="button"
                                className={classNames('border-r20', {
                                    'not-active': !isSelected,
                                })}
                                onClick={handleClick(tab)}
                            />
                        </div>
                    );
                })}
            </Flex>
            <Modal
                className={classNames('modal')}
                width="800px"
                centered
                keyboard={false}
                maskClosable={false}
                onCancel={close}
                open={visible}
                getContainer={false}
                footer={null}
                closeIcon={<ModalCloseIcon />}
                style={{
                    maxWidth: '800px',
                }}
            >
                <Flex vertical gap={20}>
                    <h2 style={{ marginTop: 0 }}>Сохранить изменения?</h2>
                    <Flex justify="space-between" gap={20}>
                        <Button onClick={close}>Отмена</Button>
                        <Button onClick={navigateWithoutSave} style={{ marginLeft: 'auto' }}>
                            Перейти в <b>{currentTab.content}</b> без сохранения
                        </Button>
                        <Button
                            style={{ backgroundColor: 'var(--COLOR_GREEN_BUTTON)', color: '#fff' }}
                            onClick={confirmHandler}
                            loading={pending}
                            disabled={pending}
                        >
                            Сохранить и перейти в <b>{currentTab.content}</b>
                        </Button>
                    </Flex>
                </Flex>
            </Modal>
        </>
    );
};
