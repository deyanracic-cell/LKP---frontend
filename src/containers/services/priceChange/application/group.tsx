import React, { Fragment, useCallback, useEffect, useState } from "react";
import { GroupComponent } from "components/services/priceChange/application/group";
import {
  IChangeData,
  IChangePriceData,
  IGroupContainersProps,
  IGroupData,
  IWaresLists,
} from "types";
import { Form } from "antd";
import { CommentComponent } from "components/services/priceChange/application/comment";
import { openNotification } from "modules/common";
import { GroupCopyComponent } from "components/services/priceChange/application/groupCopy";

export const GroupContainer: React.FC<IGroupContainersProps> = (
  props: IGroupContainersProps
) => {
  const [selectedRowKeys, setSelectedRowKeys] = useState([] as string[]);
  const [selectedCopyRowKeys, setSelectedCopyRowKeys] = useState(
    [] as string[]
  );

  const [form] = Form.useForm();
  const [formComment] = Form.useForm();
  const [loading, setLoading] = useState(false);
  const [visibleComment, setVisibleComment] = useState(false);
  const [visibleGroupCopy, setVisibleGroupCopy] = useState(false);
  const [commentParams, setCommentParams] = useState(
    {} as { rowIndex: number }
  );
  const [data, setData] = useState([] as IGroupData[]);
  const [copyParams, setCopyParams] = useState(
    {} as { field: string; value: string }
  );

  useEffect(() => {
    setLoading(true);
    setData(
      props.data.map((i: IWaresLists) => ({
        id: i.id,
        name: i.name,
        price: "",
        comment: "",
      }))
    );
    setLoading(false);
  }, [props.data]);

  const onInputChange = useCallback(
    (key: string, records: { index: number; value: string | number }[]) => {
      const newData = [...data];
      records.forEach((record) => {
        //@ts-ignore
        newData[record.index][key] = record.value;
      });
      setData(newData);
    },
    [data]
  );

  function nameNewPrice(id: string) {
    return "newPrice" + id;
  }

  const closeModalGroup = useCallback(() => {
    props.setVisibleGroup(false);
    form.resetFields();
  }, [form, props]);

  const applyParametersGroup = useCallback(async () => {
    const values = await form.validateFields();
    setLoading(true);
    if (!selectedRowKeys.length) {
      openNotification(
        "error",
        "Ошибка при сохранении заявки",
        "Нет данных для изменения"
      );
      setLoading(false);
      return false;
    }
    const newPrice = {};
    const changePrice: IChangePriceData[] = [];
    const changeComment: IChangeData[] = [];
    data.forEach((record: IGroupData, rowIndex: number) => {
      if (selectedRowKeys.includes(record.id)) {
        // const price = form.getFieldValue(nameNewPrice(record.id));
        if (values.field?.includes("price")) {
          values.region.forEach((regId: string) => {
            Object.assign(newPrice, {
              [props.nameNewPriceCommon(record.id, regId)]: record.price,
            });
            changePrice.push({
              index: rowIndex,
              value: record.price,
              regionId: regId,
              recordId: record.id,
            });
          });
        }
        if (values.field?.includes("comment")) {
          values.region.forEach((regId: string) => {
            changeComment.push({
              index: rowIndex,
              value: record.comment,
              regionId: regId,
            });
          });
        }
      }
    });
    props.applicationInputChangePrice(changePrice);
    props.applicationInputChange("comment", changeComment);
    props.formApplication.setFieldsValue({
      ...newPrice,
    });
    closeModalGroup();
    setLoading(false);
  }, [closeModalGroup, data, form, props, selectedRowKeys]);

  const copyPriceClick = useCallback(
    (recordId: string) => {
      const value = form.getFieldValue(nameNewPrice(recordId));
      setCopyParams({ field: "price", value: value ? value : "" });
      setSelectedCopyRowKeys([recordId]);
      setVisibleGroupCopy(true);
    },
    [form]
  );

  const copyCommentClick = useCallback((recordId: string, value: string) => {
    setCopyParams({ field: "comment", value: value ? value : "" });
    setSelectedCopyRowKeys([recordId]);
    setVisibleGroupCopy(true);
  }, []);

  /* COMMENT */
  const closeModalComment = useCallback(() => {
    setVisibleComment(false);
    setCommentParams({} as { rowIndex: number });
    formComment.resetFields();
  }, [formComment]);

  const applyParametersComment = useCallback(async () => {
    const values = await formComment.validateFields();
    onInputChange("comment", [
      { index: commentParams.rowIndex, value: values.comment },
    ]);
    closeModalComment();
  }, [closeModalComment, commentParams.rowIndex, formComment, onInputChange]);

  const openCommentModal = useCallback(
    (rowIndex: number, text: string) => {
      formComment.setFieldsValue({ comment: text });
      setCommentParams({ rowIndex: rowIndex });
      setVisibleComment(true);
    },
    [formComment]
  );

  /*GROUP COPY */

  const closeModalGroupCopy = useCallback(() => {
    setVisibleGroupCopy(false);
  }, []);

  const applyGroupCopy = useCallback(() => {
    const dataChg: {index: number, value: string | number, recordId: string}[] = [];
    data.forEach((record, index) => {
      if (selectedCopyRowKeys.includes(record.id)) {
        dataChg.push({ index: index, value: copyParams.value, recordId: record.id });
      }
    });
    if (copyParams.field === 'price'){
      const newPrice = dataChg.reduce(
        (a, v) => ({ ...a, [nameNewPrice(v.recordId)]: v.value }),
        {}
      );
      form.setFieldsValue({
        ...newPrice,
      });

    }
    onInputChange(copyParams.field, dataChg);
    setSelectedRowKeys(selectedCopyRowKeys);
    closeModalGroupCopy();
  }, [closeModalGroupCopy, copyParams.field, copyParams.value, data, form, onInputChange, selectedCopyRowKeys]);

  return (
    <Fragment>
      <GroupComponent
        form={form}
        loading={loading}
        closeModal={closeModalGroup}
        visible={props.visibleGroup}
        applyParameters={applyParametersGroup}
        data={data}
        selectedRowKeys={selectedRowKeys}
        setSelectedRowKeys={setSelectedRowKeys}
        regions={props.regions}
        openCommentModal={openCommentModal}
        onInputChange={onInputChange}
        nameNewPrice={nameNewPrice}
        copyPriceClick={copyPriceClick}
        copyCommentClick={copyCommentClick}
      />
      <CommentComponent
        form={formComment}
        closeModal={closeModalComment}
        visible={visibleComment}
        applyParameters={applyParametersComment}
      />
      <GroupCopyComponent
        data={data}
        closeModal={closeModalGroupCopy}
        visible={visibleGroupCopy}
        applyParameters={applyGroupCopy}
        selectedRowKeys={selectedCopyRowKeys}
        setSelectedRowKeys={setSelectedCopyRowKeys}
        copyParams={copyParams}
      />
    </Fragment>
  );
};
