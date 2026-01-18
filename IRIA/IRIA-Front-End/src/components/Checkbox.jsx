import React from 'react';
import { Form, Checkbox as AntCheckBox } from 'antd';

const Checkbox= ({ name, label, rules, ...rest }) => {
  return (
    <Form.Item
      name={name}
      label={label}
      valuePropName="checked"
      rules={rules}
    >
      <AntCheckBox {...rest} />
    </Form.Item>
  );
};

export  {Checkbox};
