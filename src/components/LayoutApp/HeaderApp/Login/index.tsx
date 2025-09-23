import { createElement, FC } from 'react';
import { useSelector } from 'react-redux';
import { Link, NavLink } from 'react-router-dom';

import { CaretDownOutlined, ExportOutlined, ImportOutlined, UserOutlined } from '@ant-design/icons';
import type { MenuProps } from 'antd';
import { Dropdown } from 'antd';
import { ReactComponent as AsideOpenIcon } from 'icons/aside-arrow.svg';
import { ReactComponent as EditQuestionnary } from 'icons/edit-pencil.svg';
import { userActions } from 'redux/actions';
import { IRootState } from 'redux/reducers/state';
import { useAppDispatch } from 'redux/store';
import { selectSupplierWithIdState } from 'selectors';
import { ISupplier, IUser } from 'types';

import { NotificationContainer } from 'containers/notification';

import './styles.css';

interface IHeaderLoginProps {
    user: IUser;
    menuFold: boolean;
    logout: () => void;
    editCollapsed: () => void;
    editSupplier: (supplier: ISupplier) => void;
}

export const HeaderLogin: FC<IHeaderLoginProps> = (props) => {
    const dispatch = useAppDispatch();
    const isAvailable1C = useSelector((state: IRootState) => state.user.isAvailable1C);
    const isNotOutsourcing =
        props.user?.type !== 'outsourcing' && !props.user?.roles.includes('supplier-outsourcing');

    const onClick: MenuProps['onClick'] = ({ key }: { key: string }) => {
        props.editSupplier(selectSupplierWithIdState(props.user, key));
    };

    const closeAvailable1CMessage = () => {
        if (!isAvailable1C) {
            dispatch(userActions.setAvailable1C(true));
        }
    };

    const items: MenuProps['items'] = props.user.suppliers.map(({ id, value }) => {
        return {
            label: value,
            key: id,
        };
    });

    return (
        <div className="HeaderLogin">
            <div className="HeaderLogin__loginContainer">
                <div className="HeaderLogin__row">
                    <div className="HeaderLogin__user">
                        <image className="HeaderLogin__avatar">
                            <UserOutlined rev={undefined} />
                        </image>
                        <div
                            className={`HeaderLogin__user-info ${
                                props.menuFold ? 'HeaderLogin__user-info_opacity' : ''
                            }`}
                        >
                            {props.user.login ? (
                                <>
                                    <div className="HeaderLogin__user-info-top">
                                        <p className="HeaderLogin__login">
                                            {!props.menuFold ? props.user.name : ''}
                                        </p>
                                        <NavLink
                                            className="HeaderLogin__link-logout"
                                            title="Выйти"
                                            to="#"
                                            onClick={props.logout}
                                        >
                                            {createElement(ExportOutlined)}
                                        </NavLink>
                                    </div>
                                    {items.length ? (
                                        <span
                                            className={`HeaderLogin__wrapper ${
                                                props.menuFold ? '' : 'HeaderLogin__wrapper_open'
                                            }`}
                                        >
                                            <Dropdown menu={{ items, onClick }}>
                                                <div className="HeaderLogin__supplier">
                                                    <span>
                                                        {props.user.currentSupplier?.value}
                                                        <CaretDownOutlined rev={undefined} />
                                                    </span>
                                                </div>
                                            </Dropdown>
                                        </span>
                                    ) : (
                                        ''
                                    )}
                                </>
                            ) : (
                                <div className="HeaderLogin__user-info-top">
                                    <p className="HeaderLogin__login">
                                        {!props.menuFold ? 'Войти' : ''}
                                    </p>
                                    <NavLink
                                        className="HeaderLogin__link-logout"
                                        to="/login"
                                        title="Авторизация в ЛКП"
                                        onClick={closeAvailable1CMessage}
                                    >
                                        {createElement(ImportOutlined)}
                                    </NavLink>
                                </div>
                            )}
                        </div>
                    </div>
                    {props.user?.login && (
                        <>
                            {isNotOutsourcing && (
                                <Link
                                    className={`HeaderLogin__questionnaire ${props.menuFold ? 'HeaderLogin__questionnaire_opacity' : ''}`}
                                    to="/questionnaire"
                                >
                                    Анкетные данные
                                    <div className="HeaderLogin__questionnaireIcon">
                                        <EditQuestionnary />
                                    </div>
                                </Link>
                            )}

                            <NotificationContainer
                                menuFold={props.menuFold}
                                editCollapsed={props.editCollapsed}
                            />
                        </>
                    )}
                    <button
                        className="HeaderLogin__toogle-btn"
                        onClick={props.editCollapsed}
                        title={props.menuFold ? 'Развернуть' : 'Свернуть'}
                        type="button"
                    >
                        <AsideOpenIcon
                            className={`HeaderLogin__toogle-menu-icon ${
                                props.menuFold ? 'HeaderLogin__toogle-menu-icon_rotated' : ''
                            }`}
                        />
                    </button>
                </div>
            </div>
        </div>
    );
};
