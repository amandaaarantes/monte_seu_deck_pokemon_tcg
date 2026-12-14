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
    erro, // mensagem de erro da validação (se não tiver erro, vem vazio)
    className = "",
}) => {
    return (
        <div className={`campo-grupo ${className}`.trim()}>
            <label htmlFor={id} className="campo-label">
                {label}
            </label>

            {/* Se tiver erro, a caixa ganha uma borda para destacar o campo */}
            <div className={`campo-input-caixa ${erro ? "campo-com-erro" : ""}`.trim()}>
                <input
                    id={id}
                    type={type}
                    inputMode={inputMode} // "numeric" abre o teclado de números no celular
                    className="campo-input cadastro-input"
                    placeholder={placeholder}
                    value={value}
                    onChange={onChange}
                    aria-invalid={erro ? "true" : "false"}
                />

                {icone && <span className="campo-area-icone">{icone}</span>}
            </div>

            {/* Mensagem de erro logo abaixo do campo */}
            {erro && <span className="campo-erro">{erro}</span>}
        </div>
    );
};

export default Campo;