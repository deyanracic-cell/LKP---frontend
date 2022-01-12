import { IEndpoints } from 'types'

<<<<<<< HEAD
const API_VERSION = '/api/v1.0'
export const AUTH_ME = `${API_VERSION}/auth/me`
export const AUTH_LOGIN = `${API_VERSION}/auth/login`
export const AUTH_LOGOUT = `${API_VERSION}/auth/logout`
export const AUTH_REFRESH_TOKEN = `${API_VERSION}/auth/tokenrefresh`
export const AUTH_CHECK_FORM = `${API_VERSION}/auth/check_form`
export const AUTH_SEND_SMS = `${API_VERSION}/auth/sms`
export const AUTH_SMS_RESULT = `${API_VERSION}/auth/sms_result`
export const AUTH_CONFIRM_SMS = `${API_VERSION}/auth/confirm_sms`
export const AUTH_SEND_LEGITIMACY = `${API_VERSION}/auth/send_legitimacy`
=======
const API_VERSION = '/api'
export const AUTH_ME = '/auth/me'
export const AUTH_LOGIN = '/auth/login'
export const AUTH_LOGOUT = '/auth/logout'
export const AUTH_REFRESH_TOKEN = '/auth/tokenrefresh'
export const AUTH_CHECK_FORM = '/auth/check_form'
export const AUTH_SEND_SMS = '/auth/sms'
export const AUTH_SMS_RESULT = '/auth/sms_result'
export const AUTH_CONFIRM_SMS = '/auth/confirm_sms'
export const AUTH_SEND_LEGITIMACY = '/auth/send_legitimacy'
>>>>>>> 3c0932e4a7a65b7055b30995442874abc71b0aca
export const HOME_TEST = '/home/test'
export const HOME_TEST2 = '/home/test2'
export const BANNERS = `${API_VERSION}/banners`
export const UNDERSUPPLY_TABLE_CONTENT = `${API_VERSION}/undersupply/supplier/tablecomposition`
export const UNDERSUPPLY_REASONS = `${API_VERSION}/undersupply/reason/all`
export const UNDERSUPPLY_BATCH_PARAMETERS = `${API_VERSION}undersupply/operations/batch/parameters`
export const UNDERSUPPLY_CHANGE_ORDER_STATUS = `${API_VERSION}/undersupply/order/status`
export const UNDERSUPPLY_EXCEL_UPLOAD = `${API_VERSION}/undersupply/excel/upload`
export const UNDERSUPPLY_EXCEL_SUPPLIER_DOWNLOAD = `${API_VERSION}/undersupply/excel/supplier`
<<<<<<< HEAD
export const COMMON_SUPPLIERS = `${API_VERSION}/comm/core/user/suppliers`
export const COMMON_SHOPS = `${API_VERSION}/comm/core/shops`
=======
export const COMMON_SUPPLIERS = '/comm/core/user/suppliers'
export const COMMON_SHOPS = '/comm/core/shops'
>>>>>>> 3c0932e4a7a65b7055b30995442874abc71b0aca
export const UNDERSUPPLY_PENALTY_INFORMATION_SUPPLIER = `${API_VERSION}/undersupply/penalty/information/supplier`
export const UNDERSUPPLY_PENALTY_REGISTRY_SUPPLIER = `${API_VERSION}/undersupply/penalty/registry/supplier`
export const UNDERSUPPLY_PENALTY_SUPPLIER_PAYMENT_OPTIONS = `${API_VERSION}/undersupply/penalty/supplier/paymentoptions`
export const UNDERSUPPLY_PENALTY_REGISTRY_SUPPLIER_SAVE = `${API_VERSION}/undersupply/penalty/registry/supplier/save`
export const UNDERSUPPLY_PENALTY_REGISTRY_SUPPLIER_CONFIRM = `${API_VERSION}/undersupply/penalty/registry/supplier/confirm`
<<<<<<< HEAD
export const COMMON_SEGMENTS = `${API_VERSION}/comm/core/segments`
export const UNDERSUPPLY_REPORT = `${API_VERSION}/undersupply/reports/actual_service_level`
export const AVAILABLE_SHOPS = `${API_VERSION}/comm/available_shops`
export const SCHEDULE_DELIVERY_TABLE = `${API_VERSION}/schedule_delivery/comm`
export const SCHEDULE_CONDITIONS_TABLE = `${API_VERSION}/schedule_delivery/conditions`
=======
export const COMMON_SEGMENTS = '/comm/core/segments'
export const UNDERSUPPLY_REPORT = `${API_VERSION}/undersupply/reports/actual_service_level`
export const AVAILABLE_SHOPS = '/comm/available_shops'
export const SCHEDULE_DELIVERY_TABLE = '/schedule_delivery/comm'
export const SCHEDULE_CONDITIONS_TABLE = '/schedule_delivery/conditions'
>>>>>>> 3c0932e4a7a65b7055b30995442874abc71b0aca

