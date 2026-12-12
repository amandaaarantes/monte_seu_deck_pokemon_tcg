import "./BotaoAuth.css";

const BotaoAuth = ({
    label,
    children,
    type = "submit",
    onClick,
    className = "",
    estiloExtra = {},
}) => {
    return (
        <button
            type={type}
            onClick={onClick}
            className={`botao-auth ${className}`.trim()}
            style={Object.keys(estiloExtra).length > 0 ? estiloExtra : undefined}
        >
            {label || children}
        </button>
    );
};

export default BotaoAuth;