import { IEndpoints } from 'types'
import { AUTH_ENDPOINTS } from 'modules/endpoints/auth'
import { COMMON_ENDPOINTS } from 'modules/endpoints/common'
import { SCHEDULE_ENDPOINTS } from 'modules/endpoints/sheduleDelivery'
import { UNDERSUPPLY_ENDPOINTS } from 'modules/endpoints/undersupply'
import { INVOICE_ENDPOINTS } from 'modules/endpoints/invoice'
import { INSTRUCTION_ENDPOINTS } from 'modules/endpoints/instruction'
import { PRICE_CHANGE_ENDPOINTS } from 'modules/endpoints/priceChange'
export * from 'modules/endpoints/common'
export * from 'modules/endpoints/undersupply'
export * from 'modules/endpoints/auth'
export * from 'modules/endpoints/sheduleDelivery'
export * from 'modules/endpoints/invoice'
export * from 'modules/endpoints/instruction'
export * from 'modules/endpoints/priceChange'

export const ENDPOINTS: IEndpoints = {
    ...COMMON_ENDPOINTS,
    ...AUTH_ENDPOINTS,
    ...UNDERSUPPLY_ENDPOINTS,
    ...SCHEDULE_ENDPOINTS,
    ...INVOICE_ENDPOINTS,
    ...INSTRUCTION_ENDPOINTS,
    ...PRICE_CHANGE_ENDPOINTS,
}
