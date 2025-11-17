import { FC } from 'react';
import { useSelector } from 'react-redux';

import {
    CopyOutlined,
    EyeInvisibleOutlined,
    EyeTwoTone,
    LockOutlined,
    UserOutlined,
} from '@ant-design/icons';
import { Button, Form, Input, Modal, Tooltip } from 'antd';
import { authApi } from 'api/auth/api';
import { LINK_TO_1C_DEV, LINK_TO_1C_PROD } from 'const/constants';
import { IRootState } from 'redux/reducers/state';

import { openNotification } from '../../../../modules/common';
import { BaseButton } from '../../../ui/BaseButton/BaseButton';
import { TitlePage } from '../../../ui/titlePage/titlePage';

import './styles.css';

interface IRedirectToOneCModalProps {
    isOpen: boolean;
    closeModal: () => void;
}

const getOneCBaseUrl = (userOneCUrl: string): string => {
    const isProdOneC = userOneCUrl === 'http://rn-lkp.samberi.com/lkp/hs/api/';
    return isProdOneC ? LINK_TO_1C_PROD : LINK_TO_1C_DEV;
};

const passwordIconRender = (visible: boolean) =>
    visible ? <EyeTwoTone rev={undefined} /> : <EyeInvisibleOutlined rev={undefined} />;

const RedirectToOneCModal: FC<IRedirectToOneCModalProps> = ({ isOpen, closeModal }) => {
    const { lkp_1cUrl: lkp1cUrl, login } = useSelector((state: IRootState) => state.user);

    const { data: informationAboutLoggingInTo1c, isFetching } =
        authApi.endpoints.redirection1C.useQuery(login || '', {
            skip: !isOpen,
        });

    const fallbackCopyToClipboard = (text: string) => {
        const textarea = document.createElement('textarea');
        textarea.value = text;
        textarea.style.position = 'fixed';
        textarea.style.top = '0';
        textarea.style.left = '0';
        textarea.style.opacity = '0';

        document.body.appendChild(textarea);
        textarea.focus();
        textarea.select();

        try {
            const successful = document.execCommand('copy');
            if (!successful) {
                throw new Error('execCommand returned false');
            }
            openNotification(
                'success',
                'Готово fallbackCopyToClipboard',
                'Скопировано в буфер обмена',
            );
        } catch (err) {
            openNotification(
                'error',
                'Ошибка',
                'Не удалось скопировать, попробуйте вручную (Ctrl+C)',
            );
        } finally {
            document.body.removeChild(textarea);
        }
    };

    const handleCopy = (value?: string) => {
        if (!value) return;

        if (typeof navigator !== 'undefined' && navigator.clipboard && window.isSecureContext) {
            navigator.clipboard
                .writeText(value)
                .then(() => {
                    openNotification('success', 'Готово clipboard', 'Скопировано в буфер обмена');
                })
                .catch(() => {
                    fallbackCopyToClipboard(value);
                });
        } else {
            fallbackCopyToClipboard(value);
        }
    };

    const handleRedirectTo1C = () => {
        if (!lkp1cUrl) {
            openNotification('error', 'Ошибка', 'Не удалось определить адрес 1С');
            return;
        }

        const baseUrl = getOneCBaseUrl(lkp1cUrl);
        window.open(baseUrl, '_blank', 'noopener,noreferrer');
    };

    return (
        <Modal
            open={isOpen}
            onCancel={closeModal}
            footer={null}
            centered
            className="RedirectToOneCModal__redirect-modal"
            width={500}
            loading={isFetching}
        >
            <TitlePage title="Переадресация на 1с ЛКП" className="font-size-26" />
            <p className="RedirectToOneCModal__modal-description">
                Для перехода в систему 1с ЛКП необходимо в новой открывшейся вкладке при авторизации
                внести свои учетные данные логина и зашифрованного пароля путем поочередного
                копирования и вставки.
            </p>
            <Form
                name="loginForm"
                className="RedirectToOneCModal__form"
                initialValues={{ remember: true }}
            >
                <div>
                    <Form.Item name="login">
                        <Input
                            prefix={<UserOutlined rev={undefined} />}
                            placeholder="Логин"
                            autoComplete="off"
                            readOnly
                            value={informationAboutLoggingInTo1c?.data?.login || ''}
                            defaultValue={informationAboutLoggingInTo1c?.data?.login || ''}
                            className="RedirectToOneCModal__input"
                            addonAfter={
                                <Tooltip title="Скопировать">
                                    <Button
                                        type="text"
                                        icon={<CopyOutlined rev={undefined} />}
                                        onClick={() =>
                                            handleCopy(
                                                informationAboutLoggingInTo1c?.data?.login || '',
                                            )
                                        }
                                    />
                                </Tooltip>
                            }
                        />
                    </Form.Item>

                    <Form.Item name="password">
                        <Input.Password
                            prefix={<LockOutlined rev={undefined} />}
                            autoComplete="off"
                            placeholder="Пароль"
                            readOnly
                            value={informationAboutLoggingInTo1c?.data?.hashedPassword || ''}
                            defaultValue={informationAboutLoggingInTo1c?.data?.hashedPassword || ''}
                            className="RedirectToOneCModal__input"
                            iconRender={passwordIconRender}
                            addonAfter={
                                <Tooltip title="Скопировать">
                                    <Button
                                        type="text"
                                        icon={<CopyOutlined rev={undefined} />}
                                        onClick={() =>
                                            handleCopy(
                                                informationAboutLoggingInTo1c?.data
                                                    ?.hashedPassword || '',
                                            )
                                        }
                                    />
                                </Tooltip>
                            }
                        />
                    </Form.Item>
                    <BaseButton
                        text="Перейти в 1с ЛКП"
                        type="button"
                        onClick={handleRedirectTo1C}
                    />
                </div>
            </Form>
        </Modal>
    );
};

export default RedirectToOneCModal;
