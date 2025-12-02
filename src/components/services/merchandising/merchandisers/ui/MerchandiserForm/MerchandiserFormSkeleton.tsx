import React, { memo } from 'react';

import { Flex, Form, Skeleton } from 'antd';

import cls from './MerchandiserForm.module.scss';

const MerchandiserFormSkeleton = memo(() => {
    return (
        <Form labelCol={{ span: 7 }} layout="horizontal" size="small">
            <Form.Item className={cls.uploadPhoto} label="Фото">
                <Flex gap={10}>
                    <Skeleton.Image active />
                    <Flex vertical gap={10}>
                        <Skeleton.Input active size="small" />

                        <Skeleton.Input active size="small" />

                        <div className={cls.deactivateBtnSkeleton}>Деактивация мерчандайзера</div>
                    </Flex>
                </Flex>
            </Form.Item>

            <Form.Item label="Фамилия">
                <Skeleton.Input active block />
            </Form.Item>

            <Form.Item label="Имя">
                <Skeleton.Input active block />
            </Form.Item>

            <Form.Item label="Отчество">
                <Skeleton.Input active block />
            </Form.Item>

            <Form.Item label="Дата рождения">
                <Skeleton.Input active block />
            </Form.Item>

            <Form.Item label="Номер телефона">
                <Skeleton.Input active block />
            </Form.Item>

            <Form.Item label="Эл. почта">
                <Skeleton.Input active block />
            </Form.Item>

            <Form.Item label="Паспорт">
                <Skeleton.Input active block />
            </Form.Item>

            <Form.Item label="Номер медкнижки">
                <Skeleton.Input active block />
            </Form.Item>

            <Form.Item label="ИНН">
                <Skeleton.Input active block />
            </Form.Item>

            <Form.Item
                label="ФИО ответственного за мерчандайзера"
                className={cls.responsibleFullName}
            >
                <Skeleton.Input active block />
            </Form.Item>

            <Form.Item label="Телефон ответственного">
                <Skeleton.Input active block />
            </Form.Item>

            <Form.Item label="Эл. почта ответственного">
                <Skeleton.Input active block />
            </Form.Item>

            <Form.Item>
                <Skeleton.Input active block />
            </Form.Item>

            <Flex gap={20}>
                <Skeleton.Button active size="large" shape="round" block />
                <Skeleton.Button active size="large" shape="round" block />
            </Flex>
        </Form>
    );
});

export default MerchandiserFormSkeleton;
