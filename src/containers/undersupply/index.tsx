import React, {useState, Fragment, useEffect} from 'react';
import TableSupplierContainer from 'containers/undersupply/supplier/tableSupplier'
import UserActionContainer from 'containers/undersupply/common/userAction'
import {commonActions, undersupplyActions} from "redux/actions";
import {useDispatch, useSelector} from "react-redux";
import api from "modules/api";
import {UNDERSUPPLY_BATCH_PARAMETRS, UNDERSUPPLY_CHANGE_ORDER_STATUS} from "modules/endpoints";
import {notification, Spin} from "antd";
import MenuContainer from "containers/undersupply/common/menu";
import {IRootState} from "redux/reducers/state";
// import PenaltyInfoContainer from "./supplier/penaltyInfo";


function UndersupplyContainer(props: any) {

    const dispatch = useDispatch()
    const userCurrentSupplier = useSelector((state: IRootState) => state.user.current_supplier)
    const currentSupplier = useSelector((state: IRootState) => state.undersupply.currentSupplier)
    const shops = useSelector((state: IRootState) => state.common.shops)
    const tableContent = useSelector((state: IRootState) => state.undersupply.tableContent)
    const status = useSelector((state: IRootState) => state.undersupply.status)
    const loading = useSelector((state: IRootState) => state.undersupply.loading)

    const [actionVisible, setActionVisible] = useState(false)
    const [actionType, setActionType] = useState('')
    const [batchParameters, setActionBatchParameters] = useState(defaultBatchParameters())
    const [rowProps, setRowProps] = useState({})

    useEffect(() => {
        dispatch(commonActions.getShops())
        dispatch(undersupplyActions.changeCurrentSupplier(userCurrentSupplier))
        dispatch(undersupplyActions.getReasons())
        dispatch(undersupplyActions.changeStatus({id: 'undersupply', value: 'Недопоставка'}))
    }, []);

    useEffect(() => {
        if (currentSupplier.id !== '' && status.id !== '') {
            dispatch(undersupplyActions.getTableContent({supplierCode: currentSupplier.id, orderStatus: status.id}))
        }
    }, [currentSupplier.id, status.id]);

    function defaultBatchParameters() {
        return [
            {
                'id': 'default',
                'value': 'текущего товара'
            }
        ]
    }

    function setBatchParameters(orderNumber: string, orderDate: string, nomenclatureCode: string, orderStatus: string, receiptDate: string, periodStart: string, periodEnd: string) {
        getBatchParameters(orderNumber, orderDate, nomenclatureCode, orderStatus, receiptDate, periodStart, periodEnd)
            .then((batchParameters) => {
                setActionBatchParameters(batchParameters);
            });
    }

    async function getBatchParameters(orderNumber: string, orderDate: string, nomenclatureCode: string, orderStatus: string, receiptDate: string, periodStart: string, periodEnd: string) {
        let batchParameters = defaultBatchParameters();
        let param = [];
        param.push()
        await api.fetch(UNDERSUPPLY_BATCH_PARAMETRS, [orderNumber, orderDate, nomenclatureCode, orderStatus, receiptDate, periodStart, periodEnd])
            .then((resp) => {
                if (resp.data.quantityOfGoods > 1) {
                    batchParameters.push({
                        id: 'document',
                        value: 'всех товаров текущего заказа'
                    })
                }
                if (resp.data.quantityOfShops > 1) {
                    batchParameters.push({
                        id: 'shops',
                        value: 'всех магазинов'
                    })
                }
                if (resp.data.quantityOfDocuments > 1) {
                    batchParameters.push({
                        id: 'allDocuments',
                        value: 'текущего товара во всех заказа'
                    })
                }
            })
            .catch(() => {
            });
        return batchParameters;
    }

    function getRowProps(row: any) {
        const rp = {
            key: row.key,
            orderDate: row.orderDate,
            orderNumber: row.orderNumber,
            shop: row.shop,
            receiptDatePlan: row.receiptDatePlan,
            code: row.code
        };
        setRowProps(rp);
    }

    const getOrderStatus = () => {
        switch (actionType) {
            case 'accept':
                return 'confirmedBySupplier';
                break;
            case 'reject':
                return 'notConfirmed';
                break;
            case 'investigation':
                return 'investigation';
                break;
            default:
                return '';
        }
    }

    const handleUserAction = (batchParameter: string, reason: string, comment: string) => {
        const orderStatus = getOrderStatus();
        switch (batchParameter) {
            case 'default':
                changeOrderStatusDefault(reason, comment, orderStatus);
                break;
            case 'shops':
                changeOrderStatusShops(reason, comment, orderStatus);
                break;
            case 'document':
                changeOrderStatusDocument(reason, comment, orderStatus);
                break;
            case 'allDocuments':
                changeOrderStatusAllDocuments(reason, comment, orderStatus);
                break;
        }
    }

    const orderStatusRequestStructure = () => {
        return {
            feature: '',
            supplierCode: '',
            orderNumber: '',
            orderDate: '',
            shopCode: '',
            productCode: '',
            receiptDate: '',
            currentOrderStatus: '',
            periodStart: '',
            periodEnd: '',
            orderStatus: '',
            reasonCode: '',
            comment: ''
        }
    }

    const changeOrderStatusDefault = (reasonId: string, comment: string, orderStatus: string) => {
        // @ts-ignore
        const shop: any = shops.find(el => el.value === rowProps.shop);
        // @ts-ignore
        const row: any = tableContent.find(el => el.key === rowProps.key);

        const requestData = orderStatusRequestStructure();
        requestData.orderNumber = row.orderNumber;
        requestData.orderDate = row.orderDate;
        requestData.shopCode = shop.id;
        requestData.productCode = row.code;
        requestData.orderStatus = orderStatus;
        requestData.reasonCode = reasonId;
        requestData.comment = comment;
        changeOrderStatus(requestData).then((success) => {
                if (success) {
                    const rowIndex = tableContent.indexOf(row);
                    const newTableContent = rowIndex === 0 ?
                        tableContent.slice(1) :
                        [...tableContent.slice(0, rowIndex), ...tableContent.slice(rowIndex + 1)];
                    dispatch(undersupplyActions.loadTableContent(newTableContent))
                }
                ;
            }
        );
    }

    const changeOrderStatusShops = (reasonId: string, comment: string, orderStatus: string) => {
        // @ts-ignore
        const row: any = tableContent.find((el: any) => el.key === rowProps.key);

        const requestData = orderStatusRequestStructure();
        requestData.feature = 'shops';
        requestData.supplierCode = '224';
        requestData.productCode = row.code;
        requestData.receiptDate = row.receiptDatePlan;
        requestData.currentOrderStatus = 'undersupply';
        requestData.orderStatus = orderStatus;
        requestData.reasonCode = reasonId;
        requestData.comment = comment;

        changeOrderStatus(requestData).then((success) => {
                if (success) {
                    const newTableContent = tableContent.filter((el: any) => !(el.code === row.code
                        && el.receiptDatePlan === row.receiptDatePlan));
                    dispatch(undersupplyActions.loadTableContent(newTableContent))
                }
                ;
            }
        );
    }

    const changeOrderStatusDocument = (reasonId: string, comment: string, orderStatus: string) => {
        // @ts-ignore
        const shop: any = shops.find(el => el.value === rowProps.shop);
        // @ts-ignore
        const row: any = tableContent.find((el: any) => el.key === rowProps.key);

        const requestData = orderStatusRequestStructure();
        requestData.feature = 'document';
        requestData.supplierCode = '224';
        requestData.orderNumber = row.orderNumber;
        requestData.orderDate = row.orderDate;
        requestData.shopCode = shop.id;
        requestData.receiptDate = row.receiptDatePlan;
        requestData.currentOrderStatus = 'undersupply';
        requestData.periodStart = '01.01.0001';
        requestData.periodEnd = '01.01.0001';
        requestData.orderStatus = orderStatus;
        requestData.reasonCode = reasonId;
        requestData.comment = comment;

        changeOrderStatus(requestData).then((success) => {
                if (success) {
                    const newTableContent = tableContent.filter((el: any) => !(el.orderNumber === row.orderNumber
                        && el.orderDate === row.orderDate));
                    dispatch(undersupplyActions.loadTableContent(newTableContent))
                }
                ;
            }
        );
    }

    async function changeOrderStatus(data: any) {
        dispatch(undersupplyActions.loading(true))
        let success = true;
        await api.fetch(UNDERSUPPLY_CHANGE_ORDER_STATUS, [], data)
            .then((resp) => {
                if (resp.resultCode === 1) {
                    success = false;
                    openNotification('error', 'Ошибка', resp.messages);
                }
                dispatch(undersupplyActions.loading(false))
            })
            .catch((resp) => {
                success = false;
                dispatch(undersupplyActions.loading(false))
            });
        return success;
    }

    const changeOrderStatusAllDocuments = (reasonId: string, comment: string, orderStatus: string) => {
        // @ts-ignore
        const row: any = tableContent.find((el: any) => el.key === rowProps.key);

        const requestData = orderStatusRequestStructure();
        requestData.feature = 'allDocuments';
        requestData.supplierCode = '224';
        requestData.productCode = row.code;
        requestData.receiptDate = row.receiptDatePlan;
        requestData.currentOrderStatus = 'undersupply';
        requestData.periodStart = '01.01.0001';
        requestData.periodEnd = '01.01.0001';
        requestData.orderStatus = orderStatus;
        requestData.reasonCode = reasonId;
        requestData.comment = comment;

        changeOrderStatus(requestData).then((success) => {
                if (success) {
                    const newTableContent = tableContent.filter((el: any) => !(el.code === row.code
                        && el.receiptDatePlan === row.receiptDatePlan));
                    dispatch(undersupplyActions.loadTableContent(newTableContent))
                }
                ;
            }
        );
    }

    const openNotification = (type: string, message: string, description: string) => {
        // @ts-ignore
        notification[type]({
            message: message,
            description: description,
        });
    };

    return (
        <Fragment>
            {/* <PenaltyInfoContainer/> */}
            <MenuContainer/>
            <Spin size="large" spinning={loading} delay={300}>
                <TableSupplierContainer
                    tableContent={tableContent}
                    setActionVisible={setActionVisible}
                    setBatchParameters={setBatchParameters}
                    setActionType={setActionType}
                    getRowProps={getRowProps}
                    status={status}
                />
            </Spin>
            <UserActionContainer
                actionVisible={actionVisible}
                batchParameters={batchParameters}
                setActionVisible={setActionVisible}
                rowProps={rowProps}
                handleUserAction={handleUserAction}
                actionType={actionType}
                openNotification={openNotification}
            />
        </Fragment>
    );
}

export default UndersupplyContainer;