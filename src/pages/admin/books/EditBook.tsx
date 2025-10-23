import type { FormProps } from 'antd';
import { Button, Form, Input, InputNumber, message, Skeleton } from 'antd';
import { useNavigate, useParams } from 'react-router-dom';
import type { Book } from '../../../interfaces/book';
import { useForm } from 'antd/es/form/Form';
import { useEdit } from '../../../hooks/useEdit';
import { useOne } from '../../../hooks/useOne';


type FieldType = {
    
  name?: string;
  price?: number;
  description?: string;
};

const EditBook: React.FC = () => {
  const navigate = useNavigate();
  const [form] = useForm();
  const [messageApi, contextHolder] = message.useMessage();
  const { id } = useParams();

  const { data, isLoading, error } = useOne({ resource: 'books', id: Number(id) });

  const { mutate } = useEdit({ resource: 'books', id: Number(id) });

  const onFinish: FormProps<FieldType>['onFinish'] = (values) => {
    mutate(values as Book, {
      onSuccess: () => {
        messageApi.success('Book edited successfully');
        navigate('/admin/books');
      },
      onError: () => {
        messageApi.error('Failed to edit book');
      }
    });
  };

  if (isLoading) return <Skeleton active />;
  if (error) return <div>Something went wrong</div>;

  return (
    <>
      {contextHolder}
      <Form
        form={form}
        name="basic"
        labelCol={{ span: 8 }}
        wrapperCol={{ span: 16 }}
        style={{ maxWidth: 600 }}
        initialValues={data}
        onFinish={onFinish}
        autoComplete="off"
      >
        <Form.Item<FieldType>
          label="name"
          name="name"
          rules={[
            { required: true, message: 'Please input your book name!' },
            { min: 3, message: 'Name must be at least 3 characters' }
          ]}
        >
          <Input />
        </Form.Item>

        <Form.Item<FieldType>
          label="price"
          name="price"
          rules={[
            { required: true, message: 'Please input your book price!' },
            {
              type: 'number',
              min: 0,
              max: 10000,
              message: 'Price must be between 0 and 10000'
            }
          ]}
        >
          <InputNumber />
        </Form.Item>

        <Form.Item<FieldType>
          label="description"
          name="description"
          rules={[
            { required: true, message: 'Please input your book description!' }
          ]}
        >
          <Input />
        </Form.Item>

        <Form.Item label={null}>
          <Button type="primary" htmlType="submit">
            Submit
          </Button>
        </Form.Item>
      </Form>
    </>
  );
};

export default EditBook;
