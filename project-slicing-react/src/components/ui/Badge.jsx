import React from "react";

const Badge = ({
    children,
    variant = "standard", // standard, pill, chip
    color,                // success, info, warning
    hasDot = false,
    className = "",
}) => {

    let baseClass = "";

    switch (variant) {
        case "pill":
            baseClass = "pill";
            break;
        case "chip":
            baseClass = "chip";
            break;
        default:
            baseClass = "badge";
    }

    const colorClass = (variant === "pill" && color) ? `pill--${color}` : "";
    const finalClass = `${baseClass} ${colorClass} ${className}`.trim();

    return (
        <div className={finalClass}>
            {hasDot && <span className="badge__dot" aria-hidden="true"></span>}
            {children}
        </div>
    );
};

export { Badge };