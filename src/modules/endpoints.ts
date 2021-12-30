import { IEndpoints } from 'types'

export const AUTH_ME = 'auth/me'
export const AUTH_LOGIN = 'auth/login'
export const AUTH_LOGOUT = 'auth/logout'
export const AUTH_REFRESH_TOKEN = 'auth/tokenrefresh'
export const AUTH_CHECK_FORM = 'auth/check_form'
export const AUTH_SEND_SMS = 'auth/sms'
export const AUTH_SMS_RESULT = 'auth/sms_result'
export const AUTH_CONFIRM_SMS = 'auth/confirm_sms'
export const AUTH_SEND_LEGITIMACY = 'auth/send_legitimacy'
export const HOME_TEST = 'home/test'
export const HOME_TEST2 = 'home/test2'
export const BANNERS = 'banners/get'
export const UNDERSUPPLY_TABLE_CONTENT =
    'comm/undersupply/supplier/tablecomposition'
export const UNDERSUPPLY_REASONS = 'comm/undersupply/reason/all'
export const UNDERSUPPLY_BATCH_PARAMETERS =
    'comm/undersupply/operations/batch/parameters'
export const UNDERSUPPLY_CHANGE_ORDER_STATUS = 'comm/undersupply/order/status'
export const UNDERSUPPLY_EXCEL_UPLOAD = '/comm/undersupply/excel'
export const UNDERSUPPLY_EXCEL_SUPPLIER_DOWNLOAD =
    '/comm/undersupply/excel/supplier'
export const COMMON_SUPPLIERS = 'comm/core/user/suppliers'
export const COMMON_SHOPS = 'comm/core/shops'
export const UNDERSUPPLY_PENALTY_INFORMATION_SUPPLIER =
    '/comm/undersupply/penalty/information/supplier'
export const UNDERSUPPLY_PENALTY_REGISTRY_SUPPLIER =
    '/comm/undersupply/penalty/registry/supplier'
export const UNDERSUPPLY_PENALTY_SUPPLIER_PAYMENT_OPTIONS =
    '/comm/undersupply/penalty/supplier/paymentoptions'
export const UNDERSUPPLY_PENALTY_REGISTRY_SUPPLIER_SAVE =
    '/comm/undersupply/penalty/registry/supplier/save'
export const UNDERSUPPLY_PENALTY_REGISTRY_SUPPLIER_CONFIRM =
    '/comm/undersupply/penalty/registry/supplier/confirm'
export const COMMON_SEGMENTS = '/comm/core/segments'
export const UNDERSUPPLY_REPORT = '/api/undersupply/reports/actual_service_level'

export const AVAILABLE_SHOPS = '/comm/available_wares_groups'
export const AVAILABLE_WARES_GROUPS = '/comm/available_shops'
export const AVAILABLE_PRODUCERS = '/comm/available_producers'
export const AVAILABLE_TEMP_MODE = '/comm/available_temp_mode'
export const SCHEDULE_DELIVERY_TABLE = '/schedule_delivery/comm'
export const SCHEDULE_CONDITIONS_TABLE = '/schedule_delivery/conditions'
export const SCHEDULE_APPLICATIONS_TABLE = '/schedule_delivery/applications'
export const SCHEDULE_APPLICATIONS_STATUS = '/schedule_delivery/application_status'
export const SCHEDULE_APPLICATIONS_FROM = '/schedule_delivery/application_from'
export const SCHEDULE_APPLICATION_ADD = '/schedule_delivery/application_add'
export const SCHEDULE_APPLICATIONS_SENDING = '/schedule_delivery/application_sending'

