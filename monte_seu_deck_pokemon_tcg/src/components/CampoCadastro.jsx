const CampoCadastro = ({
    id,
    label,
    type = "text",
    placeholder,
    value,
    onChange,
    icone,
    isMobile = false,
}) => {
    const styleCampo = {
        campoGrupo: {
            display: "flex",
            flexDirection: "column",
            gap: "6px",
        },
        label: {
            color: "#FFFFFF",
            fontFamily: "'Montserrat', sans-serif",
            fontSize: isMobile ? "14px" : "15px",
            fontWeight: 700,
            lineHeight: 1.2,
            marginLeft: "4px",
        },
        inputCaixa: {
            width: "100%",
            height: isMobile ? "42px" : "44px",
            backgroundColor: "#FFFFFF",
            borderRadius: "12px",
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            padding: "0 14px",
            boxSizing: "border-box",
            gap: "10px",
        },
        input: {
            flex: 1,
            width: "100%",
            minWidth: 0,
            border: "none",
            outline: "none",
            backgroundColor: "transparent",
            color: "#1C3B55",
            fontFamily: "'Montserrat', sans-serif",
            fontSize: isMobile ? "13px" : "14px",
            fontWeight: 600,
        },
        areaIcone: {
            display: "inline-flex",
            alignItems: "center",
            justifyContent: "center",
            color: "#330659",
            flexShrink: 0,
        },
    };

    return (
        <div style={styleCampo.campoGrupo}>
            <label htmlFor={id} style={styleCampo.label}>
                {label}
            </label>

            <div style={styleCampo.inputCaixa}>
                <input
                    id={id}
                    type={type}
                    className="cadastro-input"
                    placeholder={placeholder}
                    value={value}
                    onChange={onChange}
                    style={styleCampo.input}
                />

                {icone && <span style={styleCampo.areaIcone}>{icone}</span>}
            </div>
        </div>
    );
};

export default CampoCadastro;