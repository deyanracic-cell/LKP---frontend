/**
 * Конфигурация алкогольных товаров, требующих лицензии.
 * Данные синхронизированы с API /api/v1.0/registration/wares_groups.
 */
export const ALCOHOLIC_PRODUCTS_CONFIG = {
    // Группы товаров, требующие алкогольную лицензию
    GROUPS_REQUIRING_LICENSE: [
        {
            id: null,
            groupId: 'd658ec28-f919-4d1e-a488-3712cdc8895e',
            groupName: 'НАПИТКИ АЛКОГОЛЬНЫЕ КРЕПКИЕ',
            groupCode: 36176,
            paymentDeferment: 40,
            waresType: 'Продуктовое направление (FOOD)',
            groupTypeId: 8,
            groupTypeName: 'АЛКОГОЛЬНАЯ И ТАБАЧНАЯ ПРОДУКЦИЯ',
            mercury: false,
            segments: ['255'],
        },
        {
            id: null,
            groupId: '6da1c9a4-1dde-4441-a25b-7f88cb4ef84a',
            groupName: 'ВИНО',
            groupCode: 34859,
            paymentDeferment: 40,
            waresType: 'Продуктовое направление (FOOD)',
            groupTypeId: 8,
            groupTypeName: 'АЛКОГОЛЬНАЯ И ТАБАЧНАЯ ПРОДУКЦИЯ',
            mercury: false,
            segments: ['260'],
        },
    ],

    // ID групп, требующих лицензию
    GROUP_IDS_REQUIRING_LICENSE: [
        'd658ec28-f919-4d1e-a488-3712cdc8895e',
        '6da1c9a4-1dde-4441-a25b-7f88cb4ef84a',
    ],

    // ID категории алкогольной продукции
    CATEGORY_ID: 8,
};
