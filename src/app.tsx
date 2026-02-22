import { createRoot } from "react-dom/client";
import { useState } from "react";
import {
  Layout,
  Row,
  Menu,
  Col,
  DatePicker,
  Divider,
  Card,
  Table,
  Space,
} from "antd";
import type { CardProps, InputNumberProps, InputProps } from "antd";
import { InputNumber } from "antd";
import { MenuItemType } from "antd/es/menu/interface";

const { Header, Footer, Sider, Content } = Layout;

const onChange: InputNumberProps["onChange"] = (value) => {
  console.log("changed", value);
};

type t = (date: any) => void;
const onChangeDate: t = (value) => {
  console.log("change date", value);
};

const initialData = [
  { id: 1, user_name: "张三", age: 28, status: "active" },
  { id: 2, user_name: "李四", age: 32, status: "paused" },
  { id: 3, user_name: "王五", age: 12, status: "paused" },
  { id: 4, user_name: "赵六", age: 22, status: "paused" },
];

const items: MenuItemType = {
  key: 1,
  danger: false,
  icon: 1,
  title: "hello",
};

const p = [items];
// const [isModalOpen, setIsModalOpen] = useState(false);
// const [editingId, setEditingId] = useState(null); // 记录正在编辑哪一行
//
const handleEdit = (record: any) => {
  // setEditingId(record.id);
  // setIsModalOpen(true);
  //
  // 核心：手动映射字段名
};

const stylesCard: CardProps["styles"] = {
  root: {
    boxShadow: "0 8px 16px rgba(0,0,0,0.06)",
    borderRadius: 8,
  },
  title: {
    fontSize: 16,
    fontWeight: 500,
  },
};

const stylesCardFn: CardProps["styles"] = (info) => {
  if (info.props.variant === "outlined") {
    return {
      root: {
        borderColor: "#696FC7",
        boxShadow: "0 8px 16px #A7AAE1",
        borderRadius: 8,
        margin: 16,
        padding: 16,
      },
      extra: {
        color: "#696FC7",
      },
      title: {
        fontSize: 16,
        fontWeight: 500,
        color: "#A7AAE1",
      },
    }; // satisfies CardProps["styles"];
  }
};

const root = createRoot(document.body);
root.render(
  <div style={{ margin: "0 auto" }}>
    <h1>💖 Hello World!</h1>
    <Layout
      style={{
        margin: "24px 16px",
        padding: 24,
        minHeight: 280,
        borderRadius: "8px",
        minWidth: 1200,
      }}
    >
      <Header>header</Header>
      <Layout>
        <Sider collapsible>
          <Menu
            theme="dark"
            defaultSelectedKeys={["1"]}
            mode="inline"
            items={p}
          />
        </Sider>
        <Content>
          <div
            style={{
              background: "#fff",
              padding: 24,
              borderRadius: "8px",
              minHeight: 380,
              maxWidth: 1200, // 设置最大宽度
              margin: "0 auto", // 水平居中
            }}
          >
            <Card styles={stylesCardFn}>
              <Table
                dataSource={initialData}
                columns={[
                  { title: "姓名", dataIndex: "user_name" },
                  { title: "年龄", dataIndex: "age" },
                  {
                    title: "操作",
                    render: (_, record) => (
                      <a onClick={() => handleEdit(record)}>编辑</a>
                    ),
                  },
                ]}
                style={{
                  margin: 8,
                  padding: 24,
                  border: 8,
                }}
              />
            </Card>
            <Space></Space>
            <Card>
              <Col>this is new col</Col>
            </Card>
            <DatePicker size="small" onChange={onChangeDate} />
            <InputNumber
              size="small"
              min={1}
              max={10}
              defaultValue={3}
              onChange={onChange}
            />
            ;
          </div>
        </Content>
      </Layout>
      <Divider />
    </Layout>
    <Footer>footer</Footer>
  </div>,
);
