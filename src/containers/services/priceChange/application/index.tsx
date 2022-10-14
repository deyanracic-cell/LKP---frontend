import React, { useState, useEffect, useCallback, Fragment } from "react";
import { useDispatch, useSelector } from "react-redux";
import { IRootState } from "redux/reducers/state";
import { useFetch } from "hooks";
import // ADD_PRICE_CHANGE_APPLICATION,
// APPLICATION_CANCEL_FORMATION,
// APPLICATION_GET,
// APPLICATION_RE_APPROVE,
// APPLICATION_SEND_TO_APPROVE,
// CHG_PRICE_CHANGE_APPLICATION,
// EXCEL_APPLICATION_DOWNLOAD,
// EXCEL_UPLOAD,
// DIRECTIONS_GET,
// WARES_LIST_GET,
// WARES_PRICE_HISTORY,
"modules/endpoints";
import { checkFetchResponse, openNotification } from "modules/common";
import moment from "moment";
import { ApplicationComponent } from "components/services/priceChange/application";
import {
  actionStatus,
  // IApplicationApi,
  // IApprovalApi,
  IChangeData,
  IChangePriceData,
  // IChangeWaresPriceApi,
  // IHistoryWaresResponse,
  // IPostApplicationRequest,
  // IRegionPriceWaresApi,
  // IRegionsPriceApi,
  IValue,
  IWaresLists,
  // IWaresListsApi,
  StatusApplication,
  UploadCustomRequestType,
} from "types";
import { priceChangeActions } from "redux/actions";
import { CheckboxOptionType, Form, InputNumber } from "antd";
import { noWrapTitle } from "modules/utils";
import { CommentComponent } from "components/services/priceChange/application/comment";
import { HistoryComponent } from "components/services/priceChange/application/history";
import { downloadExcel, fileToBase64 } from "containers/main/excel";
import { ReactComponent as ButtonDeleteIcon } from "icons/delete.svg";
import { CheckOutlined } from "@ant-design/icons";
import { GroupContainer } from "./group";
import { priceChangeApi } from "api/priceChange/api";
import {
  IApprovalApi,
  IChangeWaresPriceApi,
  IPostApplicationRequest,
  IRegionPriceWaresApi,
  IRegionsPriceApi,
  IWaresListsApi,
  IWaresPriceHistoryRequest,
} from "api/priceChange/types";
import { getTableWaresListContent } from "api/priceChange/util";

