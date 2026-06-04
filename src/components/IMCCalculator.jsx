import { useState } from "react";

const categorias = [
  { label: "Abaixo do peso", min: 0,    max: 18.5, color: "#185FA5", bg: "#E6F1FB" },
  { label: "Peso normal",    min: 18.5, max: 25,   color: "#3B6D11", bg: "#EAF3DE" },
  { label: "Sobrepeso",      min: 25,   max: 30,   color: "#854F0B", bg: "#FAEEDA" },
  { label: "Obesidade I",    min: 30,   max: 35,   color: "#A32D2D", bg: "#FCEBEB" },
  { label: "Obesidade II+",  min: 35,   max: 999,  color: "#791F1F", bg: "#F7C1C1" },
];

const barColors = ["#85B7EB", "#97C459", "#FAC775", "#F09595", "#E24B4A"];
const barFlex   = [2, 2.5, 2.5, 2, 2];
const totalFlex = barFlex.reduce((a, b) => a + b, 0);

function getCategoria(imc) {
  return categorias.find((c) => imc >= c.min && imc < c.max) || categorias[categorias.length - 1];
}

function getBarPct(imc) {
  if (imc < 18.5) return Math.max(2, (imc / 18.5) * (barFlex[0] / totalFlex) * 100);
  if (imc < 25)   return (barFlex[0] / totalFlex) * 100 + ((imc - 18.5) / 6.5) * (barFlex[1] / totalFlex) * 100;
  if (imc < 30)   return ((barFlex[0] + barFlex[1]) / totalFlex) * 100 + ((imc - 25) / 5) * (barFlex[2] / totalFlex) * 100;
  if (imc < 35)   return ((barFlex[0] + barFlex[1] + barFlex[2]) / totalFlex) * 100 + ((imc - 30) / 5) * (barFlex[3] / totalFlex) * 100;
  return Math.min(97, ((barFlex[0] + barFlex[1] + barFlex[2] + barFlex[3]) / totalFlex) * 100 + ((imc - 35) / 10) * (barFlex[4] / totalFlex) * 100);
}

export default function IMCCalculator() {
  const [peso, setPeso]     = useState("");
  const [altura, setAltura] = useState("");
  const [resultado, setResultado] = useState(null);

  function calcular() {
    const p = parseFloat(peso);
    const a = parseFloat(altura);
    if (!p || !a || p <= 0 || a <= 0) return;
    const imc = p / (a * a);
    setResultado({ imc: parseFloat(imc.toFixed(1)), cat: getCategoria(imc), pct: getBarPct(imc) });
  }

  function resetar() {
    setPeso(""); setAltura(""); setResultado(null);
  }

  return (
    <div style={styles.shell}>
      {/* cabeçalho */}
      <div style={styles.header}>
        <p style={styles.headerSub}>Índice de Massa Corporal</p>
        <h1 style={styles.headerTitle}>Calculadora<br />de IMC</h1>
      </div>

      {/* corpo */}
      <div style={styles.body}>

        {/* campo peso */}
        <div style={styles.field}>
          <span style={styles.fieldLabel}>Peso</span>
          <div style={styles.inputRow}>
            <input
              type="number"
              placeholder="70"
              value={peso}
              onChange={(e) => setPeso(e.target.value)}
              style={styles.input}
            />
            <span style={styles.unit}>kg</span>
          </div>
        </div>

        {/* campo altura */}
        <div style={styles.field}>
          <span style={styles.fieldLabel}>Altura</span>
          <div style={styles.inputRow}>
            <input
              type="number"
              placeholder="1.70"
              step="0.01"
              value={altura}
              onChange={(e) => setAltura(e.target.value)}
              style={styles.input}
            />
            <span style={styles.unit}>m</span>
          </div>
        </div>

        {/* botão */}
        <button onClick={resultado ? resetar : calcular} style={styles.btn}>
          {resultado ? "Calcular novamente" : "Calcular IMC"}
        </button>

        {/* resultado */}
        {resultado && (
          <div style={{ ...styles.resultCard, background: resultado.cat.bg, marginTop: 20 }}>
            <span style={styles.fieldLabel}>Seu resultado</span>
            <div style={{ ...styles.imcNumber, color: resultado.cat.color }}>
              {resultado.imc}
            </div>
            <div style={{ ...styles.imcLabel, color: resultado.cat.color }}>
              {resultado.cat.label}
            </div>
            <div style={styles.imcSub}>
              IMC entre {resultado.cat.min === 0 ? "—" : resultado.cat.min} e{" "}
              {resultado.cat.max === 999 ? "+" : resultado.cat.max}
            </div>

            {/* barra */}
            <div style={styles.barOuter}>
              <div style={styles.barTrack}>
                {barColors.map((c, i) => (
                  <div key={i} style={{ ...styles.barSeg, background: c, flex: barFlex[i] }} />
                ))}
              </div>
              <div style={{ position: "relative", height: 14 }}>
                <div
                  style={{
                    ...styles.marker,
                    left: `${resultado.pct}%`,
                    transition: "left 0.5s cubic-bezier(.34,1.56,.64,1)",
                  }}
                />
              </div>
              <div style={styles.catRow}>
                {["Abaixo\ndo peso", "Normal", "Sobrepeso", "Obesidade\nI", "Obesidade\nII+"].map((t, i) => (
                  <span key={i} style={styles.catLabel}>{t}</span>
                ))}
              </div>
            </div>
          </div>
        )}

        <div style={{ height: 32 }} />
      </div>
    </div>
  );
}

