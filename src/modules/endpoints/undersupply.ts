import { API_VERSION } from './base'

// export const UNDERSUPPLY_TABLE_CONTENT = `${API_VERSION}/undersupply/supplier/tablecomposition`
// export const UNDERSUPPLY_REASONS = `${API_VERSION}/undersupply/reason/all`
// export const UNDERSUPPLY_BATCH_PARAMETERS = `${API_VERSION}/undersupply/operations/batch/parameters`
// export const UNDERSUPPLY_CHANGE_ORDER_STATUS = `${API_VERSION}/undersupply/order/status`
// export const UNDERSUPPLY_EXCEL_UPLOAD = `${API_VERSION}/undersupply/excel/upload`
// export const UNDERSUPPLY_EXCEL_SUPPLIER_DOWNLOAD = `${API_VERSION}/undersupply/excel/supplier`
// export const UNDERSUPPLY_PENALTY_INFORMATION_SUPPLIER = `${API_VERSION}/undersupply/penalty/information/supplier`
// export const UNDERSUPPLY_PENALTY_REGISTRY_SUPPLIER = `${API_VERSION}/undersupply/penalty/registry/supplier`
// export const UNDERSUPPLY_PENALTY_SUPPLIER_PAYMENT_OPTIONS = `${API_VERSION}/undersupply/penalty/supplier/paymentoptions`
// export const UNDERSUPPLY_PENALTY_REGISTRY_SUPPLIER_SAVE = `${API_VERSION}/undersupply/penalty/registry/supplier/save`
// export const UNDERSUPPLY_PENALTY_REGISTRY_SUPPLIER_CONFIRM = `${API_VERSION}/undersupply/penalty/registry/supplier/confirm`
// export const UNDERSUPPLY_REPORT = `${API_VERSION}/undersupply/reports/actual_service_level`
// export const UNDERSUPPLY_PENALTY_ATTACHMENTS_DOWNLOAD = `${API_VERSION}/undersupply/penalty/registry/attachments`

export const UNDERSUPPLY_ENDPOINTS = {
    //---------------------------------------------------------
    //Undersupply
    // [UNDERSUPPLY_TABLE_CONTENT]: {
    //     uri: UNDERSUPPLY_TABLE_CONTENT,
    //     method: 'GET',
    //     parameters: ['supplierCode', 'orderStatus', 'dateFrom', 'dateTo'],
    // },
    // [UNDERSUPPLY_REASONS]: {
    //     uri: UNDERSUPPLY_REASONS,
    //     method: 'GET',
    //     parameters: [],
    // },
    // [UNDERSUPPLY_BATCH_PARAMETERS]: {
    //     uri: UNDERSUPPLY_BATCH_PARAMETERS,
    //     method: 'GET',
    //     parameters: [
    //         'orderNumber',
    //         'orderDate',
    //         'productCode',
    //         'orderStatus',
    //         'receiptDate',
    //         'periodStart',
    //         'periodEnd',
    //     ],
    // },
    // [UNDERSUPPLY_CHANGE_ORDER_STATUS]: {
    //     uri: UNDERSUPPLY_CHANGE_ORDER_STATUS,
    //     method: 'POST',
    //     parameters: [],
    // },
    // [UNDERSUPPLY_EXCEL_UPLOAD]: {
    //     uri: UNDERSUPPLY_EXCEL_UPLOAD,
    //     method: 'POST',
    //     parameters: [],
    // },
    // [UNDERSUPPLY_EXCEL_SUPPLIER_DOWNLOAD]: {
    //     uri: UNDERSUPPLY_EXCEL_SUPPLIER_DOWNLOAD,
    //     method: 'GET',
    //     parameters: [
    //         'orderStatus',
    //         'supplierCode',
    //         'storeCode',
    //         'itemCode',
    //         'orderNumber',
    //         'orderDate',
    //     ],
    // },
    // [UNDERSUPPLY_PENALTY_INFORMATION_SUPPLIER]: {
    //     uri: UNDERSUPPLY_PENALTY_INFORMATION_SUPPLIER,
    //     method: 'GET',
    //     parameters: ['supplierCode'],
    // },
    // [UNDERSUPPLY_PENALTY_REGISTRY_SUPPLIER]: {
    //     uri: UNDERSUPPLY_PENALTY_REGISTRY_SUPPLIER,
    //     method: 'GET',
    //     parameters: ['supplierCode', 'periodStart', 'periodEnd'],
    // },
    // [UNDERSUPPLY_PENALTY_SUPPLIER_PAYMENT_OPTIONS]: {
    //     uri: UNDERSUPPLY_PENALTY_SUPPLIER_PAYMENT_OPTIONS,
    //     method: 'GET',
    //     parameters: [],
    // },
    // [UNDERSUPPLY_PENALTY_REGISTRY_SUPPLIER_SAVE]: {
    //     uri: UNDERSUPPLY_PENALTY_REGISTRY_SUPPLIER_SAVE,
    //     method: 'POST',
    //     parameters: [],
    // },
    // [UNDERSUPPLY_PENALTY_REGISTRY_SUPPLIER_CONFIRM]: {
    //     uri: UNDERSUPPLY_PENALTY_REGISTRY_SUPPLIER_CONFIRM,
    //     method: 'POST',
    //     parameters: [],
    // },

    //---------------------------------------------------------
    //REPORT
    // [UNDERSUPPLY_REPORT]: {
    //     uri: UNDERSUPPLY_REPORT,
    //     method: 'GET',
    //     parameters: ['supplierCode'],
    //     query: ['dateFrom', 'dateTo', 'stores', 'producers', 'segments'],
    // },
    // [UNDERSUPPLY_PENALTY_ATTACHMENTS_DOWNLOAD]: {
    //     uri: UNDERSUPPLY_PENALTY_ATTACHMENTS_DOWNLOAD,
    //     method: 'GET',
    //     parameters: [
    //         'supplierCode',
    //         'date',
    //         'segmentCode'
    //     ],
    // },
}