export const ApplicationContainer: React.FC = () => {
  const dispatch = useDispatch();

  const [form] = Form.useForm();
  const [formComment] = Form.useForm();
  const user = useSelector((state: IRootState) => state.user);
  const currentSupplier = useSelector(
    (state: IRootState) => state.user.currentSupplier
  );
  const priceChangeState = useSelector(
    (state: IRootState) => state.priceChange
  );
  // const [loading, setLoading] = useState(false);
  const [tableContent, setTableContent] = useState([] as IWaresLists[]);
  // const [directions, setDirections] = useState([] as CheckboxOptionType[]);
  const [activeWares, setActiveWares] = useState(false);
  const [regions, setRegions] = useState([] as IValue[]);
  const [approvalPositions, setApprovalPositions] = useState([] as string[]);
  const [editPriceRows, setEditPriceRows] = useState([] as string[]);
  const [visibleComment, setVisibleComment] = useState(false);
  const [commentParams, setCommentParams] = useState(
    {} as { rowIndex: number; regId: string }
  );
  // const [applicationWaresSelected, setApplicationWaresSelected] = useState('')
  // const [loadingHistory, setLoadingHistory] = useState(false);
  const [visibleHistory, setVisibleHistory] = useState(false);
  const [historyParams, setHistoryParams] = useState(
    {} as IWaresPriceHistoryRequest
  );
  const [titleApplication, setTitleApplication] = useState("");
  const [editWaresGroup, setEditWaresGroup] = useState("");
  const [statusApplication, setStatusApplication] = useState({
    id: StatusApplication.formation,
    value: actionStatus.get(StatusApplication.formation)?.value,
  } as IValue);
  const [baseDocument, setBaseDocument] = useState({} as IValue);

  const [visibleGroup, setVisibleGroup] = useState(false);
  const [searchedColumn, setSearchedColumn] = useState("");

  const [excelApplicationDownloadPerformFetch] =
    priceChangeApi.endpoints.getExcelApplication.useLazyQuery();

  const [addPriceChangeApplicationPerformFetch] =
    priceChangeApi.endpoints.postApplication.useMutation();

  const [chgPriceChangeApplicationPerformFetch] =
    priceChangeApi.endpoints.putApplication.useMutation();

  const [reApprovePerformFetch] =
    priceChangeApi.endpoints.reApproveApplication.useMutation();

  const [sendToApprovePerformFetch] =
    priceChangeApi.endpoints.sendToApproveApplication.useMutation();

  const [cancelFormationPerformFetch] =
    priceChangeApi.endpoints.cancelFormationApplication.useMutation();

  const [excelUploadPerformFetch] =
    priceChangeApi.endpoints.excelUpload.useMutation();

  // const [waresListPerformFetch] =
  //   priceChangeApi.endpoints.getWaresList.useLazyQuery();

  const { data: waresList, isFetching: loadingWaresList } =
    priceChangeApi.endpoints.getWaresList.useQuery(
      {
        supplierId: currentSupplier.id,
        waresGroup: priceChangeState.waresGroup?.id,
        activity: activeWares,
        searchedWares: searchedColumn,
      },
      {
        skip:
          !priceChangeState.viewApplicationAdd ||
          priceChangeState.editApplicationId !== "",
      }
    );

  useEffect(() => {
    if (waresList) {
      setTitleApplication(
        "Заявка на изменение цен прайса " +
          (priceChangeState.waresGroup ? priceChangeState.waresGroup.value : "")
      );
      setEditPriceRows([]);
      setTableContent(waresList.tableContent);
      setRegions(waresList.regions);
      setEditWaresGroup(
        priceChangeState.waresGroup ? priceChangeState.waresGroup.id : ""
      );
    }
  }, [waresList]);

  const {
    data: application,
    isFetching: loadingApplication,
    refetch: reLoadApplication,
  } = priceChangeApi.endpoints.getApplication.useQuery(
    {
      applicationId: priceChangeState.editApplicationId,
      activity: activeWares,
      searchedWares: searchedColumn,
    },
    {
      skip:
        !priceChangeState.viewApplicationAdd ||
        !priceChangeState.editApplicationId,
    }
  );

  useEffect(() => {
    if (application) {
      const result = application.data;
      form.setFieldsValue({
        direction: result.direction.id,
        dateFrom: result.dateFrom
          ? moment(result.dateFrom, moment.ISO_8601)
          : "",
        // status: result.status.value,
        comment: result.comment,
        // ...newPrice
      });
      updateWaresTablePrice(result.waresList);
      setTitleApplication(
        "Заявка №" +
          result.number +
          " на изменение цен прайса " +
          result.priceList.value
      );
      setBaseDocument(result.base);
      setEditWaresGroup(result.priceList.id);
      setStatusApplication(result.status);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [application]);

  // const [applicationPerformFetch] =
  //   priceChangeApi.endpoints.getApplication.useLazyQuery();

  // const { response: waresListResponse, performFetch: waresListPerformFetch } =
  //   useFetch(WARES_LIST_GET);

  // const { response: directionsResponse, performFetch: directionsPerformFetch } =
  //   useFetch(DIRECTIONS_GET);

  // const {
  //   response: addPriceChangeApplicationResponse,
  //   performFetch: addPriceChangeApplicationPerformFetch,
  // } = useFetch(ADD_PRICE_CHANGE_APPLICATION);

  // const {
  //   response: chgPriceChangeApplicationResponse,
  //   performFetch: chgPriceChangeApplicationPerformFetch,
  // } = useFetch(CHG_PRICE_CHANGE_APPLICATION);

  // const {
  //   response: waresPriceHistoryResponse,
  //   performFetch: waresPriceHistoryPerformFetch,
  // } = useFetch(WARES_PRICE_HISTORY);

  // const {
  //   response: applicationResponse,
  //   performFetch: applicationPerformFetch,
  // } = useFetch(APPLICATION_GET);

  // const {
  //   response: excelUploadResponse,
  //   performFetch: excelUploadPerformFetch,
  // } = useFetch(EXCEL_UPLOAD);

  // const {
  //   response: excelApplicationDownloadResponse,
  //   performFetch: excelApplicationDownloadPerformFetch,
  // } = useFetch(EXCEL_APPLICATION_DOWNLOAD);

  // const { response: reApproveResponse, performFetch: reApprovePerformFetch } =
  //   useFetch(APPLICATION_RE_APPROVE);

  // const {
  //   response: cancelFormationResponse,
  //   performFetch: cancelFormationPerformFetch,
  // } = useFetch(APPLICATION_CANCEL_FORMATION);

  // const {
  //   response: sendToApproveResponse,
  //   performFetch: sendToApprovePerformFetch,
  // } = useFetch(APPLICATION_SEND_TO_APPROVE);

  // useEffect(() => {
  //   directionsPerformFetch();
  //   // eslint-disable-next-line react-hooks/exhaustive-deps
  // }, []);

  // useEffect(() => {
  //   const checkResult = checkFetchResponse(directionsResponse);
  //   if (checkResult.loading) return;
  //   if (checkResult.error) {
  //     // setLoading(false)
  //     openNotification(
  //       "error",
  //       "Ошибка получения списка направлений",
  //       checkResult.message
  //     );
  //     return;
  //   }
  //   if (checkResult.data === undefined) return;
  //   const data = (checkResult.data as IValue[]).map((i: IValue) => ({
  //     label: i.value,
  //     value: i.id,
  //   }));
  //   setDirections(data);
  //   // setLoading(false)
  //   // eslint-disable-next-line react-hooks/exhaustive-deps
  // }, [directionsResponse]);

  function nameNewPriceCommon(id: string, regionId?: string) {
    return "priceCommon_" + id + "_" + regionId;
  }
  const check = useCallback(
    (
      prevValues: any,
      currentValues: any,
      record: IWaresLists,
      regionId?: string
    ) => {
      const name = nameNewPriceCommon(record.id, regionId);
      return (
        (prevValues[name] || currentValues[name]) &&
        prevValues[name] !== currentValues[name]
      );
    },
    []
  );

  const countPer = useCallback(
    (record: IWaresLists, regionId?: string, price?: number) => {
      const newPrice = form.getFieldValue(
        nameNewPriceCommon(record.id, regionId)
      );
      return newPrice && price
        ? Number((newPrice / price) * 100 - 100).toFixed(2)
        : "";
    },
    [form]
  );

  const onInputChange = useCallback(
    (key: string, records: IChangeData[]) => {
      const newData = [...tableContent];
      records.forEach((record) => {
        newData[record.index].regionsPrice.map((i: IRegionPriceWaresApi) => {
          if (i.id === record.regionId) {
            //@ts-ignore
            i[key] = record.value;
          }
          return i;
        });
      });
      setTableContent(newData);
    },
    [tableContent]
  );

  const onInputChangePrice = useCallback(
    (records: IChangePriceData[]) => {
      onInputChange(
        "newPrice",
        records.map((record) => ({
          index: record.index,
          value: record.value,
          regionId: record.regionId,
        }))
      );
      let array = [...editPriceRows];
      records.forEach((record) => {
        if (record.value) {
          if (!editPriceRows.includes(record.recordId)) {
            array.push(record.recordId);
          }
        } else {
          array = array.filter((i: string) => {
            return i !== record.recordId;
          });
        }
      });
      setEditPriceRows(array);
    },
    [editPriceRows, onInputChange]
  );

  const getColumnsAdd = useCallback(
    (regions: IValue[], approvalPosition: string[]) => {
      function recordRegionPrice(record: IWaresLists, regionId: string) {
        return record.regionsPrice.find(
          (i: IRegionPriceWaresApi) => i.id === regionId
        );
      }

      return regions.map((r: IValue) => {
        const column: any = [
          {
            title: noWrapTitle("Последние изменения"),
            children: [
              {
                title: noWrapTitle("Цена (текущая)"),
                align: "right",
                width: 120,
                render: (
                  column: IWaresLists,
                  record: IWaresLists,
                  index: number
                ) => {
                  const price = recordRegionPrice(record, r.id);
                  return price?.lastPrice;
                },
              },
              {
                title: noWrapTitle("Дата"),
                // dataIndex: 'lastDateCommon',
                // key: 'lastDateCommon',
                align: "left",
                width: 90,
                render: (
                  column: IWaresLists,
                  record: IWaresLists,
                  index: number
                ) => {
                  const price = recordRegionPrice(record, r.id);
                  return price?.lastDate
                    ? moment(price?.lastDate, moment.ISO_8601).format(
                        "DD.MM.YYYY"
                      )
                    : "";
                },
              },
            ],
          },
          {
            title: noWrapTitle("Новая цена"),
            align: "right",
            width: 120,
            render: (
              column: IWaresLists,
              record: IWaresLists,
              index: number
            ) => {
              const price = recordRegionPrice(record, r.id);
              return actionStatus
                .get(statusApplication.id as StatusApplication)
                ?.access.includes("edit") ? (
                <Form.Item name={nameNewPriceCommon(record.id, r.id)}>
                  <InputNumber
                    min="0"
                    type="number"
                    style={{ width: "100%" }}
                    onChange={(value: string | null) =>
                      onInputChangePrice([
                        {
                          index: index,
                          value: value ? value : "",
                          regionId: r.id,
                          recordId: record.id,
                        },
                      ])
                    }
                  />
                </Form.Item>
              ) : (
                price?.newPrice
              );
            },
          },
          {
            title: noWrapTitle("Комментарий"),
            // dataIndex: 'comment',
            // key: 'comment',
            align: "right",
            width: 120,
            className: "comment",
            render: (
              column: IWaresLists,
              record: IWaresLists,
              index: number
            ) => {
              const price = recordRegionPrice(record, r.id);
              return <span data-region={r.id}>{price?.comment}</span>;
            },
          },
          {
            title: (
              <span style={{ whiteSpace: "nowrap" }}>
                Цена на <br /> начало года
              </span>
            ),
            // dataIndex: 'yearPriceCommon',
            // key: 'yearPriceCommon',
            align: "right",
            width: 95,
            render: (
              column: IWaresLists,
              record: IWaresLists,
              index: number
            ) => {
              const price = recordRegionPrice(record, r.id);
              return price?.yearPrice;
            },
          },
          {
            title: noWrapTitle("Процент изменения цены"),
            children: [
              {
                title: noWrapTitle("от текущей"),
                dataIndex: "id",
                key: "id",
                align: "right",
                width: 90,
                render: (id: string, record: IWaresLists) => {
                  return (
                    <Form.Item
                      shouldUpdate={(prevValues, currentValues) =>
                        check(prevValues, currentValues, record, r.id)
                      }
                    >
                      {() => {
                        return countPer(
                          record,
                          r.id,
                          record.regionsPrice.find(
                            (i: IRegionPriceWaresApi) => i.id === r.id
                          )?.lastPrice
                        );
                      }}
                    </Form.Item>
                  );
                },
              },
              {
                title: noWrapTitle("от начала года"),
                dataIndex: "newPerYear",
                key: "newPerYear",
                align: "right",
                width: 110,
                render: (id: string, record: IWaresLists) => {
                  return (
                    <Form.Item
                      shouldUpdate={(prevValues, currentValues) =>
                        check(prevValues, currentValues, record, r.id)
                      }
                    >
                      {() => {
                        return countPer(
                          record,
                          r.id,
                          record.regionsPrice.find(
                            (i: IRegionPriceWaresApi) => i.id === r.id
                          )?.yearPrice
                        );
                      }}
                    </Form.Item>
                  );
                },
              },
            ],
          },
        ];
        if (approvalPosition.length) {
          column.push({
            title: "История согласования",
            children: approvalPosition.reduce((prev: any, curr: string) => {
              return [
                ...prev,
                {
                  title: curr,
                  align: "center",
                  className: "min-width",
                  // width: 120,
                  render: (
                    column: IWaresLists,
                    record: IWaresLists,
                    index: number
                  ) => {
                    const price = recordRegionPrice(record, r.id);
                    const approval = price?.approval?.find(
                      (a: IApprovalApi) => a.position === curr
                    );
                    return approval?.approval ? (
                      <CheckOutlined style={{ color: "green" }} />
                    ) : (
                      <ButtonDeleteIcon />
                    );
                  },
                },
                {
                  title: "Комментарий",
                  align: "right",
                  className: "min-width",
                  // width: 120,
                  render: (
                    column: IWaresLists,
                    record: IWaresLists,
                    index: number
                  ) => {
                    const price = recordRegionPrice(record, r.id);
                    const approval = price?.approval?.find(
                      (a: IApprovalApi) => a.position === curr
                    );
                    return approval?.comment;
                  },
                },
              ];
            }, []),
          });
        }
        return {
          title: r.value,
          children: column,
        };
      });
    },
    [check, countPer, onInputChangePrice, statusApplication.id]
  );

  // const getTableWaresListContent = useCallback((data: IWaresListsApi[]) => {
  //   const tableContent: IWaresLists[] = [];
  //   const regionId: string[] = [];
  //   const positions: string[] = [];
  //   const regions: IValue[] = [];
  //   const changedWaresId: string[] = [];
  //   const changedWaresPrice: { id: string; regId: string; price: number }[] =
  //     [];

  //   data.forEach((i: IWaresListsApi) => {
  //     i.regionsPrice.forEach((r: IRegionPriceWaresApi) => {
  //       if (!regionId.includes(r.id)) {
  //         regionId.push(r.id);
  //         regions.push({ id: r.id, value: r.value });
  //       }
  //       if (r.approval) {
  //         r.approval?.forEach((a: IApprovalApi) => {
  //           if (!positions.includes(a.position)) {
  //             positions.push(a.position);
  //           }
  //         });
  //       }
  //       if (i.changed && r.newPrice) {
  //         changedWaresPrice.push({ id: i.id, regId: r.id, price: r.newPrice });
  //       }
  //     });
  //     tableContent.push({
  //       id: i.id,
  //       activity: i.activity,
  //       name: i.name,
  //       code: i.code,
  //       producer: i.producer,
  //       regionsPrice: i.regionsPrice,
  //     });
  //     if (i.changed) {
  //       changedWaresId.push(i.id);
  //     }
  //   });
  //   return {
  //     tableContent: tableContent,
  //     regions: regions,
  //     changedWaresId: changedWaresId,
  //     changedWaresPrice: changedWaresPrice,
  //     approvalPositions: positions,
  //   };
  // }, []);

  // useEffect(() => {
  //   if (priceChangeState.viewApplicationAdd) {
  //     dispatch(priceChangeActions.loadingApplicationModal(true));
  //     if (priceChangeState.editApplicationId) {
  //       applicationPerformFetch({
  //         parameters: { applicationId: priceChangeState.editApplicationId },
  //         query: { activity: activeWares, searchedWares: searchedColumn },
  //       });
  //     } else {
  //       waresListPerformFetch({
  //         parameters: {
  //           supplierId: currentSupplier.id,
  //           waresGroup: priceChangeState.waresGroup?.id,
  //         },
  //         query: { activity: activeWares, searchedWares: searchedColumn },
  //       });
  //     }
  //   }
  // }, [
  //   currentSupplier,
  //   priceChangeState.viewApplicationAdd,
  //   priceChangeState.waresGroup,
  //   activeWares,
  //   priceChangeState.editApplicationId,
  //   applicationPerformFetch,
  //   waresListPerformFetch,
  //   searchedColumn,
  //   dispatch,
  // ]);

  // useEffect(() => {
  //   const checkResult = checkFetchResponse(waresListResponse);
  //   if (checkResult.loading) return;
  //   if (checkResult.error) {
  //     dispatch(priceChangeActions.loadingApplicationModal(false));
  //     openNotification(
  //       "error",
  //       "Ошибка получения списка товаров прайс-листа",
  //       checkResult.message
  //     );
  //     return;
  //   }
  //   if (checkResult.data === undefined) return;
  //   const data = getTableWaresListContent(checkResult.data as IWaresListsApi[]);
  //   setTitleApplication(
  //     "Заявка на изменение цен прайса " +
  //       (priceChangeState.waresGroup ? priceChangeState.waresGroup.value : "")
  //   );
  //   setEditPriceRows([]);
  //   setTableContent(data.tableContent);
  //   setRegions(data.regions);
  //   setEditWaresGroup(
  //     priceChangeState.waresGroup ? priceChangeState.waresGroup.id : ""
  //   );
  //   dispatch(priceChangeActions.loadingApplicationModal(false));
  //   // eslint-disable-next-line react-hooks/exhaustive-deps
  // }, [waresListResponse]);

  // useEffect(() => {
  //   const checkResult = checkFetchResponse(applicationResponse);
  //   if (checkResult.loading) return;
  //   if (checkResult.error) {
  //     dispatch(priceChangeActions.loadingApplicationModal(false));
  //     openNotification(
  //       "error",
  //       "Ошибка получения информации по заявке",
  //       checkResult.message
  //     );
  //     return;
  //   }
  //   if (checkResult.data === undefined) return;
  //   const result = checkResult.data as IApplicationApi;
  //   form.setFieldsValue({
  //     direction: result.direction.id,
  //     dateFrom: result.dateFrom ? moment(result.dateFrom, moment.ISO_8601) : "",
  //     // status: result.status.value,
  //     comment: result.comment,
  //     // ...newPrice
  //   });
  //   updateWaresTablePrice(result.waresList);
  //   setTitleApplication(
  //     "Заявка №" +
  //       result.number +
  //       " на изменение цен прайса " +
  //       result.priceList.value
  //   );
  //   setBaseDocument(result.base);
  //   setEditWaresGroup(result.priceList.id);
  //   setStatusApplication(result.status);
  //   dispatch(priceChangeActions.loadingApplicationModal(false));
  //   // eslint-disable-next-line react-hooks/exhaustive-deps
  // }, [applicationResponse]);

  const closeModal = useCallback(() => {
    dispatch(priceChangeActions.setViewApplicationAdd(false));
    dispatch(priceChangeActions.setEditApplicationID(""));
    setTableContent([]);
    setRegions([]);
    setApprovalPositions([]);
    setEditPriceRows([]);
    setEditWaresGroup("");
    setStatusApplication({
      id: StatusApplication.formation,
      value: actionStatus.get(StatusApplication.formation)?.value,
    } as IValue);
    setBaseDocument({} as IValue);
    form.resetFields();
  }, [dispatch, form]);

  const applyParameters = useCallback(
    async (status: string) => {
      try {
        dispatch(priceChangeActions.loadingApplicationModal(true));
        const values = await form.validateFields();
        if (!editPriceRows.length) {
          openNotification(
            "error",
            "Ошибка при сохранении заявки",
            "Нет данных для изменения"
          );
          dispatch(priceChangeActions.loadingApplicationModal(false));
          return false;
        }

        const changeWaresPrice: IChangeWaresPriceApi[] = [];
        tableContent.forEach((record: IWaresLists) => {
          if (editPriceRows.includes(record.id)) {
            const regionsPrice: IRegionsPriceApi[] = [];
            record.regionsPrice.forEach((p: IRegionPriceWaresApi) => {
              if (p.newPrice)
                regionsPrice.push({
                  id: p.id,
                  newPrice: p.newPrice,
                  comment: p.comment ? p.comment : "",
                  lastPrice: p.lastPrice,
                  lastDate: p.lastDate,
                  yearPrice: p.yearPrice,
                });
            });
            changeWaresPrice.push({
              id: record.id,
              regions: regionsPrice,
            });
          }
        });

        const requestData: IPostApplicationRequest = {
          direction: values.direction,
          comment: values.comment,
          priceGroup: editWaresGroup,
          dateFrom: values.dateFrom.format("YYYY-MM-DD"),
          changeWares: changeWaresPrice,
          supplierCode: currentSupplier.id,
          status: status,
          // applicationId: priceChangeState.editApplicationId,
        };
        if (priceChangeState.editApplicationId) {
          await chgPriceChangeApplicationPerformFetch({
            applicationId: priceChangeState.editApplicationId,
            body: requestData,
          }).unwrap();
        } else {
          await addPriceChangeApplicationPerformFetch(requestData).unwrap();
        }
        closeModal();
      } finally {
        dispatch(priceChangeActions.loadingApplicationModal(false));
      }
    },
    [
      addPriceChangeApplicationPerformFetch,
      chgPriceChangeApplicationPerformFetch,
      closeModal,
      currentSupplier.id,
      dispatch,
      editPriceRows,
      editWaresGroup,
      form,
      priceChangeState.editApplicationId,
      tableContent,
    ]
  );

  const closeModalComment = useCallback(() => {
    setVisibleComment(false);
    setCommentParams({} as { rowIndex: number; regId: string });
    formComment.resetFields();
  }, [formComment]);

  const applyParametersComment = useCallback(async () => {
    const values = await formComment.validateFields();
    onInputChange("comment", [
      {
        index: commentParams.rowIndex,
        value: values.comment,
        regionId: commentParams.regId,
      },
    ]);
    closeModalComment();
  }, [
    closeModalComment,
    commentParams.regId,
    commentParams.rowIndex,
    formComment,
    onInputChange,
  ]);

  const openCommentModal = useCallback(
    (rowIndex: number, regId: string, text: string) => {
      formComment.setFieldsValue({ comment: text });
      setCommentParams({ rowIndex: rowIndex, regId: regId });
      setVisibleComment(true);
    },
    [formComment]
  );

  const historyClick = useCallback(
    (record: IWaresLists) => {
      setVisibleHistory(true);
      // setLoadingHistory(true);
      setHistoryParams({
        supplierId: currentSupplier.id,
        wares: record.code,
        waresGroup: editWaresGroup,
      });
      // waresPriceHistoryPerformFetch({
      //   parameters: {
      //     supplierId: currentSupplier.id,
      //     wares: record.code,
      //     waresGroup: editWaresGroup,
      //   },
      // });
    },
    [currentSupplier.id, editWaresGroup]
  );

  // useEffect(() => {
  //   const checkResult = checkFetchResponse(waresPriceHistoryResponse);
  //   if (checkResult.loading) return;
  //   if (checkResult.error) {
  //     setLoadingHistory(false);
  //     openNotification(
  //       "error",
  //       "Ошибка получения истории изменения цены",
  //       checkResult.message
  //     );
  //     return;
  //   }
  //   if (checkResult.data === undefined) return;
  //   setDataHistory(
  //     (checkResult.data as IHistoryWaresResponse[]).map(
  //       (i: IHistoryWaresResponse) => ({
  //         id: i.id,
  //         period: i.period
  //           ? moment(i.period, moment.ISO_8601).format("DD.MM.YYYY")
  //           : "",
  //         waresgroupName: i.waresgroupName,
  //         wares: i.wares,
  //         region: i.region,
  //         percent: i.percent,
  //         price: i.price,
  //       })
  //     )
  //   );
  //   setLoadingHistory(false);
  //   // eslint-disable-next-line react-hooks/exhaustive-deps
  // }, [waresPriceHistoryResponse]);

  const closeModalHistory = useCallback(() => {
    setVisibleHistory(false);
  }, []);

  // useEffect(() => {
  //   const checkResult = checkFetchResponse(addPriceChangeApplicationResponse);
  //   if (checkResult.loading) return;
  //   if (checkResult.error) {
  //     dispatch(priceChangeActions.loadingApplicationModal(false));
  //     openNotification(
  //       "error",
  //       "Ошибка при сохранении заявки",
  //       checkResult.message
  //     );
  //     return;
  //   }
  //   if (checkResult.data === undefined) return;
  //   closeModal();
  //   dispatch(
  //     priceChangeActions.updateApplicationTableData({
  //       supplierId: currentSupplier.id,
  //       applicationId: checkResult.data.id,
  //     })
  //   );
  //   dispatch(priceChangeActions.loadingApplicationModal(false));
  //   // eslint-disable-next-line react-hooks/exhaustive-deps
  // }, [addPriceChangeApplicationResponse]);

  // useEffect(() => {
  //   const checkResult = checkFetchResponse(chgPriceChangeApplicationResponse);
  //   if (checkResult.loading) return;
  //   if (checkResult.error) {
  //     dispatch(priceChangeActions.loadingApplicationModal(false));
  //     openNotification(
  //       "error",
  //       "Ошибка при изменении заявки",
  //       checkResult.message
  //     );
  //     return;
  //   }
  //   if (checkResult.data === undefined) return;
  //   closeModal();
  //   dispatch(
  //     priceChangeActions.updateApplicationTableData({
  //       supplierId: currentSupplier.id,
  //       applicationId: checkResult.data.id,
  //     })
  //   );
  //   dispatch(priceChangeActions.loadingApplicationModal(false));
  //   // eslint-disable-next-line react-hooks/exhaustive-deps
  // }, [chgPriceChangeApplicationResponse]);

  // const beforeUpload = (file: any) => {
  //   const isExcel = excelMimeTypes.find((item: string) => item === file.type);
  //   if (isExcel === undefined) {
  //     openNotification("error", "Ошибка", "Указан некорректный формат файла.");
  //   }
  //   return isExcel;
  // };

  // const onChangeUpload = (info: any) => {
  //   info.fileList.length = 0;
  // };

  const uploadExcel = async (options: UploadCustomRequestType) => {
    const { file } = options;
    await fileToBase64(file)
      .then(async (fileBase64: string | unknown) => {
        if (typeof fileBase64 !== "string") return;
        const k = "base64,";
        const i = fileBase64.indexOf(k);
        if (i === -1) return;
        dispatch(priceChangeActions.loadingApplicationModal(true));
        try {
          const response = await excelUploadPerformFetch({
            supplierId: currentSupplier.id,
            waresGroup: editWaresGroup,
            applicationId: priceChangeState.editApplicationId,
            data: fileBase64.slice(i + k.length),
          }).unwrap();
          // const result = checkResult.data as IWaresListsApi[];
          // const data = getTableWaresListContent(result);
          updateWaresPrice(response.changedWaresPrice, response.changedWaresId);
          setTableContent(response.tableContent);
          openNotification("success", "Готово", "Файл загружен");
        } finally {
          dispatch(priceChangeActions.loadingApplicationModal(false));
        }
      })
      .catch((e) => {
        dispatch(priceChangeActions.loadingApplicationModal(false));
        openNotification("error", "Ошибка", e);
      });
  };
  const updateWaresPrice = useCallback(
    (
      changedWaresPrice: { id: string; regId: string; price: number }[],
      changedWaresId: string[]
    ) => {
      const newPrice = changedWaresPrice.reduce(
        (a, v) => ({ ...a, [nameNewPriceCommon(v.id, v.regId)]: v.price }),
        {}
      );
      form.setFieldsValue({
        ...newPrice,
      });
      setEditPriceRows(changedWaresId);
    },
    [form]
  );
  const updateWaresTablePrice = useCallback(
    (result: IWaresListsApi[]) => {
      const data = getTableWaresListContent(result);
      updateWaresPrice(data.changedWaresPrice, data.changedWaresId);
      setTableContent(data.tableContent);
      setRegions(data.regions);
      setApprovalPositions(data.approvalPositions);
    },
    [updateWaresPrice]
  );

  // useEffect(() => {
  //   const checkResult = checkFetchResponse(excelUploadResponse);
  //   if (checkResult.loading) return;
  //   if (checkResult.error) {
  //     dispatch(priceChangeActions.loadingApplicationModal(false));
  //     openNotification("error", "Ошибка", checkResult.message);
  //     return;
  //   }
  //   if (checkResult.data === undefined) return;
  //   const result = checkResult.data as IWaresListsApi[];
  //   const data = getTableWaresListContent(result);
  //   updateWaresPrice(data.changedWaresPrice, data.changedWaresId);
  //   setTableContent(data.tableContent);
  //   openNotification("success", "Готово", "Файл загружен");
  //   dispatch(priceChangeActions.loadingApplicationModal(false));
  //   // eslint-disable-next-line react-hooks/exhaustive-deps
  // }, [excelUploadResponse]);

  const handleClickDownloadExcel = useCallback(async () => {
    dispatch(priceChangeActions.loadingApplicationModal(true));
    try {
      const response = await excelApplicationDownloadPerformFetch(
        priceChangeState.editApplicationId
      ).unwrap();

      downloadExcel(
        response.data,
        `Заявка на изменение цен прайса_${currentSupplier.value}.xlsx`,
        () => dispatch(priceChangeActions.loadingApplicationModal(false))
      );
    } finally {
      dispatch(priceChangeActions.loadingApplicationModal(false));
    }
  }, [
    currentSupplier.value,
    dispatch,
    excelApplicationDownloadPerformFetch,
    priceChangeState.editApplicationId,
  ]);

  // useEffect(() => {
  //   const checkResult = checkFetchResponse(excelApplicationDownloadResponse);
  //   if (checkResult.loading) return;
  //   if (checkResult.error) {
  //     dispatch(priceChangeActions.loadingApplicationModal(false));
  //     openNotification("error", "Ошибка", checkResult.message);
  //     return;
  //   }
  //   if (checkResult.data === undefined) return;
  //   downloadExcel(
  //     checkResult.data,
  //     `Заявка на изменение цен прайса_${currentSupplier.value}.xlsx`,
  //     () => dispatch(priceChangeActions.loadingApplicationModal(false))
  //   );
  //   // eslint-disable-next-line react-hooks/exhaustive-deps
  // }, [excelApplicationDownloadResponse]);

  const reApproveClick = useCallback(async () => {
    dispatch(priceChangeActions.loadingApplicationModal(true));
    // const values = await form.validateFields();
    try {
      const response = await reApprovePerformFetch({
        priceChangeAppId: priceChangeState.editApplicationId,
        userUuid: user.uuid,
        supplierId: currentSupplier.id,
      }).unwrap();
      dispatch(priceChangeActions.setEditApplicationID(response.data.id));
    } finally {
      dispatch(priceChangeActions.loadingApplicationModal(false));
    }
  }, [
    currentSupplier.id,
    dispatch,
    priceChangeState.editApplicationId,
    reApprovePerformFetch,
    user.uuid,
  ]);

  // useEffect(() => {
  //   const checkResult = checkFetchResponse(reApproveResponse);
  //   if (checkResult.loading) return;
  //   if (checkResult.error) {
  //     dispatch(priceChangeActions.loadingApplicationModal(false));
  //     openNotification("error", "Ошибка", checkResult.message);
  //     return;
  //   }
  //   if (checkResult.data === undefined) return;
  //   dispatch(priceChangeActions.setEditApplicationID(checkResult.data.id));
  //   //обновляем модальное окно с инфо по заявке
  //   // applicationPerformFetch({
  //   //   parameters: { applicationId: checkResult.data.id },
  //   //   query: { activity: activeWares },
  //   // });
  //   // dispatch(priceChangeActions.reLoadApplications(true));
  //   dispatch(
  //     priceChangeActions.updateApplicationTableData({
  //       supplierId: currentSupplier.id,
  //       applicationId: checkResult.data.id,
  //     })
  //   );
  //   dispatch(priceChangeActions.loadingApplicationModal(false));
  //   // eslint-disable-next-line react-hooks/exhaustive-deps
  // }, [reApproveResponse]);

  const cancelFormationClick = useCallback(async () => {
    dispatch(priceChangeActions.loadingApplicationModal(true));
    try {
      await cancelFormationPerformFetch({
        priceChangeAppId: priceChangeState.editApplicationId,
        userUuid: user.uuid,
        supplierId: currentSupplier.id,
      }).unwrap();
    } finally {
      dispatch(priceChangeActions.loadingApplicationModal(false));
    }
  }, [
    cancelFormationPerformFetch,
    currentSupplier.id,
    dispatch,
    priceChangeState.editApplicationId,
    user.uuid,
  ]);

  // useEffect(() => {
  //   const checkResult = checkFetchResponse(cancelFormationResponse);
  //   if (checkResult.loading) return;
  //   if (checkResult.error) {
  //     dispatch(priceChangeActions.loadingApplicationModal(false));
  //     openNotification("error", "Ошибка", checkResult.message);
  //     return;
  //   }
  //   if (checkResult.data === undefined) return;
  //   //обновляем модальное окно с инфо по заявке
  //   // applicationPerformFetch({
  //   //   parameters: { applicationId: priceChangeState.editApplicationId },
  //   //   query: { activity: activeWares },
  //   // });
  //   dispatch(
  //     priceChangeActions.updateApplicationTableData({
  //       supplierId: currentSupplier.id,
  //       applicationId: priceChangeState.editApplicationId,
  //     })
  //   );
  //   dispatch(priceChangeActions.loadingApplicationModal(false));
  //   // eslint-disable-next-line react-hooks/exhaustive-deps
  // }, [cancelFormationResponse]);

  const sendToApproveClick = useCallback(async () => {
    dispatch(priceChangeActions.loadingApplicationModal(true));
    const values = await form.validateFields();

    const changeWaresPrice: IChangeWaresPriceApi[] = [];
    tableContent.forEach((record: IWaresLists) => {
      if (editPriceRows.includes(record.id)) {
        const regionsPrice: IRegionsPriceApi[] = [];
        record.regionsPrice.forEach((p: IRegionPriceWaresApi) => {
          if (p.newPrice)
            regionsPrice.push({
              id: p.id,
              newPrice: p.newPrice,
              comment: p.comment ? p.comment : "",
              lastPrice: p.lastPrice,
              lastDate: p.lastDate,
              yearPrice: p.yearPrice,
            });
        });
        changeWaresPrice.push({
          id: record.id,
          regions: regionsPrice,
        });
      }
    });

    const requestData: IPostApplicationRequest = {
      direction: values.direction,
      comment: values.comment,
      priceGroup: editWaresGroup,
      dateFrom: values.dateFrom.format("YYYY-MM-DD"),
      changeWares: changeWaresPrice,
      supplierCode: currentSupplier.id,
      status: StatusApplication.reApprove,
      // applicationId: priceChangeState.editApplicationId,
    };
    try {
      await sendToApprovePerformFetch({
        priceChangeAppId: priceChangeState.editApplicationId,
        userUuid: user.uuid,
        data: requestData,
        supplierId: currentSupplier.id,
      }).unwrap();
      closeModal();
    } finally {
      dispatch(priceChangeActions.loadingApplicationModal(false));
    }
  }, [
    closeModal,
    currentSupplier.id,
    dispatch,
    editPriceRows,
    editWaresGroup,
    form,
    priceChangeState.editApplicationId,
    sendToApprovePerformFetch,
    tableContent,
    user.uuid,
  ]);

  // useEffect(() => {
  //   const checkResult = checkFetchResponse(sendToApproveResponse);
  //   if (checkResult.loading) return;
  //   if (checkResult.error) {
  //     dispatch(priceChangeActions.loadingApplicationModal(false));
  //     openNotification("error", "Ошибка", checkResult.message);
  //     return;
  //   }
  //   if (checkResult.data === undefined) return;
  //   closeModal();
  //   dispatch(
  //     priceChangeActions.updateApplicationTableData({
  //       supplierId: currentSupplier.id,
  //       applicationId: priceChangeState.editApplicationId,
  //     })
  //   );
  //   dispatch(priceChangeActions.loadingApplicationModal(false));
  //   // eslint-disable-next-line react-hooks/exhaustive-deps
  // }, [sendToApproveResponse]);

  const groupClick = useCallback(() => {
    setVisibleGroup(true);
  }, []);

  const confirmSearch = useCallback((value: string) => {
    setSearchedColumn(value);
  }, []);

  return (
    <Fragment>
      <ApplicationComponent
        form={form}
        loading={priceChangeState.loadingApplicationModal}
        data={tableContent}
        closeModal={closeModal}
        visible={priceChangeState.viewApplicationAdd}
        // directions={directions}
        waresGroup={priceChangeState.waresGroup?.value}
        setActiveWares={setActiveWares}
        activeWares={activeWares}
        regions={regions}
        getColumnsAdd={getColumnsAdd}
        approvalPositions={approvalPositions}
        applyParameters={applyParameters}
        openCommentModal={openCommentModal}
        historyClick={historyClick}
        titleApplication={titleApplication}
        uploadExcel={uploadExcel}
        handleClickDownloadExcel={handleClickDownloadExcel}
        sendToApproveClick={sendToApproveClick}
        reApproveClick={reApproveClick}
        cancelFormationClick={cancelFormationClick}
        statusApplication={statusApplication}
        groupClick={groupClick}
        editApplicationId={priceChangeState.editApplicationId}
        baseDocument={baseDocument}
        confirmSearch={confirmSearch}
      />
      <CommentComponent
        form={formComment}
        closeModal={closeModalComment}
        visible={visibleComment}
        applyParameters={applyParametersComment}
      />
      <HistoryComponent
        // loading={loadingHistory}
        // data={dataHistory}
        closeModal={closeModalHistory}
        visible={visibleHistory}
        historyParams={historyParams}
      />
      <GroupContainer
        setVisibleGroup={setVisibleGroup}
        visibleGroup={visibleGroup}
        data={tableContent}
        regions={regions}
        applicationInputChange={onInputChange}
        applicationInputChangePrice={onInputChangePrice}
        formApplication={form}
        nameNewPriceCommon={nameNewPriceCommon}
      />
    </Fragment>
  );
};
