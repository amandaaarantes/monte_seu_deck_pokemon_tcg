import "./BotaoAuth.css";

const BotaoAuth = ({
    label,
    children,
    type = "submit",
    onClick,
    className = "",
    estiloExtra = {},
    disabled = false, // true enquanto o pedido está sendo enviado (evita clicar duas vezes)
}) => {
    return (
        <button
            type={type}
            onClick={onClick}
            disabled={disabled}
            className={`botao-auth ${className}`.trim()}
            style={Object.keys(estiloExtra).length > 0 ? estiloExtra : undefined}
        >
            {label || children}
        </button>
    );
};

export default BotaoAuth;