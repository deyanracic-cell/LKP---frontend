/* eslint-disable */
import { FC, useCallback } from 'react';

import { CopyOutlined } from '@ant-design/icons';
import { Button, Input, message, Modal } from 'antd';

interface IRedirectToOneCModalProps {
    isOpen: boolean;
    closeModal: () => void;
}

const MOCK_ONE_C_CREDENTIALS = {
    login: 'supplier_login',
    password: 'EncryptedPassword123',
};

const RedirectToOneCModal: FC<IRedirectToOneCModalProps> = ({ isOpen, closeModal }) => {
    const fallbackCopy = useCallback((value: string) => {
        if (typeof document === 'undefined') {
            throw new Error('Clipboard is not available');
        }

        const textarea = document.createElement('textarea');
        textarea.value = value;
        textarea.style.position = 'fixed';
        textarea.style.opacity = '0';
        document.body.appendChild(textarea);
        textarea.focus();
        textarea.select();
        document.execCommand('copy');
        document.body.removeChild(textarea);
    }, []);

    const copyToClipboard = useCallback(
        async (value: string) => {
            try {
                if (typeof navigator !== 'undefined' && navigator?.clipboard?.writeText) {
                    await navigator.clipboard.writeText(value);
                } else {
                    fallbackCopy(value);
                }
                message.success('Скопировано');
            } catch (error) {
                message.error('Не удалось скопировать');
            }
        },
        [fallbackCopy],
    );

    return (
        <Modal
            open={isOpen}
            onCancel={closeModal}
            footer={null}
            centered
            className="RedirectToOneCModal__redirect-modal"
        >
            <h3 className="RedirectToOneCModal__modal-title">Переадресация на 1с ЛКП</h3>
            <p className="RedirectToOneCModal__modal-description">
                Для перехода в систему 1с ЛКП необходимо в новой открывшейся вкладке при авторизации
                внести свои учетные данные логина и зашифрованного пароля путем поочередного
                копирования и вставки.
            </p>
            <div className="RedirectToOneCModal__modal-field">
                <label className="RedirectToOneCModal__modal-label" htmlFor="services-menu-login">
                    Логин
                </label>
                <div className="RedirectToOneCModal__modal-input-wrapper">
                    <Input
                        id="services-menu-login"
                        value={MOCK_ONE_C_CREDENTIALS.login}
                        readOnly
                        size="large"
                    />
                    <Button
                        type="default"
                        icon={<CopyOutlined />}
                        className="RedirectToOneCModal__copy-button"
                        onClick={() => copyToClipboard(MOCK_ONE_C_CREDENTIALS.login)}
                    >
                        Скопировать
                    </Button>
                </div>
            </div>
            <div className="RedirectToOneCModal__modal-field">
                <label
                    className="RedirectToOneCModal__modal-label"
                    htmlFor="services-menu-password"
                >
                    Пароль
                </label>
                <div className="RedirectToOneCModal__modal-input-wrapper">
                    <Input
                        id="services-menu-password"
                        type="password"
                        value={MOCK_ONE_C_CREDENTIALS.password}
                        readOnly
                        size="large"
                        autoComplete="off"
                    />
                    <Button
                        type="default"
                        icon={<CopyOutlined />}
                        className="RedirectToOneCModal__copy-button"
                        onClick={() => copyToClipboard(MOCK_ONE_C_CREDENTIALS.password)}
                    >
                        Скопировать
                    </Button>
                </div>
            </div>
        </Modal>
    );
};

export default RedirectToOneCModal;