export const ENDPOINTS: IEndpoints = {
    //---------------------------------------------------------
    //Authentication
    [AUTH_ME]: {
        uri: '/auth/me',
        method: 'GET',
        parameters: [],
    },
    [AUTH_LOGIN]: {
        uri: '/auth/login',
        method: 'POST',
        parameters: [],
    },
    [AUTH_LOGOUT]: {
        uri: '/auth/login',
        method: 'DELETE',
        parameters: [],
    },
    [AUTH_REFRESH_TOKEN]: {
        uri: '/auth/tokenrefresh',
        method: 'POST',
        parameters: [],
    },
    [AUTH_CHECK_FORM]: {
        uri: '/auth/check_form',
        method: 'GET',
        parameters: [
            'login'
        ],
    },
    [AUTH_SEND_SMS]: {
        uri: '/auth/sms',
        method: 'POST',
        parameters: [
            // 'login',
            // 'phone'
        ],
    },
    [AUTH_CONFIRM_SMS]: {
        uri: '/auth/confirm_sms',
        method: 'POST',
        parameters: [],
    },
    [AUTH_SMS_RESULT]: {
        uri: '/auth/sms_result',
        method: 'GET',
        parameters: ['login', 'phone' ],
    },
    [AUTH_SEND_LEGITIMACY]: {
        uri: '/auth/send_legitimacy',
        method: 'POST',
        parameters: [],
    },
    //---------------------------------------------------------
    //Home
    [HOME_TEST]: {
        uri: '/test',
        method: 'GET',
        parameters: [],
    },
    [HOME_TEST2]: {
        uri: '/test',
        method: 'GET',
        parameters: [],
    },

    //---------------------------------------------------------
    //Banners
    [BANNERS]: {
        uri: '/api/banners',
        method: 'GET',
        parameters: [],
    },

    //---------------------------------------------------------
    //Undersupply
    [UNDERSUPPLY_TABLE_CONTENT]: {
        uri: '/comm/undersupply/supplier/tablecomposition',
        method: 'GET',
        parameters: ['supplierCode', 'orderStatus'],
    },
    [UNDERSUPPLY_REASONS]: {
        uri: '/comm/undersupply/reason/all',
        method: 'GET',
        parameters: [],
    },
    [UNDERSUPPLY_BATCH_PARAMETERS]: {
        uri: '/comm/undersupply/operations/batch/parameters',
        method: 'GET',
        parameters: [
            'orderNumber',
            'orderDate',
            'productCode',
            'orderStatus',
            'receiptDate',
            'periodStart',
            'periodEnd',
        ],
    },
    [UNDERSUPPLY_CHANGE_ORDER_STATUS]: {
        uri: '/comm/undersupply/order/status',
        method: 'POST',
        parameters: [],
    },
    [UNDERSUPPLY_EXCEL_UPLOAD]: {
        uri: '/comm/undersupply/excel',
        method: 'POST',
        parameters: [],
    },
    [UNDERSUPPLY_EXCEL_SUPPLIER_DOWNLOAD]: {
        uri: '/comm/undersupply/excel/supplier',
        method: 'GET',
        parameters: [
            'orderStatus',
            'supplierCode',
            'shopCode',
            'itemCode',
            'orderNumber',
            'orderDate',
        ],
    },
    [UNDERSUPPLY_PENALTY_INFORMATION_SUPPLIER]: {
        uri: '/comm/undersupply/penalty/information/supplier',
        method: 'GET',
        parameters: ['supplierCode'],
    },
    [UNDERSUPPLY_PENALTY_REGISTRY_SUPPLIER]: {
        uri: '/comm/undersupply/penalty/registry/supplier',
        method: 'GET',
        parameters: ['supplierCode', 'periodStart', 'periodEnd'],
    },
    [UNDERSUPPLY_PENALTY_SUPPLIER_PAYMENT_OPTIONS]: {
        uri: '/comm/undersupply/penalty/supplier/paymentoptions',
        method: 'GET',
        parameters: [],
    },
    [UNDERSUPPLY_PENALTY_REGISTRY_SUPPLIER_SAVE]: {
        uri: '/comm/undersupply/penalty/registry/supplier/save',
        method: 'POST',
        parameters: [],
    },
    [UNDERSUPPLY_PENALTY_REGISTRY_SUPPLIER_CONFIRM]: {
        uri: '/comm/undersupply/penalty/registry/supplier/confirm',
        method: 'POST',
        parameters: [],
    },

    //---------------------------------------------------------
    //Common
    [COMMON_SUPPLIERS]: {
        uri: '/comm/core/user/suppliers',
        method: 'GET',
        parameters: [],
    },
    [COMMON_SHOPS]: {
        uri: '/comm/core/shops',
        method: 'GET',
        parameters: [],
    },
    [COMMON_SEGMENTS]: {
        uri: '/comm/core/segments',
        method: 'GET',
        parameters: [],
    },

    //---------------------------------------------------------
    //REPORT
    [UNDERSUPPLY_REPORT]: {
        uri: '/api/undersupply/reports/actual_service_level',
        method: 'GET',
        parameters: ['supplierCode'],
    },

    //---------------------------------------------------------
    //Schedule delivwry
    [AVAILABLE_SHOPS]: {
        uri: '/comm/available_shops',
        method: 'GET',
        parameters: ['supplierCode'],
    },
    [AVAILABLE_WARES_GROUPS]: {
        uri: '/comm/available_wares_groups',
        method: 'GET',
        parameters: ['supplierCode'],
    },
    [AVAILABLE_PRODUCERS]: {
        uri: '/comm/available_producers',
        method: 'GET',
        parameters: ['supplierCode'],
    },
    [AVAILABLE_TEMP_MODE]: {
        uri: '/comm/available_temp_mode',
        method: 'GET',
        parameters: ['supplierCode'],
    },
    [SCHEDULE_DELIVERY_TABLE]: {
        uri: '/schedule_delivery/comm',
        method: 'GET',
        parameters: ['supplierCode', 'dateFrom', 'dateTo', 'shops' ],
    },
    [SCHEDULE_CONDITIONS_TABLE]: {
        uri: '/schedule_delivery/conditions',
        method: 'GET',
        parameters: ['supplierCode', 'shops' ],
    },
    [SCHEDULE_APPLICATIONS_TABLE]: {
        uri: '/schedule_delivery/applications',
        method: 'GET',
        parameters: ['supplierCode', 'dateFrom', 'dateTo', 'shops', 'status', 'from' ],
    },
    [SCHEDULE_APPLICATIONS_STATUS]: {
        uri: '/schedule_delivery/application_status',
        method: 'GET',
        parameters: [],
    },
    [SCHEDULE_APPLICATIONS_FROM]: {
        uri: '/schedule_delivery/application_from',
        method: 'GET',
        parameters: ['supplierCode'],
    },
    [SCHEDULE_APPLICATION_ADD]: {
        uri: '/schedule_delivery/application_add',
        method: 'POST',
        parameters: [],
    },
    [SCHEDULE_APPLICATIONS_SENDING]: {
        uri: '/schedule_delivery/application_sending',
        method: 'GET',
        parameters: ['supplierCode'],
    },
}
