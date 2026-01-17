import React from "react";

const Container = ({ children, className = "" }) => {
    const finalClass = `container ${className}`.trim();
    return <div className={finalClass}>{children}</div>;
};

export { Container };