import { ExclamationCircleOutlined, FilterOutlined, SearchOutlined } from '@ant-design/icons';
import { Button, Checkbox, Divider, Flex, Input, Tooltip } from 'antd';
import { ColumnsType } from 'antd/es/table';
import { IMerchandiser } from 'api/merchandisers/types';
import { MerchandiserStatusLabels } from 'const/merchandising';
import { debounce } from 'lodash';
import { MerchandiserStatusEnum } from 'types/merchandisers';

interface IMerchandisersTableColumnsProps {
    submit: () => void;
}

const FioColumn = () => {
    return (_value: IMerchandiser['fio'], record: IMerchandiser) => {
        const warn = record.notAllRequiredFieldsAreFilledIn;
        return (
            <Flex align="center" gap={8}>
                {warn && (
                    <Tooltip title="Не заполнены обязательные поля" placement="top">
                        <ExclamationCircleOutlined style={{ fontSize: 16, color: '#faad14' }} />
                    </Tooltip>
                )}
                <span>{_value}</span>
            </Flex>
        );
    };
};

export const useMerchandisersColumns = ({ submit }: IMerchandisersTableColumnsProps) => {
    let debouncedConfirm: ReturnType<typeof debounce> | null = null;

    const columns: ColumnsType<IMerchandiser> = [
        {
            title: 'ФИО',
            dataIndex: 'fio',
            key: 'fio',
            sorter: true,
            sortDirections: ['ascend', 'descend'],
            width: '400px',
            render: FioColumn(),
            filterDropdown: ({ setSelectedKeys, selectedKeys, confirm }) => {
                if (!debouncedConfirm) {
                    debouncedConfirm = debounce(() => {
                        confirm({ closeDropdown: false });
                        submit();
                    }, 500);
                }

                return (
                    <div style={{ padding: 8 }}>
                        <Input
                            allowClear
                            placeholder="Введите ФИО"
                            value={selectedKeys[0]}
                            onChange={(e) => {
                                if (e.target.value === '') {
                                    setSelectedKeys([]);
                                    debouncedConfirm!();
                                } else {
                                    setSelectedKeys(e.target.value ? [e.target.value] : []);
                                    debouncedConfirm!();
                                }
                            }}
                            style={{ width: 260 }}
                        />
                    </div>
                );
            },
            filterIcon: (filtered) => (
                <SearchOutlined
                    style={{
                        color: filtered ? 'var(--COLOR_BASE_BTN)' : undefined,
                    }}
                />
            ),
        },
        {
            title: 'Статус',
            dataIndex: 'status',
            key: 'status',
            filterDropdown: ({ setSelectedKeys, selectedKeys, confirm, clearFilters }) => {
                const handleClick = () => {
                    confirm();
                    submit();
                };

                const reset = () => {
                    clearFilters?.();
                    confirm();
                    submit();
                };
                return (
                    <Flex vertical style={{ padding: 8 }}>
                        <Checkbox.Group
                            style={{
                                display: 'flex',
                                flexDirection: 'column',
                                gap: 4,
                            }}
                            value={selectedKeys}
                            onChange={(checkedValues) => {
                                setSelectedKeys(checkedValues as string[]);
                            }}
                        >
                            {Object.entries(MerchandiserStatusLabels).map(([key, value]) => (
                                <Checkbox key={key} value={key}>
                                    {value}
                                </Checkbox>
                            ))}
                        </Checkbox.Group>

                        <Divider size="small" />

                        <Flex gap={8}>
                            <Button
                                type="primary"
                                onClick={handleClick}
                                size="small"
                                style={{ flex: 1 }}
                            >
                                ОК
                            </Button>
                            <Button onClick={reset} size="small" style={{ flex: 1 }}>
                                Сбросить
                            </Button>
                        </Flex>
                    </Flex>
                );
            },
            filterIcon: (filtered) => (
                <FilterOutlined
                    style={{
                        color: filtered ? 'var(--COLOR_BASE_BTN)' : undefined,
                    }}
                />
            ),
            render: (value: MerchandiserStatusEnum) => {
                return <span>{MerchandiserStatusLabels[value]}</span>;
            },
        },
        {
            title: 'Причина',
            dataIndex: 'reasonForDeactivation',
            key: 'reasonForDeactivation',
        },
        {
            title: 'Комментарий',
            dataIndex: 'comment',
            key: 'comment',
        },
    ];

    return { columns };
};
