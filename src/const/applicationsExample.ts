import { IApplicationsData } from '../api/outsourcing/types';

export const applicationsExample: IApplicationsData = {
    pagesInfo: {
        minPageRow: 6,
        maxPageRow: 8,
        rowsInPage: 3,
        rowsTotal: 8,
        pagesTotal: 1.6,
    },
    stores: [
        {
            id: '20',
            value: 'Самбери 20',
        },
    ],
    directions: [
        {
            id: 'f4db80ff-80df-11e9-80c4-005056bf149e',
            value: 'Управление гипермаркетом',
        },
    ],
    typeWorks: [
        {
            id: '912c7abd-8dae-11ee-8155-005056911f21',
            value: 'Бег с препятствиями',
        },
        {
            id: '3dc37f9c-b4d1-11ee-8156-005056911f21',
            value: 'Выкладка товара',
        },
        {
            id: '15c3394c-d213-4c80-b7f3-08ff0d572205',
            value: 'Выкладка товара + контроль остатков в зале',
        },
    ],
    rows: [
        {
            row: 6,
            shop: {
                id: '20',
                value: 'Самбери 20',
            },
            direction: {
                id: 'f4db80ff-80df-11e9-80c4-005056bf149e',
                value: 'Управление гипермаркетом',
            },
            typeWork: {
                id: '3dc37f9c-b4d1-11ee-8156-005056911f21',
                value: 'Выкладка товара',
            },
            gender: 'MALE',
            timeStart: '15:00:00',
            timeEnd: '16:00:00',
            outsourcingApplication: [
                {
                    date: '2025-10-31',
                    timeWork: 1,
                    timeBreak: 0,
                    note: 'примечание строка 2',
                    comment: 'примечание строка 2',
                    countFact: 0,
                    countPlan: 1,
                    guidTask: 'c2f5c329-681e-11f0-815d-005056911f21',
                    guidStringTask: '16f387f9-42d4-40fb-8d0a-3add2dca1730',
                    guidParent: '',
                    parent: false,
                    changePlan: 0,
                    employee: '',
                    guidEmployee: '',
                },
                {
                    date: '2025-10-31',
                    timeWork: 1,
                    timeBreak: 0,
                    note: 'примечание строка 2',
                    comment: 'примечание строка 2',
                    countFact: 0,
                    countPlan: 1,
                    guidTask: 'c2f5c329-681e-11f0-815d-005056911f21',
                    guidStringTask: '16f387f9-42d4-40fb-8d0a-3add2dca1731',
                    guidParent: '',
                    parent: false,
                    changePlan: 0,
                    employee: '',
                    guidEmployee: '',
                },
            ],
        },
        {
            row: 7,
            shop: {
                id: '20',
                value: 'Самбери 20',
            },
            direction: {
                id: 'f4db80ff-80df-11e9-80c4-005056bf149e',
                value: 'Управление гипермаркетом',
            },
            typeWork: {
                id: '3dc37f9c-b4d1-11ee-8156-005056911f21',
                value: 'Выкладка товара',
            },
            gender: 'MALE',
            timeStart: '16:00:00',
            timeEnd: '17:00:00',
            outsourcingApplication: [
                {
                    date: '2025-10-25',
                    timeWork: 1,
                    timeBreak: 0,
                    note: 'примечание строка 2',
                    comment: 'примечание строка 2',
                    countFact: 1,
                    countPlan: 1,
                    guidTask: 'c2f5c329-681e-11f0-815d-005056911f21',
                    guidStringTask: '16f387f9-42d4-40fb-8d0a-3add2dca1730',
                    guidParent: '',
                    parent: false,
                    changePlan: 0,
                    employee: 'Вукотич Светлана',
                    guidEmployee: '208ac04a-2ded-11eb-80d5-005056bfd25b',
                },
            ],
        },
        {
            row: 8,
            shop: {
                id: '20',
                value: 'Самбери 20',
            },
            direction: {
                id: 'f4db80ff-80df-11e9-80c4-005056bf149e',
                value: 'Управление гипермаркетом',
            },
            typeWork: {
                id: '15c3394c-d213-4c80-b7f3-08ff0d572205',
                value: 'Выкладка товара + контроль остатков в зале',
            },
            gender: 'MALE',
            timeStart: '13:00:00',
            timeEnd: '14:00:00',
            outsourcingApplication: [
                {
                    date: '2025-10-30',
                    timeWork: 1,
                    timeBreak: 0,
                    note: 'примечание строка 3',
                    comment: 'примечание строка 3',
                    countFact: 0,
                    countPlan: 1,
                    guidTask: 'c2f5c329-681e-11f0-815d-005056911f21',
                    guidStringTask: '9717c5ca-f761-4122-b01c-8130a3e262cd',
                    guidParent: '',
                    parent: false,
                    changePlan: 0,
                    employee: '',
                    guidEmployee: '',
                },
            ],
        },
    ],
};
