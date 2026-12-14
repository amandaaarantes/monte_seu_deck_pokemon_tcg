import "./Campo.css";

const Campo = ({
    id,
    label,
    type = "text",
    inputMode,
    placeholder,
    value,
    onChange,
    icone,
    className = "",
}) => {
    return (
        <div className={`campo-grupo ${className}`.trim()}>
            <label htmlFor={id} className="campo-label">
                {label}
            </label>

            <div className="campo-input-caixa">
                <input
                    id={id}
                    type={type}
                    inputMode={inputMode} // "numeric" abre o teclado de números no celular
                    className="campo-input cadastro-input"
                    placeholder={placeholder}
                    value={value}
                    onChange={onChange}
                />

                {icone && <span className="campo-area-icone">{icone}</span>}
            </div>
        </div>
    );
};

export default Campo;