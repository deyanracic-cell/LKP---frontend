import React, { useState, useEffect, useCallback } from "react";
import { useDispatch, useSelector } from "react-redux";
import { IRootState } from "redux/reducers/state";
import { PenaltyRegistryForm } from "components/services/undersupply/penaltyRegistry";
import {
  // UNDERSUPPLY_PENALTY_REGISTRY_SUPPLIER,
  UNDERSUPPLY_PENALTY_REGISTRY_SUPPLIER_SAVE,
  UNDERSUPPLY_PENALTY_SUPPLIER_PAYMENT_OPTIONS,
  UNDERSUPPLY_PENALTY_REGISTRY_SUPPLIER_CONFIRM,
  UNDERSUPPLY_PENALTY_ATTACHMENTS_DOWNLOAD,
} from "modules/endpoints";
import {
  // PenaltyRegistrySupplierTableContentType,
  PenaltyRegistrySupplierTableContentApiType,
  TypePaymentOptions,
  IValue,
  IPenaltyRegistryAttachmentsDownloadApi,
} from "types";
import { uuidv4 } from "modules/undersupply";
import { Form, Spin } from "antd";
import { commonActions, servicesActions } from "redux/actions";
import moment from "moment";
import { useFetch } from "hooks";
import { checkFetchResponse, openNotification } from "modules/common";
import { PageHeaderPenaltyRegistryContainer } from "../pageHeaderPenaltyRegistry";
import { ParametersPenaltyRegistryContainer } from "../parametersPenaltyRegistry";
import { getScrollPaginationTable } from "modules/utils";
import { downloadFile } from "containers/main/excel";
import { undersupplyApi } from "api/undersupply/api";
import { PenaltyRegistryResponse } from "api/undersupply/types";
import { useAppDispatch } from "redux/store";

const defaultPeriod = () => {
  const startYear = moment().startOf("year");
  const endYear = moment().endOf("year");

  return {
    startDate: {
      moment: startYear,
      dateString: startYear.format("DD.MM.YYYY"),
    },
    endDate: {
      moment: endYear,
      dateString: endYear.format("DD.MM.YYYY"),
    },
  };
};

const getSupplierSolutions = () => {
  return {
    offsetting: "Взаиморасчет",
    payInvoice: "Оплатить счет",
    promoDiscount: "Скидка на промо",
  };
};

