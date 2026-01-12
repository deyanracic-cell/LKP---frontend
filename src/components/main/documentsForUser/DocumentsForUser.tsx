import { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';

import { DownOutlined } from '@ant-design/icons';
import { Spin } from 'antd';
import { commonApi } from 'api/common/api';
import clsx from 'clsx';
import { commonActions } from 'redux/actions';
import { IRootState } from 'redux/reducers/state';

import { TitlePage } from '../../ui/titlePage/titlePage';

import styles from './DocumentsForUser.module.scss';

const INSTRUCTION_TITLES: Record<string, string> = {
    undersupply: 'Недопоставки',
    penaltyregistry: 'Реестр штрафов',
    undersupplyReport: 'Уровень сервиса',
    scheduleDelivery: 'График поставки',
    invoice: 'Диспетчер документов',
    priceChange: 'Переоценка',
    outsourcing: 'Аутсорс',
    priceList: 'Прайс-лист',
    merchandising: 'Мерчандайзинг',
};

const DocumentsForUser = () => {
    const dispatch = useDispatch();
    const { instructionList } = useSelector((state: IRootState) => state.common);
    const [openPolitics, setOpenPolitics] = useState(true);
    const [openInstructions, setOpenInstructions] = useState(true);
    const { data: politicsList, isLoading: isLoadingPolitics } =
        commonApi.endpoints.getPolitics.useQuery();
    const { data: tutorialsList = [], isLoading: isLoadingTutorials } =
        commonApi.endpoints.getTutorials.useQuery();

    useEffect(() => {
        if (instructionList.length === 0) {
            dispatch(commonActions.getInstructions());
        }
    }, [dispatch, instructionList]);

    return (
        <div className={styles.container}>
            <Spin spinning={isLoadingTutorials || isLoadingPolitics}>
                <TitlePage title="Документы для контрагента" />
                <ol className={styles.rootOl}>
                    {politicsList && politicsList?.length > 0 && (
                        <li className={styles.section}>
                            <div className={styles.block}>
                                <button
                                    type="button"
                                    onClick={() => setOpenPolitics((v) => !v)}
                                    className={styles.button}
                                >
                                    <p className={styles.title}>
                                        <span className={styles.sectionNum} aria-hidden="true" />
                                        Политика и технологии
                                    </p>
                                    <DownOutlined
                                        className={clsx(styles.arrow, {
                                            [styles.arrowOpen]: openPolitics,
                                        })}
                                    />
                                </button>
                                <div className={styles.panel} hidden={!openPolitics}>
                                    <ol className={styles.list}>
                                        {politicsList.map(({ title, attachments }) => (
                                            <li key={title} className={styles.item}>
                                                <span className={styles.name}>{title}</span>
                                                <ul className={styles.attachments}>
                                                    {attachments.map((attachment) => (
                                                        <li
                                                            key={`${attachment.file_name}-${attachment.uploaded_at}`}
                                                            className={styles.attachmentItem}
                                                        >
                                                            <a
                                                                href={attachment.file_url}
                                                                download
                                                                target="_blank"
                                                                rel="noreferrer"
                                                                className={styles.link}
                                                            >
                                                                {attachment.file_name}
                                                            </a>
                                                        </li>
                                                    ))}
                                                </ul>
                                            </li>
                                        ))}
                                    </ol>
                                </div>
                            </div>
                        </li>
                    )}
                    {instructionList && instructionList?.length > 0 && (
                        <li className={styles.section}>
                            <div className={styles.block}>
                                <button
                                    type="button"
                                    onClick={() => setOpenInstructions((v) => !v)}
                                    className={styles.button}
                                >
                                    <p className={styles.title}>
                                        <span className={styles.sectionNum} aria-hidden="true" />
                                        Инструкции по сервисам
                                    </p>
                                    <DownOutlined
                                        className={clsx(styles.arrow, {
                                            [styles.arrowOpen]: openInstructions,
                                        })}
                                    />
                                </button>
                                <div className={styles.panel} hidden={!openInstructions}>
                                    <ol className={styles.list}>
                                        {instructionList.map(({ router, path }) => {
                                            const isOutsourcing = router === 'outsourcing';

                                            return (
                                                <li
                                                    key={router}
                                                    className={clsx(styles.item, {
                                                        [styles.pb0]: isOutsourcing,
                                                    })}
                                                >
                                                    <span className={styles.name}>
                                                        {INSTRUCTION_TITLES[router]}
                                                    </span>
                                                    <a
                                                        href={path}
                                                        download
                                                        target="_blank"
                                                        rel="noreferrer"
                                                        className={styles.link}
                                                    >
                                                        {path.split('docs/')[1]}
                                                    </a>
                                                    {isOutsourcing && tutorialsList.length > 0 && (
                                                        <ol className={styles.tutorialsList}>
                                                            <li className={styles.tutorialsItem}>
                                                                <span />
                                                                <span className={styles.name}>
                                                                    Обучающий материал для
                                                                    сотрудников аутсорса
                                                                </span>
                                                                <ul className={styles.attachments}>
                                                                    {tutorialsList.map(
                                                                        ({ id, title, url }) => (
                                                                            <li
                                                                                key={id}
                                                                                className={
                                                                                    styles.attachmentItem
                                                                                }
                                                                            >
                                                                                <a
                                                                                    href={url}
                                                                                    target="_blank"
                                                                                    rel="noreferrer"
                                                                                    className={
                                                                                        styles.link
                                                                                    }
                                                                                >
                                                                                    {title}
                                                                                </a>
                                                                            </li>
                                                                        ),
                                                                    )}
                                                                </ul>
                                                            </li>
                                                        </ol>
                                                    )}
                                                </li>
                                            );
                                        })}
                                    </ol>
                                </div>
                            </div>
                        </li>
                    )}
                </ol>
            </Spin>
        </div>
    );
};

export default DocumentsForUser;
