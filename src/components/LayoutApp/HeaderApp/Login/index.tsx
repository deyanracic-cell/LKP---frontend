import { createElement, FC, FunctionComponent, MouseEvent, SVGProps } from 'react';
import { useSelector } from 'react-redux';
import { Link, NavLink } from 'react-router-dom';

import { CaretDownOutlined, ExportOutlined, ImportOutlined, UserOutlined } from '@ant-design/icons';
import { Dropdown, Menu, MenuProps } from 'antd';
import { ReactComponent as AsideOpenIcon } from 'icons/aside-arrow.svg';
import { ReactComponent as EditQuestionnary } from 'icons/edit-pencil.svg';
import { outsourcingActions, userActions } from 'redux/actions';
import { IRootState } from 'redux/reducers/state';
import { useAppDispatch } from 'redux/store';
import { selectSupplierWithIdState, supplierPortalMenuItems } from 'selectors';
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

export const HeaderLogin: FC<IHeaderLoginProps> = ({
    user,
    menuFold,
    logout,
    editCollapsed,
    editSupplier,
}) => {
    const dispatch = useAppDispatch();
    const isAvailable1C = useSelector((state: IRootState) => state.user.isAvailable1C);
    const viewAppointmentCompletion = useSelector(
        (state: IRootState) => state.outsourcing.viewAppointmentCompletion,
    );
    const isNotOutsourcing =
        user?.type !== 'outsourcing' && !user?.roles.includes('supplier-outsourcing');

    const onClick: MenuProps['onClick'] = ({ key }: { key: string }) => {
        editSupplier(selectSupplierWithIdState(user, key));
    };

    const closeAvailable1CMessage = () => {
        if (!isAvailable1C) {
            dispatch(userActions.setAvailable1C(true));
        }
    };

    const items: MenuProps['items'] = user.suppliers.map(({ id, value }) => {
        return {
            label: value,
            key: id,
        };
    });

    const handleSupplierPortalItemClick = (
        event: MouseEvent<HTMLAnchorElement>,
        destination: string,
        isNewTab?: boolean,
    ) => {
        if (!viewAppointmentCompletion) {
            return;
        }

        event.preventDefault();
        event.stopPropagation();

        dispatch(
            outsourcingActions.setAppointmentCompletionPendingAction({
                type: 'supplierPortalNavigation',
                link: destination,
                isNewTab,
            }),
        );
    };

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
                                menuFold ? 'HeaderLogin__user-info_opacity' : ''
                            }`}
                        >
                            {user.login ? (
                                <>
                                    <div className="HeaderLogin__user-info-top">
                                        <p className="HeaderLogin__login">
                                            {!menuFold ? user.name : ''}
                                        </p>
                                        <NavLink
                                            className="HeaderLogin__link-logout"
                                            title="Выйти"
                                            to="#"
                                            onClick={logout}
                                        >
                                            {createElement(ExportOutlined)}
                                        </NavLink>
                                    </div>
                                    {items.length ? (
                                        <span
                                            className={`HeaderLogin__wrapper ${
                                                menuFold ? '' : 'HeaderLogin__wrapper_open'
                                            }`}
                                        >
                                            <Dropdown menu={{ items, onClick }}>
                                                <div className="HeaderLogin__supplier">
                                                    <span>
                                                        {user.currentSupplier?.value}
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
                                    <p className="HeaderLogin__login">{!menuFold ? 'Войти' : ''}</p>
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
                    {user?.login ? (
                        <>
                            {isNotOutsourcing && (
                                <Link
                                    className={`HeaderLogin__questionnaire ${menuFold ? 'HeaderLogin__questionnaire_opacity' : ''}`}
                                    to="/questionnaire"
                                >
                                    Анкетные данные
                                    <div className="HeaderLogin__questionnaireIcon">
                                        <EditQuestionnary />
                                    </div>
                                </Link>
                            )}

                            <div className="HeaderLogin__menu_wrapper">
                                <Menu
                                    className="HeaderLogin__menu"
                                    items={supplierPortalMenuItems.map(
                                        ({ key, link, title, icon, isNewTab }) => {
                                            const normalizedTitle = Array.isArray(title)
                                                ? title.join(' / ')
                                                : title;

                                            return {
                                                label: (
                                                    <NavLink
                                                        to={link}
                                                        {...(isNewTab
                                                            ? {
                                                                  target: '_blank',
                                                                  rel: 'noopener noreferrer',
                                                              }
                                                            : {})}
                                                        className="HeaderLogin__link"
                                                        onClick={(event) =>
                                                            handleSupplierPortalItemClick(
                                                                event,
                                                                link,
                                                                isNewTab,
                                                            )
                                                        }
                                                    >
                                                        <div className="HeaderLogin__icon_wrapper">
                                                            {createElement(
                                                                icon as FunctionComponent<
                                                                    SVGProps<SVGSVGElement> & {
                                                                        title?: string;
                                                                    }
                                                                >,
                                                                {
                                                                    className:
                                                                        'HeaderLogin__icon iconMenuAnt',
                                                                },
                                                            )}
                                                        </div>
                                                        <p
                                                            className={`HeaderLogin__text ${menuFold ? 'HeaderLogin__text_opacity' : ''}`}
                                                        >
                                                            {title}
                                                        </p>
                                                    </NavLink>
                                                ),
                                                key,
                                                title: normalizedTitle,
                                            };
                                        },
                                    )}
                                />
                            </div>

                            <NotificationContainer
                                menuFold={menuFold}
                                editCollapsed={editCollapsed}
                            />
                        </>
                    ) : null}
                    <button
                        type="button"
                        className="HeaderLogin__toogle-btn"
                        onClick={editCollapsed}
                        title={menuFold ? 'Развернуть' : 'Свернуть'}
                    >
                        <AsideOpenIcon
                            className={`HeaderLogin__toogle-menu-icon ${
                                menuFold ? 'HeaderLogin__toogle-menu-icon_rotated' : ''
                            }`}
                        />
                    </button>
                </div>
            </div>
        </div>
    );
};
