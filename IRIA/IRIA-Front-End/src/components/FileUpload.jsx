import React from 'react';
import { Form, Upload as AntUpload, Button } from 'antd';
import { UploadOutlined } from '@ant-design/icons';

const FileUpload = ({ name, label, rules, ...rest }) => {
  return (
    <Form.Item
      name={name}
      label={label}
      rules={rules}
    >
      <AntUpload {...rest}>
        <Button style={{height:"40px"}} type='button' icon={<UploadOutlined />}>Click to upload</Button>
      </AntUpload>
    </Form.Item>
  );
};

export  {FileUpload};
