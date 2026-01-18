import React from 'react';
import { Form, Select as AntSelect } from 'antd';

const Select = ({ name, label, rules, options, disabled, ...rest }) => {
  return (
    <Form.Item name={name} label={label} rules={rules}>
      <AntSelect {...rest} showSearch disabled={disabled}>
        {options.map((option) => (
          <AntSelect.Option key={option.value} value={option.value}>
            {option.label}
          </AntSelect.Option>
        ))}
      </AntSelect>
    </Form.Item>
  );
};

export { Select };
