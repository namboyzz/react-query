import { Button, Modal, Popconfirm, Skeleton, Space, Table } from "antd";
import type { Book } from "../../../interfaces/book";
import { Link } from "react-router-dom";
import { EyeOutlined } from "@ant-design/icons";
import { useState } from "react";
import { useList } from "../../../hooks/useList";
import { useDelete } from "../../../hooks/useDelete";

const BookList = () => {
    const [selectedBook, setSelectedBook] = useState<Book | null>(null);
    const {data, isLoading, error} = useList({resource: 'books'});
    const {mutate} = useDelete({resource: 'books'});
    const handleShowDetail = (book: Book) => {
        setSelectedBook(book);
    }

const columns = [
  {
    title: 'Name',
    dataIndex: 'name',
    key: 'name',
  },
  {
    title: 'Price',
    dataIndex: 'price',
    key: 'price',
  },
  {
    title: 'Description',
    dataIndex: 'description',
    key: 'description',
  },
    {
        key: 'action',
        render: (item: Book) => {
            return (
                <Space>
                    <Popconfirm
                    title="Are you sure to delete this book?"
                    okText="Yes"
                    cancelText="No"
                    onConfirm={() => mutate(item.id)}
                    >
                    <Button type="primary" danger>
                        Delete
                    </Button>
                    </Popconfirm>
                    <Link to={`/books/edit/${item.id}`}  >
                        <Button type="primary">Edit</Button>
                    </Link>
                    <Button type="primary" onClick={() => handleShowDetail(item)}>
                        <EyeOutlined />
                    </Button>
                </Space>
            );
        }
    }
];
 if(isLoading) return <Skeleton active />;
 if(error) return <div>Something went wrong</div>
 console.log(data);
  return (
    <div>
        <h1>Quan ly sach</h1>
        <Link to="/books/add">
            <Button type="primary" style={{marginBottom: 16}}>Add Book</Button>
        </Link>
    <Table dataSource={data} columns={columns} />;
    {selectedBook && (
  <Modal
    title="Chi tiết sản phẩm"
    visible={selectedBook !== null}
    onCancel={() => setSelectedBook(null)}
    footer={null}
  >
    <p>{selectedBook.name}</p>
    <p>{selectedBook.price}</p>
    <p>{selectedBook.description}</p>
    {/* Thêm các phần tử khác để hiển thị thông  tin chi tiết sản phẩm */}
  </Modal>
)}
      
    </div>
  )
}

export default BookList