const styles = {
  shell: {
    maxWidth: 390,
    margin: "0 auto",
    minHeight: "100vh",
    background: "#f5f0e8",
    fontFamily: "'DM Sans', sans-serif",
    display: "flex",
    flexDirection: "column",
  },
  header: {
    background: "#0d0d0d",
    padding: "48px 28px 36px",
    color: "#f5f0e8",
  },
  headerSub: {
    fontSize: 12,
    color: "#666",
    letterSpacing: "0.5px",
    marginBottom: 8,
    fontWeight: 400,
  },
  headerTitle: {
    fontFamily: "'DM Serif Display', serif",
    fontSize: 36,
    fontWeight: 400,
    lineHeight: 1.1,
    letterSpacing: "-0.5px",
    color: "#f5f0e8",
  },
  body: {
    background: "#f5f0e8",
    borderRadius: "24px 24px 0 0",
    marginTop: -16,
    padding: "28px 24px 0",
    flex: 1,
  },
  field: { marginBottom: 16 },
  fieldLabel: {
    fontSize: 11,
    fontWeight: 500,
    color: "#999",
    textTransform: "uppercase",
    letterSpacing: "0.8px",
    display: "block",
    marginBottom: 6,
  },
  inputRow: {
    display: "flex",
    alignItems: "center",
    background: "#fff",
    borderRadius: 16,
    border: "1px solid #e5dfd5",
    overflow: "hidden",
  },
  input: {
    border: "none",
    outline: "none",
    background: "transparent",
    padding: "14px 16px",
    fontSize: 24,
    fontFamily: "'DM Serif Display', serif",
    color: "#0d0d0d",
    width: "100%",
    MozAppearance: "textfield",
  },
  unit: {
    padding: "0 16px 0 0",
    fontSize: 13,
    color: "#bbb",
    fontWeight: 500,
    whiteSpace: "nowrap",
  },
  btn: {
    width: "100%",
    background: "#0d0d0d",
    color: "#f5f0e8",
    border: "none",
    borderRadius: 16,
    padding: "16px",
    fontFamily: "'DM Sans', sans-serif",
    fontSize: 15,
    fontWeight: 500,
    cursor: "pointer",
    marginTop: 4,
  },
  resultCard: {
    borderRadius: 20,
    padding: "20px",
  },
  imcNumber: {
    fontFamily: "'DM Serif Display', serif",
    fontSize: 56,
    lineHeight: 1,
    marginTop: 4,
  },
  imcLabel: {
    fontSize: 14,
    fontWeight: 500,
    marginTop: 4,
  },
  imcSub: {
    fontSize: 12,
    color: "#888",
    marginTop: 2,
  },
  barOuter: { marginTop: 16 },
  barTrack: {
    height: 8,
    borderRadius: 8,
    overflow: "hidden",
    display: "flex",
    gap: 2,
  },
  barSeg: { height: "100%" },
  marker: {
    position: "absolute",
    width: 3,
    height: 14,
    background: "#0d0d0d",
    borderRadius: 2,
    top: 0,
  },
  catRow: {
    display: "flex",
    justifyContent: "space-between",
    marginTop: 6,
  },
  catLabel: {
    fontSize: 9,
    color: "#aaa",
    textAlign: "center",
    whiteSpace: "pre-line",
    flex: 1,
  },
};