export const ENDPOINTS: IEndpoints = {
    //---------------------------------------------------------
    //Authentication
    [AUTH_ME]: {
        uri: AUTH_ME,
        method: 'GET',
        parameters: [],
    },
    [AUTH_LOGIN]: {
        uri: AUTH_LOGIN,
        method: 'POST',
        parameters: [],
    },
    [AUTH_LOGOUT]: {
        uri: AUTH_LOGOUT,
        method: 'DELETE',
        parameters: [],
    },
    [AUTH_REFRESH_TOKEN]: {
        uri: AUTH_REFRESH_TOKEN,
        method: 'POST',
        parameters: [],
    },
    [AUTH_CHECK_FORM]: {
        uri: AUTH_CHECK_FORM,
        method: 'GET',
        parameters: ['login'],
    },
    [AUTH_SEND_SMS]: {
        uri: AUTH_SEND_SMS,
        method: 'POST',
        parameters: [
            // 'login',
            // 'phone'
        ],
    },
    [AUTH_CONFIRM_SMS]: {
        uri: AUTH_CONFIRM_SMS,
        method: 'POST',
        parameters: [],
    },
    [AUTH_SMS_RESULT]: {
        uri: AUTH_SMS_RESULT,
        method: 'GET',
        parameters: ['login', 'phone'],
    },
    [AUTH_SEND_LEGITIMACY]: {
        uri: AUTH_SEND_LEGITIMACY,
        method: 'POST',
        parameters: [],
    },
    //---------------------------------------------------------
    //Home
    [HOME_TEST]: {
        uri: HOME_TEST,
        method: 'GET',
        parameters: [],
    },
    [HOME_TEST2]: {
        uri: HOME_TEST2,
        method: 'GET',
        parameters: [],
    },

    //---------------------------------------------------------
    //Banners
    [BANNERS]: {
        uri: BANNERS,
        method: 'GET',
        parameters: [],
    },

    //---------------------------------------------------------
    //Undersupply
    [UNDERSUPPLY_TABLE_CONTENT]: {
        uri: UNDERSUPPLY_TABLE_CONTENT,
        method: 'GET',
        parameters: ['supplierCode', 'orderStatus'],
    },
    [UNDERSUPPLY_REASONS]: {
        uri: UNDERSUPPLY_REASONS,
        method: 'GET',
        parameters: [],
    },
    [UNDERSUPPLY_BATCH_PARAMETERS]: {
        uri: UNDERSUPPLY_BATCH_PARAMETERS,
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
        uri: UNDERSUPPLY_CHANGE_ORDER_STATUS,
        method: 'POST',
        parameters: [],
    },
    [UNDERSUPPLY_EXCEL_UPLOAD]: {
        uri: UNDERSUPPLY_EXCEL_UPLOAD,
        method: 'POST',
        parameters: [],
    },
    [UNDERSUPPLY_EXCEL_SUPPLIER_DOWNLOAD]: {
        uri: UNDERSUPPLY_EXCEL_SUPPLIER_DOWNLOAD,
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
        uri: UNDERSUPPLY_PENALTY_INFORMATION_SUPPLIER,
        method: 'GET',
        parameters: ['supplierCode'],
    },
    [UNDERSUPPLY_PENALTY_REGISTRY_SUPPLIER]: {
        uri: UNDERSUPPLY_PENALTY_REGISTRY_SUPPLIER,
        method: 'GET',
        parameters: ['supplierCode', 'periodStart', 'periodEnd'],
    },
    [UNDERSUPPLY_PENALTY_SUPPLIER_PAYMENT_OPTIONS]: {
        uri: UNDERSUPPLY_PENALTY_SUPPLIER_PAYMENT_OPTIONS,
        method: 'GET',
        parameters: [],
    },
    [UNDERSUPPLY_PENALTY_REGISTRY_SUPPLIER_SAVE]: {
        uri: UNDERSUPPLY_PENALTY_REGISTRY_SUPPLIER_SAVE,
        method: 'POST',
        parameters: [],
    },
    [UNDERSUPPLY_PENALTY_REGISTRY_SUPPLIER_CONFIRM]: {
        uri: UNDERSUPPLY_PENALTY_REGISTRY_SUPPLIER_CONFIRM,
        method: 'POST',
        parameters: [],
    },

    //---------------------------------------------------------
    //Common
    [COMMON_SUPPLIERS]: {
        uri: COMMON_SUPPLIERS,
        method: 'GET',
        parameters: [],
    },
    [COMMON_SHOPS]: {
        uri: COMMON_SHOPS,
        method: 'GET',
        parameters: [],
    },
    [COMMON_SEGMENTS]: {
        uri: COMMON_SEGMENTS,
        method: 'GET',
        parameters: [],
    },

    //---------------------------------------------------------
    //REPORT
    [UNDERSUPPLY_REPORT]: {
        uri: UNDERSUPPLY_REPORT,
        method: 'GET',
        parameters: ['supplierCode'],
    },

    //---------------------------------------------------------
    //Schedule delivwry
    [AVAILABLE_SHOPS]: {
        uri: AVAILABLE_SHOPS,
        method: 'GET',
        parameters: ['supplierCode'],
    },
    [SCHEDULE_DELIVERY_TABLE]: {
        uri: SCHEDULE_DELIVERY_TABLE,
        method: 'GET',
        parameters: ['supplierCode', 'dateFrom', 'dateTo', 'shops'],
    },
    [SCHEDULE_CONDITIONS_TABLE]: {
        uri: SCHEDULE_CONDITIONS_TABLE,
        method: 'GET',
        parameters: ['supplierCode', 'dateFrom', 'dateTo', 'shops'],
    },
}