export const PenaltyRegistryContainer: React.FC<any> = (props) => {
  const dispatch = useDispatch();
  const newDispatch = useAppDispatch();
  const instruction = useSelector(
    (state: IRootState) => state.common.instruction.penaltyregistry
  );
  const user = useSelector((state: IRootState) => state.user);
  const penaltyRegistryVisible = useSelector(
    (state: IRootState) => state.services.penaltyRegistryVisible
  );
  const segments = useSelector((state: IRootState) => state.common.segments);
  // const [tableContent, setTableContent] = useState(
  //   [] as PenaltyRegistrySupplierTableContentType[]
  // );
  const [paymentOptions, setPaymentOptions] = useState(
    [] as TypePaymentOptions[]
  );
  const [parametersVisible, setParametersVisible] = useState(false);
  const [period, setPeriod] = useState(defaultPeriod);
  const [loading, setLoading] = useState(false);
  const [changeProps, setChangeProps] = useState({
    recordKey: "",
    value: "",
  } as {
    recordKey: React.Key;
    value?: string;
  });
  const [pageSize, setPageSize] = useState(10);
  const [excelFetch, setExcelFetch] = useState(false);

  const [managerSolutionsFilter, setManagerSolutionsFilter] = useState(
    [] as string[]
  );

  // const {
  //   response: penaltyRegistryResponse,
  //   performFetch: penaltyRegistryPerformFetch,
  // } = useFetch(UNDERSUPPLY_PENALTY_REGISTRY_SUPPLIER);

  const {
    data: tableContent,
    refetch: getPenaltyRegistry,
    isFetching: tableLoading,
  } = undersupplyApi.endpoints.getPenaltyRegistry.useQuery({
    supplierCode: user.currentSupplier.id,
    periodStart: period.startDate.dateString,
    periodEnd: period.endDate.dateString,
  });
  const {
    response: paymentOptionsResponse,
    performFetch: paymentOptionsPerformFetch,
  } = useFetch(UNDERSUPPLY_PENALTY_SUPPLIER_PAYMENT_OPTIONS);
  const {
    response: penaltyRegistrySaveResponse,
    performFetch: penaltyRegistrySavePerformFetch,
  } = useFetch(UNDERSUPPLY_PENALTY_REGISTRY_SUPPLIER_SAVE);
  const {
    response: penaltyRegistryConfirmResponse,
    performFetch: penaltyRegistryConfirmPerformFetch,
  } = useFetch(UNDERSUPPLY_PENALTY_REGISTRY_SUPPLIER_CONFIRM);
  const {
    response: penaltyRegistryDownloadResponse,
    performFetch: penaltyRegistryDownloadPerformFetch,
  } = useFetch(UNDERSUPPLY_PENALTY_ATTACHMENTS_DOWNLOAD);

  const [form] = Form.useForm();

  // useEffect(() => {
  //   getPenaltyRegistry();
  //   // eslint-disable-next-line react-hooks/exhaustive-deps
  // }, [user.currentSupplier.id, period]);

  useEffect(() => {
    if (tableContent) fillFormInitialValues(tableContent);
  }, [tableContent]);

  useEffect(() => {
    // TODO: перенести получение (помещение в редакс) сегментов во что-нибудь "общее"
    dispatch(commonActions.getSegments());
    paymentOptionsPerformFetch();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    let pagePagination = getScrollPaginationTable(
      "a-content",
      "penalty-table"
    ).pagination;
    if (pagePagination) {
      setPageSize(pagePagination);
    }
    const filterSolution = tableContent?.reduce(
      (acc, element: PenaltyRegistryResponse) => {
        //@ts-ignore
        if (acc.map[element.managerSolution])
          // если данный город уже был
          return acc; // ничего не делаем, возвращаем уже собранное
        //@ts-ignore
        acc.map[element.managerSolution] = true; // помечаем как обработанный
        //@ts-ignore
        acc.solutions.push(element.managerSolution); // добавляем объект в массив
        return acc; // возвращаем собранное
      },
      {
        map: {}, // здесь будут отмечаться обработанные города
        solutions: [], // здесь конечный массив уникальных городов
      }
    ).solutions;
    setManagerSolutionsFilter(filterSolution ? filterSolution : []); // получаем конечный массив)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [tableContent]);

  // useEffect(() => {
  //   const checkResult = checkFetchResponse(penaltyRegistryResponse);
  //   if (checkResult.loading) return;
  //   if (checkResult.error) {
  //     setLoading(false);
  //     openNotification("error", "Ошибка", checkResult.message);
  //     return;
  //   }
  //   if (checkResult.data === undefined) return;
  //   setPenaltyRegistry(checkResult.data);
  //   setLoading(false);
  //   // eslint-disable-next-line react-hooks/exhaustive-deps
  // }, [penaltyRegistryResponse]);

  useEffect(() => {
    const checkResult = checkFetchResponse(paymentOptionsResponse);
    if (checkResult.loading) return;
    if (checkResult.error) {
      openNotification("error", "Ошибка", checkResult.message);
      return;
    }
    if (checkResult.data === undefined) return;
    setPaymentOptions(checkResult.data);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [paymentOptionsResponse]);

  useEffect(() => {
    const checkResult = checkFetchResponse(penaltyRegistrySaveResponse);
    if (checkResult.loading) return;
    if (checkResult.error) {
      openNotification("error", "Ошибка", checkResult.message);
      return;
    }
    if (checkResult.data === undefined) return;
    const index = tableContent?.findIndex(
      (item) => changeProps.recordKey === item.key
    );
    if (index && index > -1 && changeProps.value !== undefined) {
      const supplierSolutions = getSupplierSolutions();
      newDispatch(
        undersupplyApi.util.updateQueryData(
          "getPenaltyRegistry",
          {
            supplierCode: user.currentSupplier.id,
            periodStart: period.startDate.dateString,
            periodEnd: period.endDate.dateString,
          },
          (penaltyRegistryCache) => {
            // @ts-ignore
            penaltyRegistryCache[index].supplierSolutionId = changeProps.value;
            // @ts-ignore
            penaltyRegistryCache[index].supplierSolution = supplierSolutions[changeProps.value];
          }
        )
      );
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [penaltyRegistrySaveResponse]);

  useEffect(() => {
    const checkResult = checkFetchResponse(penaltyRegistryConfirmResponse);
    if (checkResult.loading) return;
    if (checkResult.error) {
      openNotification("error", "Ошибка", checkResult.message);
      return;
    }
    if (checkResult.data === undefined) return;    
    const index = tableContent?.findIndex(
      (item) => changeProps.recordKey === item.key
    );
    if (index && index > -1 ) {
      const supplierSolutions = getSupplierSolutions();
      newDispatch(
        undersupplyApi.util.updateQueryData(
          "getPenaltyRegistry",
          {
            supplierCode: user.currentSupplier.id,
            periodStart: period.startDate.dateString,
            periodEnd: period.endDate.dateString,
          },
          (penaltyRegistryCache) => {
            penaltyRegistryCache[index].isAvailable = false;
            // @ts-ignore
            penaltyRegistryCache[index].supplierSolution = supplierSolutions[penaltyRegistryCache[index].supplierSolutionId];
          }
        )
      );
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [penaltyRegistryConfirmResponse]);

  // TODO: разрешено редактировать только со статусом "Выставлен штраф"!
  const isEditing = (record: PenaltyRegistryResponse) => record.isAvailable;

  // function getPenaltyRegistry() {
  //   if (user.currentSupplier.id !== "") {
  //     setLoading(true);
  //     penaltyRegistryPerformFetch({
  //       parameters: {
  //         supplierCode: user.currentSupplier.id,
  //         periodStart: period.startDate.dateString,
  //         periodEnd: period.endDate.dateString,
  //       },
  //     });
  //   } else {
  //     setTableContent([]);
  //   }
  // }

  function fillFormInitialValues(result: PenaltyRegistryResponse[]) {
    let formInitialValues: any = {};
    if (result.length > 0) {
      result.forEach((element: PenaltyRegistryResponse) => {
        if (element.supplierSolutionId !== "")
          formInitialValues[element.key] = element.supplierSolutionId;
      });
    }
    form.setFieldsValue(formInitialValues);
  }

  // const setPenaltyRegistry = (
  //   data: PenaltyRegistrySupplierTableContentApiType[] | undefined
  // ) => {
  //   let result: PenaltyRegistryResponse[] = [];
  //   if (data === undefined) return;
  //   data.forEach((element: PenaltyRegistrySupplierTableContentApiType) => {
  //     result.push({
  //       key: uuidv4(),
  //       date: element.date,
  //       segment: element.segment.value,
  //       segmentId: element.segment.id,
  //       serviceLevel: element.pureServiceLevel,
  //       quantity: element.undersupplyQuantity,
  //       sum: element.undersupplySum,
  //       penaltyPercentage: element.penaltyPercentage,
  //       penaltySum: element.penaltyAmount,
  //       managerSolution: element.managerSolution.value,
  //       amountToPay: element.amountToPay,
  //       comment: element.comment,
  //       supplierSolution: element.supplierSolution.value,
  //       supplierSolutionId: element.supplierSolution.id,
  //       isAvailable: element.isAvailable,
  //       attachments: element.attachments,
  //     });
  //   });
  //   // setTableContent(result);
  //   fillFormInitialValues(result);
  // };

  const handleSearch = (
    selectedKeys: string[],
    confirm: () => void,
    dataIndex: string
  ) => {
    confirm();
    // setSearchText(selectedKeys[0])
    // setSearchedColumn(dataIndex)
  };

  const handleReset = (clearFilters: () => void) => {
    clearFilters();
    // setSearchText('')
  };

  const supplierSolutionOnChangeHandler = (
    value: string,
    record: PenaltyRegistryResponse
  ) => {
    if (value !== record.supplierSolutionId) {
      const segment: IValue | undefined = segments.find(
        (el: IValue) => el.id === record.segmentId
      );
      if (segment === undefined) return;

      let requestData: any = [];
      requestData.push({
        supplier: user.currentSupplier.id,
        date: record.date,
        segment: segment.id,
        supplierSolution: value,
        userUuid: user.uuid,
      });
      setChangeProps({ recordKey: record.key, value: value });
      penaltyRegistrySavePerformFetch({ data: requestData });
    }
  };

  const supplierSolutionOnClear = (record: PenaltyRegistryResponse) => {
    const index = tableContent?.findIndex(
      (item) => changeProps.recordKey === item.key
    );
    if (index && index > -1) {
      newDispatch(
        undersupplyApi.util.updateQueryData(
          "getPenaltyRegistry",
          {
            supplierCode: user.currentSupplier.id,
            periodStart: period.startDate.dateString,
            periodEnd: period.endDate.dateString,
          },
          (penaltyRegistryCache) => {
            penaltyRegistryCache[index].supplierSolution = "";
            penaltyRegistryCache[index].supplierSolutionId = "";
          }
        )
      );
    }
  };

  const onCloseHandler = () => {
    dispatch(servicesActions.setPenaltyRegistryVisible(false));
  };

  function onConfirmHandler(
    e: React.MouseEvent<HTMLElement> | undefined,
    record: PenaltyRegistryResponse
  ) {
    const segment: IValue | undefined = segments.find(
      (el: IValue) => el.id === record.segmentId
    );
    if (segment === undefined) return;

    let requestData: any = [];
    requestData.push({
      supplierCode: user.currentSupplier.id,
      date: record.date,
      segmentCode: segment.id,
      userUuid: user.uuid,
    });
    setChangeProps({ recordKey: record.key });
    penaltyRegistryConfirmPerformFetch({ data: requestData });
  }

  const downloadFileClick = useCallback(
    (segment: string, date: string) => {
      setLoading(true);
      setExcelFetch(true);
      penaltyRegistryDownloadPerformFetch({
        parameters: {
          supplierCode: user.currentSupplier.id,
          date: date,
          segmentCode: segment,
        },
      });
    },
    [penaltyRegistryDownloadPerformFetch, user.currentSupplier.id]
  );

  useEffect(() => {
    if (!excelFetch) return;
    const checkResult = checkFetchResponse(penaltyRegistryDownloadResponse);
    if (checkResult.loading) return;
    if (checkResult.error) {
      setLoading(false);
      openNotification("error", "Ошибка", checkResult.message);
      setExcelFetch(false);
      return;
    }
    if (checkResult.data === undefined) return;
    const data = checkResult.data as IPenaltyRegistryAttachmentsDownloadApi[];
    data.map((i: IPenaltyRegistryAttachmentsDownloadApi) =>
      downloadFile(
        i.base64,
        "",
        `${i.name}_${user.currentSupplier.value}.${i.extension}`
      )
    );
    setLoading(false);
    setExcelFetch(false);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [penaltyRegistryDownloadResponse]);

  return (
    <div className="div-table" style={{ height: "var(--LAYOUT_HEIGHT)" }}>
      <Spin size="large" spinning={loading} delay={300}>
        <PageHeaderPenaltyRegistryContainer
          setParametersVisible={setParametersVisible}
          refreshTableContent={getPenaltyRegistry}
          user={user}
          instruction={instruction}
        />
        <ParametersPenaltyRegistryContainer
          parametersVisible={parametersVisible}
          setParametersVisible={setParametersVisible}
          period={period}
          setPeriod={setPeriod}
        />
        <PenaltyRegistryForm
          tableContent={tableContent ? tableContent : []}
          handleSearch={handleSearch}
          handleReset={handleReset}
          form={form}
          isEditing={isEditing}
          supplierSolutionOnChangeHandler={supplierSolutionOnChangeHandler}
          supplierSolutionOnClear={supplierSolutionOnClear}
          penaltyRegistryVisible={penaltyRegistryVisible}
          onCloseHandler={onCloseHandler}
          onConfirmHandler={onConfirmHandler}
          paymentOptions={paymentOptions}
          period={period}
          setPeriod={setPeriod}
          loading={tableLoading}
          pageSize={pageSize}
          setPageSize={setPageSize}
          downloadFileClick={downloadFileClick}
          managerSolutionsFilter={managerSolutionsFilter}
        />
      </Spin>
    </div>
  );
};
