import React from 'react';
import { Form, Input as AntInput } from 'antd';

const AntTextArea = ({ name, label, rules, ...rest }) => {
  return (
    <Form.Item name={name} label={label} rules={rules}>
      <AntInput.TextArea {...rest} />
    </Form.Item>
  );
};

export { AntTextArea };
