import "./Campo.css";

const Campo = ({
    id,
    label,
    type = "text",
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