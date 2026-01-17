import React from "react";

const Button = ({
    children,
    variant = "primary",
    size = "normal",
    href,
    className = "",
    ...props
}) => {
    const baseClass = "btn";
    const variantClass =
        variant !== "primary" ? `btn--${variant}` : "btn--primary";
    const sizeClass = size !== "normal" ? `btn--${size}` : "";

    const finalClass =
        `${baseClass} ${variantClass} ${sizeClass} ${className}`.trim();

    if (href) {
        return (
            <a href={href} className={finalClass} {...props}>
                {children}
            </a>
        );
    }

    return (
        <button className={finalClass} {...props}>
            {children}
        </button>
    );
};

export { Button };
