import React from "react";
import "./styles.css";
import { Button, Form, Popconfirm, Select, Table, Tooltip } from "antd";
import {
  PenaltyRegistryFormPropsType,
  PenaltyRegistrySupplierTableContentType,
  TypePaymentOptions,
  IEditableCellProps,
} from "types";
import {
  filterList,
  filterSearch,
  getColumnSearchProps,
  noWrapTitle,
} from "modules/utils";
const { Option } = Select;

export const PenaltyRegistryForm: React.FC<PenaltyRegistryFormPropsType> = (
  props
) => {
  const EditableCell: React.FC<IEditableCellProps> = ({
    editing,
    dataIndex,
    title,
    inputType,
    record,
    index,
    children,
    ...restProps
  }) => {
    return (
      <td {...restProps}>
        {editing ? (
          <Form.Item name={record.key} noStyle={true}>
            <Select
              className="select-solution"
              size="small"
              allowClear={true}
              placeholder="Решение"
              onClear={() => {
                props.supplierSolutionOnClear(record);
              }}
              onChange={(value) => {
                props.supplierSolutionOnChangeHandler(
                  // @ts-ignore
                  value,
                  record
                );
              }}
            >
              {props.paymentOptions.map((option: TypePaymentOptions) => (
                // @ts-ignore
                <Option key={option.id} value={option.id}>
                  {option.value}
                </Option>
              ))}
            </Select>
          </Form.Item>
        ) : (
          children
        )}
      </td>
    );
  };

  const columns = [
    {
      title: "ПЕРИОД",
      dataIndex: "date",
      align: "left",
      width: 100,
      responsive: ["sm"],
      ...getColumnSearchProps("date", "по периоду"),
    },
    {
      title: "СЕГМЕНТ",
      dataIndex: "segment",
      align: "left",
      responsive: ["sm"],
      width: 300,
      ellipsis: true,
      render: (segment: string) => (
        <Tooltip title={segment}>{noWrapTitle(segment)}</Tooltip>
      ),
      ...getColumnSearchProps("segment", "по сегменту"),
    },
    {
      title: noWrapTitle("УС, %"),
      dataIndex: "serviceLevel",
      align: "right",
      width: 70,
      // responsive: ["sm"],
      sorter: (
        a: PenaltyRegistrySupplierTableContentType,
        b: PenaltyRegistrySupplierTableContentType
      ) => a.serviceLevel - b.serviceLevel,
    },
    {
      title: "НЕДОПОСТАВКА",
      children: [
        {
          title: "Количество",
          dataIndex: "quantity",
          align: "right",
          responsive: ["xs"],
          sorter: (
            a: PenaltyRegistrySupplierTableContentType,
            b: PenaltyRegistrySupplierTableContentType
          ) => a.quantity - b.quantity,
        },
        {
          title: "Сумма",
          dataIndex: "sum",
          align: "right",
          responsive: ["xs"],
          width: 100,
          sorter: (
            a: PenaltyRegistrySupplierTableContentType,
            b: PenaltyRegistrySupplierTableContentType
          ) => a.sum - b.sum,
        },
      ],
    },
    {
      title: "ШТРАФ",
      children: [
        {
          title: "Процент",
          dataIndex: "penaltyPercentage",
          align: "right",
          responsive: ["xs"],
          width: 100,
          sorter: (
            a: PenaltyRegistrySupplierTableContentType,
            b: PenaltyRegistrySupplierTableContentType
          ) => a.penaltyPercentage - b.penaltyPercentage,
        },
        {
          title: "Сумма",
          dataIndex: "penaltySum",
          align: "right",
          responsive: ["xs"],
          width: 100,
          sorter: (
            a: PenaltyRegistrySupplierTableContentType,
            b: PenaltyRegistrySupplierTableContentType
          ) => a.penaltySum - b.penaltySum,
        },
      ],
    },
    {
      title: noWrapTitle('РЕШЕНИЕ ООО "ДВ НЕВАДА"'),
      children: [
        {
          title: "Статус",
          dataIndex: "managerSolution",
          // width: "auto",
          align: "left",
          responsive: ["sm"],
          render: (managerSolution: string) => noWrapTitle(managerSolution),
          filters: filterList(props.managerSolutionsFilter, props.loading),
          filterSearch: (input: any, record: any) =>
            filterSearch(input, record),
          onFilter: (
            value: string,
            record: PenaltyRegistrySupplierTableContentType
          ) => record.managerSolution === value,
        },
        {
          title: noWrapTitle("К оплате"),
          dataIndex: "amountToPay",
          align: "right",
          responsive: ["xs"],
          width: 100,
          render: (
            amountToPay: number,
            record: PenaltyRegistrySupplierTableContentType
          ) => {
            return record.attachments ? (
              <Button
                size="small"
                type="link"
                className=""
                onClick={() =>
                  props.downloadFileClick(record.segmentId, record.date)
                }
                title={"Соxранить основания для выставления счёта"}
              >
                {amountToPay}
              </Button>
            ) : (
              amountToPay
            );
          },
          sorter: (
            a: PenaltyRegistrySupplierTableContentType,
            b: PenaltyRegistrySupplierTableContentType
          ) => a.amountToPay - b.amountToPay,
        },
        {
          title: "Комментарий",
          dataIndex: "comment",
          align: "left",
          responsive: ["xs"],
          ...getColumnSearchProps("comment", "по комментарию"),
        },
      ],
    },
    {
      title: noWrapTitle("РЕШЕНИЕ ПОСТАВЩИКА"),
      children: [
        {
          title: "Статус",
          dataIndex: "supplierSolution",
          align: "left",
          editable: true,
          responsive: ["sm"],
          render: (supplierSolution: string) => supplierSolution,
          onCell: (record: PenaltyRegistrySupplierTableContentType) => ({
            record,
            inputType: "text",
            // dataIndex: col.dataIndex,
            // title: col.title,
            editing: props.isEditing(record),
          }),
        },
        {
          title: "Действие",
          dataIndex: "action",
          align: "left",
          //render: () => <a>Оформить</a>,
          render: (_: any, record: PenaltyRegistrySupplierTableContentType) =>
            getSupplierAction(record),
        },
      ],
    },
  ];

  function getSupplierAction(record: PenaltyRegistrySupplierTableContentType) {
    if (
      record.isAvailable &&
      record.supplierSolution !== undefined &&
      record.supplierSolution !== ""
    )
      return (
        <Popconfirm
          title="Вы уверены?"
          okText="Да"
          cancelText="Отмена"
          onConfirm={(e) => props.onConfirmHandler(e, record)}
        >
          <Button type="link">Оформить</Button>
        </Popconfirm>
      );
  }

  return (
    <Form form={props.form} component={false}>
      <Table
        className="penalty-table"
        id="penalty-table"
        loading={props.loading}
        components={{
          body: {
            cell: EditableCell,
          },
        }}
        // @ts-ignore
        columns={columns}
        dataSource={props.tableContent}
        bordered
        size={"small"}
        scroll={{ x: "100%" }}
        pagination={{
          position: ["bottomRight"],
          responsive: true,
          hideOnSinglePage: true,
          onShowSizeChange: (current, size) => props.setPageSize(size),
          pageSize: props.pageSize,
          // defaultPageSize: props.pageSize
        }}
        rowClassName={(record, index) =>
          index % 2 === 0 ? "table-row-light" : "table-row-dark"
        }
      />
      <Button
        key="ref"
        hidden={true}
        download
        href="# top"
        id="downloadFile"
      ></Button>
    </Form>
  );
};
