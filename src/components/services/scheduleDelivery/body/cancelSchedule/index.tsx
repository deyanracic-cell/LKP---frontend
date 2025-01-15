import {
    DatePicker,
    Form,
    Modal,
    Spin,
    Input,
    Select,
} from 'antd'
import { DateFormat, ICancelScheduleProps, IOptions, IValue } from 'types'
import { ReactComponent as ModalCloseIcon } from '../../../../../icons/cancel-icon.svg'
import locale from 'antd/es/date-picker/locale/ru_RU'
import dayjs, { Dayjs } from 'dayjs'
import _ from 'lodash'
import { ButtonDashed } from 'components/ui/buttonDashed/buttonDashed'
import { BaseButton } from 'components/ui/BaseButton/BaseButton'
import './styles.css'
import { TitleModal } from 'components/ui/titleModal/titleModal'
const { Option } = Select
const { TextArea } = Input

export const ModalCancelScheduleDelivery: React.FC<ICancelScheduleProps> = (
    props
) => {
    // const { data: prohibitionRegularPeriod } =
    //   scheduleDeliveryApi.endpoints.getProhibitionRegularPeriod.useQuery();
    return (
        <Modal
            className="modal ModalCancelScheduleDelivery"
            width="700px"
            // bodyStyle={{ overflowY: 'auto' }}
            styles={{ body: { overflowY: 'auto' } }}
            centered
            keyboard={false}
            maskClosable={false}
            getContainer={false}
            forceRender
            title={
                <TitleModal
                    text={
                        'Отключение ' +
                        (props.rowDelete?.isTemporarySchedule
                            ? 'временного'
                            : 'регулярного') +
                        ' графика поставки'
                    }
                />
            }
            open={props.visible}
            onCancel={props.closeModal}
            closeIcon={<ModalCloseIcon />}
            footer={
                <div className="ModalCancelScheduleDelivery__footer">
                    <ButtonDashed
                        key="close"
                        text="Отмена"
                        onClick={props.closeModal}
                    />
                    <BaseButton
                        key="save"
                        text="Подтвердить"
                        type="button"
                        onClick={() => props.applyParameters()}
                    />
                </div>
            }
        >
            <Spin spinning={props.loading} delay={300}>
                <Form
                    labelCol={{ span: 9 }}
                    form={props.form}
                    layout="horizontal"
                    size="small"
                    initialValues={{
                        formats: props.stateCommon.availableFormats,
                        cities: props.stateCommon.availableCities,
                    }}
                >
                    {_.isEmpty(props.rowDelete) ? (
                        <>
                            <Form.Item
                                className="ModalCancelScheduleDelivery__item"
                                name="formats"
                                label={
                                    <p className="ModalCancelScheduleDelivery__subtitle">
                                        Форматы
                                    </p>
                                }
                                rules={[{ required: true, message: '' }]}
                            >
                                <Select
                                    mode="multiple"
                                    maxTagCount="responsive"
                                    placeholder="Укажите форматы"
                                    optionFilterProp="children"
                                    allowClear={true}
                                    filterOption={(
                                        input: string,
                                        option: { children: string } | undefined
                                    ) =>
                                        option
                                            ? option.children
                                                  .toLowerCase()
                                                  .indexOf(
                                                      input.toLowerCase()
                                                  ) >= 0
                                            : false
                                    }
                                    onChange={(value: string | string[]) => {
                                        //@ts-ignore
                                        if (value.includes('all')) {
                                            let fr =
                                                props.stateCommon.availableFormats.map(
                                                    (param) => param.id
                                                )
                                            props.setFormatsParamsValue(fr)
                                            props.form.setFieldsValue({
                                                formats: fr,
                                            })
                                        } else {
                                            props.setFormatsParamsValue(value)
                                        }
                                    }}
                                >
                                    <Option value="all">Выбрать всё</Option>
                                    {props.stateCommon.availableFormats.map(
                                        (param: IValue) => (
                                            <Option
                                                key={param.id}
                                                value={param.id}
                                            >
                                                {param.id
                                                    ? param.value
                                                    : 'Формат не настроен'}
                                            </Option>
                                        )
                                    )}
                                </Select>
                            </Form.Item>
                            <Form.Item
                                className="ModalCancelScheduleDelivery__item"
                                name="cities"
                                label={
                                    <p className="ModalCancelScheduleDelivery__subtitle">
                                        Города
                                    </p>
                                }
                                rules={[{ required: true, message: '' }]}
                            >
                                <Select
                                    mode="multiple"
                                    maxTagCount="responsive"
                                    placeholder="Укажите города"
                                    optionFilterProp="children"
                                    allowClear={true}
                                    filterOption={(
                                        input: string,
                                        option: { children: string } | undefined
                                    ) =>
                                        option
                                            ? option.children
                                                  .toLowerCase()
                                                  .indexOf(
                                                      input.toLowerCase()
                                                  ) >= 0
                                            : false
                                    }
                                    onChange={(value: string | string[]) => {
                                        //@ts-ignore
                                        if (value.includes('all')) {
                                            let fr =
                                                props.stateCommon.availableCities.map(
                                                    (param: IValue) => param.id
                                                )
                                            props.setCitiesParamsValue(fr)
                                            props.form.setFieldsValue({
                                                cities: fr,
                                            })
                                        } else {
                                            props.setCitiesParamsValue(value)
                                        }
                                    }}
                                >
                                    <Option value="all">Выбрать всё</Option>
                                    {props.stateCommon.availableCities.map(
                                        (param: IValue) => (
                                            <Option
                                                key={param.id}
                                                value={param.id}
                                            >
                                                {param.id
                                                    ? param.value
                                                    : 'Город неопределен'}
                                            </Option>
                                        )
                                    )}
                                </Select>
                            </Form.Item>
                            <Form.Item
                                className="ModalCancelScheduleDelivery__item"
                                name="stores"
                                label={
                                    <p className="ModalCancelScheduleDelivery__subtitle">
                                        Магазины
                                    </p>
                                }
                                rules={[{ required: true, message: '' }]}
                            >
                                <Select
                                    mode="multiple"
                                    maxTagCount="responsive"
                                    placeholder="Укажите магазины"
                                    allowClear={true}
                                    optionFilterProp="children"
                                    filterOption={(
                                        input: string,
                                        option: { children: string } | undefined
                                    ) =>
                                        option
                                            ? option.children
                                                  .toLowerCase()
                                                  .indexOf(
                                                      input.toLowerCase()
                                                  ) >= 0
                                            : false
                                    }
                                    onChange={(value: string | string[]) => {
                                        //@ts-ignore
                                        if (value.includes('all')) {
                                            let fr = props.filterStores.map(
                                                (param: IValue) => param.id
                                            )
                                            props.form.setFieldsValue({
                                                store: fr,
                                            })
                                        } else {
                                        }
                                    }}
                                >
                                    <Option value="all">Выбрать всё</Option>
                                    {props.filterStores.map((param: IValue) => (
                                        <Option key={param.id} value={param.id}>
                                            {param.value}
                                        </Option>
                                    ))}
                                </Select>
                            </Form.Item>
                            <Form.Item
                                className="ModalCancelScheduleDelivery__item"
                                name="waresGroup"
                                label={
                                    <p className="ModalCancelScheduleDelivery__subtitle">
                                        Товарная группа
                                    </p>
                                }
                                rules={[{ required: true, message: '' }]}
                            >
                                <Select
                                    // mode="multiple"
                                    maxTagCount="responsive"
                                    placeholder="Укажите товарные группы"
                                    allowClear={true}
                                    optionFilterProp="children"
                                    showSearch
                                    filterOption={(
                                        input: string,
                                        option: { children: string } | undefined
                                    ) =>
                                        option
                                            ? option.children
                                                  .toLowerCase()
                                                  .indexOf(
                                                      input.toLowerCase()
                                                  ) >= 0
                                            : false
                                    }
                                >
                                    {props.stateCommon.availableWaresGroups.map(
                                        (param: IOptions) => (
                                            <Option
                                                key={param.id}
                                                value={param.id}
                                            >
                                                {param.value}
                                            </Option>
                                        )
                                    )}
                                </Select>
                            </Form.Item>
                            <Form.Item
                                className="ModalCancelScheduleDelivery__item"
                                name="producer"
                                label={
                                    <p className="ModalCancelScheduleDelivery__subtitle">
                                        Производитель
                                    </p>
                                }
                                rules={[{ required: true, message: '' }]}
                            >
                                <Select
                                    // mode="multiple"
                                    maxTagCount="responsive"
                                    placeholder="Укажите производителя"
                                    optionFilterProp="children"
                                    allowClear={true}
                                    showSearch
                                    filterOption={(
                                        input: string,
                                        option: { children: string } | undefined
                                    ) =>
                                        option
                                            ? option.children
                                                  .toLowerCase()
                                                  .indexOf(
                                                      input.toLowerCase()
                                                  ) >= 0
                                            : false
                                    }
                                >
                                    {props.stateCommon.availableProducers.map(
                                        (param: IOptions) => (
                                            <Option
                                                key={param.id}
                                                value={param.id}
                                            >
                                                {param.value}
                                            </Option>
                                        )
                                    )}
                                </Select>
                            </Form.Item>
                            <Form.Item
                                className="ModalCancelScheduleDelivery__item"
                                name="tempMode"
                                label={
                                    <p className="ModalCancelScheduleDelivery__subtitle">
                                        &deg;Т режим
                                    </p>
                                }
                                rules={[{ required: true, message: '' }]}
                            >
                                <Select
                                    mode="multiple"
                                    maxTagCount="responsive"
                                    placeholder="Укажите температурные режимы"
                                    optionFilterProp="children"
                                    allowClear={true}
                                    filterOption={(
                                        input: string,
                                        option: { children: string } | undefined
                                    ) =>
                                        option
                                            ? option.children
                                                  .toLowerCase()
                                                  .indexOf(
                                                      input.toLowerCase()
                                                  ) >= 0
                                            : false
                                    }
                                    onChange={(value: string | string[]) => {
                                        //@ts-ignore
                                        if (value.includes('all')) {
                                            let fr =
                                                props.stateCommon.availableTempModes.map(
                                                    (param: IOptions) =>
                                                        param.id
                                                )
                                            props.form.setFieldsValue({
                                                tempMode: fr,
                                            })
                                        }
                                    }}
                                >
                                    <Option value="all">Выбрать всё</Option>
                                    {props.stateCommon.availableTempModes.map(
                                        (param: IOptions) => (
                                            <Option
                                                key={param.id}
                                                value={param.id}
                                            >
                                                {param.value}
                                            </Option>
                                        )
                                    )}
                                </Select>
                            </Form.Item>
                        </>
                    ) : (
                        ''
                    )}
                    <Form.Item
                        className="ModalCancelScheduleDelivery__item"
                        name="dateFrom"
                        label={
                            <p className="ModalCancelScheduleDelivery__subtitle">
                                Отключить график с
                            </p>
                        }
                        // help={
                        //   prohibitionRegularPeriod
                        //     ? "Установлен запрет на изменение графиков в период: " +
                        //     prohibitionRegularPeriod?.startDate.dayjs.format(DateFormat.toStringDDDot) +
                        //       " - " +
                        //       prohibitionRegularPeriod?.endDate.dayjs.format(DateFormat.toStringDDDot)
                        //     : ""
                        // }
                        rules={[{ required: true, message: '' }]}
                    >
                        <DatePicker
                            format={DateFormat.toStringDDDot}
                            size="small"
                            style={{ width: '100%' }}
                            locale={locale}
                            disabledDate={(currentDate: Dayjs) => {
                                return currentDate < dayjs().startOf('day')
                                // || currentDate.isBetween(
                                //   prohibitionRegularPeriod?.startDate.dayjs,
                                //   prohibitionRegularPeriod?.endDate.dayjs,
                                //   "days",
                                //   "[]"
                                // );
                            }}
                        />
                    </Form.Item>
                    <Form.Item
                        className="ModalCancelScheduleDelivery__item"
                        name="comment"
                        label={
                            <p className="ModalCancelScheduleDelivery__subtitle">
                                Причины отключения
                            </p>
                        }
                        rules={[{ required: true, message: '' }]}
                    >
                        <TextArea rows={4} style={{ resize: 'none' }} />
                    </Form.Item>
                </Form>
            </Spin>
        </Modal>
    )
}
