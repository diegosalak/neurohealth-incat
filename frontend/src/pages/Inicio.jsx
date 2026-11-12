import { Link } from 'react-router';

export default function Inicio() {
  return <main className="landing shell">
    <header className="topbar"><Link className="brand" to="/"><b>N</b><span>neuro<strong>health</strong><small>INCAT · seguimiento funcional</small></span></Link><span className="badge"><i/> Entorno piloto</span></header>
    <section className="hero">
      <div><span className="eyebrow">SEGUIMIENTO CLÍNICO · CIDP / PDIC</span><h1>Una mirada clara a la evolución funcional.</h1><p>Registra evaluaciones INCAT, consulta el historial y revisa cambios en el tiempo junto a tu equipo de atención.</p><div className="actions"><Link className="button primary" to="/medico">Ingresar como médico <span>→</span></Link><Link className="button" to="/paciente">Consultar como paciente</Link></div><small className="disclaimer">Piloto académico con datos ficticios. No ingreses datos clínicos reales.</small></div>
      <div className="visual" aria-hidden="true"><div className="ring r1"/><div className="ring r2"/><div className="core"><small>INCAT</small><b>10</b><span>puntos posibles</span></div><label>↘ Evolución</label><label>● Seguimiento continuo</label></div>
    </section>
    <section className="features"><article><b>01</b><h2>Evaluación estructurada</h2><p>Registra puntuaciones de extremidades superiores e inferiores en una experiencia sencilla.</p></article><article><b>02</b><h2>Historia en contexto</h2><p>Consulta puntajes previos, cambios y fechas en un mismo lugar.</p></article><article><b>03</b><h2>Diseñada para acompañar</h2><p>Una vista adaptable a computador, tableta y móvil.</p></article></section>
    <footer className="footer"><b>NeuroHealth INCAT</b><span>Herramienta piloto · No reemplaza el criterio clínico.</span></footer>
  </main>;
}
