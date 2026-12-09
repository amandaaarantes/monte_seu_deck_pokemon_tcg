const BotaoAuth = ({
    label,
    children,
    type = "submit",
    onClick,
    isMobile = false,
    estiloExtra = {},
}) => {
    const styleBotao = {
        width: "100%",
        maxWidth: isMobile ? "220px" : "250px",
        height: isMobile ? "44px" : "48px",
        backgroundColor: "#9FCCFF",
        color: "#330659",
        border: "none",
        borderRadius: "24px",
        fontFamily: "'Montserrat', sans-serif",
        fontSize: isMobile ? "16px" : "18px",
        fontWeight: 800,
        cursor: "pointer",
        boxShadow: "0 6px 14px rgba(51, 6, 89, 0.25)",
        display: "inline-flex",
        alignItems: "center",
        justifyContent: "center",
        ...estiloExtra,
    };

    return (
        <button type={type} onClick={onClick} style={styleBotao}>
            {label || children}
        </button>
    );
};

export default BotaoAuth;