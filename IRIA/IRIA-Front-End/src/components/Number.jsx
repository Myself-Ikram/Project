import React from 'react';
import { Form, Input } from 'antd';

const Number = ({ name, label, rules, ...rest }) => {
  return (
    <Form.Item
      name={name}
      label={label}
      rules={rules}
    >
      <Input {...rest} style={{ width: "100%" }} />
    </Form.Item>
  );
};

export { Number };
