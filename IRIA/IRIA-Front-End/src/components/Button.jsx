import React from 'react';
import { Button as AntButton } from 'antd';
import "../styles/Button.css";

const Button = ({ text, onClick, type = "default", block = true, customClass = "", htmlType="button", loading = false }) => {
  return (
    <AntButton
      type={type}
      onClick={onClick}
      loading={loading}
      block={block}
      className={`custom-btn ${customClass}`}
      style={{minHeight:"40px",minWidth:"150px"}}
      htmlType={htmlType}
    >
      {text}
    </AntButton>
  );
};

export { Button };
