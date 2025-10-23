import React from 'react';
import type { FormProps } from 'antd';
import { Button, Form, Input, InputNumber, message } from 'antd';
import { useAdd } from '../../../hooks/useAdd';
import type { Book } from '../../../interfaces/book';
import { useNavigate } from 'react-router-dom';

type FieldType = {
  name?: string;
  price?: number;
  description?: string;
};
const BookAdd: React.FC = () => {
    const [messageApi,contextHolder] = message.useMessage();
    const navigate = useNavigate();
    const {mutate} = useAdd({resource: 'books'});
    const onFinish: FormProps<FieldType>['onFinish'] = (values) => {
        mutate(values as Book, {
            onSuccess: () => {
                messageApi.success('Add book successfully');
                navigate('/');
            },
            onError: () => {
                messageApi.error('Failed to add book');
            }
        });
};
    return (
        <>
        {contextHolder}
        <Form
    name="basic"
    labelCol={{ span: 8 }}
    wrapperCol={{ span: 16 }}
    style={{ maxWidth: 600 }}
    initialValues={{ remember: true }}
    onFinish={onFinish}
    autoComplete="off"
  >
    <Form.Item<FieldType>
      label="name"
      name="name"
      rules={[{ required: true, message: 'Please input your book name!' },{
        min: 3, message: 'Name must be at least 3 characters',
      }]}
    >
      <Input />
    </Form.Item>

    <Form.Item<FieldType>
      label="price"
      name="price"
      rules={[{ required: true, message: 'Please input your book price!' },{
        type: 'number', min: 0, message: 'khong duoc nho hon 0 va khong duoc lon hon 10000',
      }]}
    >
      <InputNumber />
    </Form.Item>
    <Form.Item<FieldType>
      label="description"
      name="description"
      rules={[{ required: true, message: 'Please input your book description!' }]}>
      <Input />
    </Form.Item>

    <Form.Item label={null}>
      <Button type="primary" htmlType="submit">
        Submit
      </Button>
    </Form.Item>
  </Form>
  </>
    )
}

export default BookAdd;