import { useEffect, useMemo, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';

import { DownOutlined } from '@ant-design/icons';
import { Spin } from 'antd';
import { commonApi } from 'api/common/api';
import clsx from 'clsx';
import { commonActions } from 'redux/actions';
import { IRootState } from 'redux/reducers/state';
import { sortByAlphabet } from 'utils/sortByAlphabet';

import { TitlePage } from '../../ui/titlePage/titlePage';

import styles from './DocumentsForUser.module.scss';

const DocumentsForUser = () => {
    const dispatch = useDispatch();
    const { instructionList } = useSelector((state: IRootState) => state.common);
    const [openPolitics, setOpenPolitics] = useState(true);
    const [openInstructions, setOpenInstructions] = useState(true);
    const { data: politicsList, isLoading: isLoadingPolitics } =
        commonApi.endpoints.getPolitics.useQuery();
    const { data: tutorialsList = [], isLoading: isLoadingTutorials } =
        commonApi.endpoints.getTutorials.useQuery();

    const sortedInstructionList = useMemo(() => {
        return instructionList ? sortByAlphabet(instructionList, 'title') : [];
    }, [instructionList]);
    const sortedPoliticsList = useMemo(() => {
        return politicsList ? sortByAlphabet(politicsList, 'title') : [];
    }, [politicsList]);
    const tutorials = useMemo(() => {
        return Array.isArray(tutorialsList) ? tutorialsList : [];
    }, [tutorialsList]);

    useEffect(() => {
        if (!instructionList?.length) {
            dispatch(commonActions.getInstructions());
        }
    }, [dispatch, instructionList]);

    return (
        <div className={styles.container}>
            <Spin spinning={isLoadingTutorials || isLoadingPolitics}>
                <TitlePage title="Документы для контрагента" />
                <ol className={styles.rootOl}>
                    {sortedPoliticsList && sortedPoliticsList?.length > 0 && (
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
                                        {sortedPoliticsList.map(({ title, attachments }, index) => (
                                            // eslint-disable-next-line react/no-array-index-key
                                            <li key={`${title}-${index}`} className={styles.item}>
                                                <span className={styles.name}>{title}</span>
                                                <ul className={styles.attachments}>
                                                    {(attachments ?? []).map((attachment) => (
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
                    {sortedInstructionList && sortedInstructionList?.length > 0 && (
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
                                        {sortedInstructionList.map(({ router, path, title }) => {
                                            const isOutsourcing = router === 'outsourcing';
                                            const safePath = path ?? '';
                                            const fileName = safePath.includes('docs/')
                                                ? safePath.split('docs/')[1]
                                                : safePath;

                                            return (
                                                <li
                                                    key={`${router}-${safePath}`}
                                                    className={clsx(styles.item, {
                                                        [styles.pb0]: isOutsourcing,
                                                    })}
                                                >
                                                    <span className={styles.name}>{title}</span>
                                                    <a
                                                        href={safePath}
                                                        download
                                                        target="_blank"
                                                        rel="noreferrer"
                                                        className={styles.link}
                                                    >
                                                        {fileName}
                                                    </a>
                                                    {isOutsourcing && tutorials.length > 0 && (
                                                        <ol className={styles.tutorialsList}>
                                                            <li className={styles.tutorialsItem}>
                                                                <span />
                                                                <span className={styles.name}>
                                                                    Обучающий материал для
                                                                    сотрудников аутсорса
                                                                </span>
                                                                <ul className={styles.attachments}>
                                                                    {tutorials.map(
                                                                        ({
                                                                            id,
                                                                            title: linkName,
                                                                            url,
                                                                        }) => (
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
                                                                                    {linkName}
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
