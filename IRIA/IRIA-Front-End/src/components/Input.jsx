import React from 'react';
import { Form, Input as AntInput } from 'antd';

const Input = ({ name, label, rules, type = "text", ...rest }) => {
  return (
    <Form.Item name={name} label={label} rules={rules}>
      {type === "password" ? (
        <AntInput.Password {...rest} />
      ) : (
        <AntInput {...rest} />
      )}
    </Form.Item>
  );
};

export { Input };
