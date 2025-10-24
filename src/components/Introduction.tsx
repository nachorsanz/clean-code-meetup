import { CheckCircle2, Code2, Users, Zap } from "lucide-react";
import "./Introduction.css";

export default function Introduction() {
  return (
    <div className="introduction">
      <div className="hero">
        <h1 className="hero-title">Clean Code & SOLID</h1>
        <p className="hero-subtitle">Escribiendo código que los humanos puedan entender</p>
      </div>

      <div className="intro-section presenter-section">
        <h2>Presentado por</h2>
        <div className="presenter-card">
          <div className="presenter-info">
            <h3>Nacho Rodríguez Sanz</h3>
            <p className="presenter-role">Lead Arquitect - Head of community frontend, Digital Centers</p>
          </div>
          <div className="company-info">
            <img src="/logo.png" alt="SpeedLearningWeek" className="presenter-logo" />
            <p className="company-label">SpeedLearningWeek</p>
          </div>
        </div>
      </div>

      <div className="intro-section">
        <h2>¿Qué es Clean Code?</h2>
        <p className="intro-text">
          Clean Code no es solo código que funciona. Es código que es{" "}
          <strong>fácil de leer, entender y modificar</strong>. Como dijo Robert C. Martin (Uncle Bob): "El código
          limpio parece haber sido escrito por alguien que se preocupa."
        </p>

        <div className="benefits-grid">
          <div className="benefit-card">
            <div className="benefit-icon">
              <Code2 size={32} />
            </div>
            <h3>Mantenible</h3>
            <p>Fácil de modificar y extender sin romper funcionalidad existente</p>
          </div>

          <div className="benefit-card">
            <div className="benefit-icon">
              <Users size={32} />
            </div>
            <h3>Legible</h3>
            <p>Otros desarrolladores (y tu yo del futuro) lo entenderán rápidamente</p>
          </div>

          <div className="benefit-card">
            <div className="benefit-icon">
              <Zap size={32} />
            </div>
            <h3>Escalable</h3>
            <p>Crece con las necesidades del proyecto sin convertirse en un caos</p>
          </div>

          <div className="benefit-card">
            <div className="benefit-icon">
              <CheckCircle2 size={32} />
            </div>
            <h3>Testeable</h3>
            <p>Fácil de probar y validar su correcto funcionamiento</p>
          </div>
        </div>
      </div>

      <div className="intro-section">
        <h2>Principios Fundamentales</h2>
        <div className="principles-list">
          <div className="principle-item">
            <div className="principle-number">1</div>
            <div>
              <h3>Nombres significativos</h3>
              <p>Variables, funciones y clases deben revelar su intención</p>
            </div>
          </div>

          <div className="principle-item">
            <div className="principle-number">2</div>
            <div>
              <h3>Funciones pequeñas</h3>
              <p>Una función debe hacer una cosa y hacerla bien</p>
            </div>
          </div>

          <div className="principle-item">
            <div className="principle-number">3</div>
            <div>
              <h3>No te repitas (DRY)</h3>
              <p>Evita la duplicación de código</p>
            </div>
          </div>

          <div className="principle-item">
            <div className="principle-number">4</div>
            <div>
              <h3>Comentarios mínimos</h3>
              <p>El código debe ser autoexplicativo</p>
            </div>
          </div>

          <div className="principle-item">
            <div className="principle-number">5</div>
            <div>
              <h3>Manejo de errores</h3>
              <p>Los errores son parte del flujo, no lo interrumpan</p>
            </div>
          </div>
        </div>
      </div>

      <div className="intro-section quote-section">
        <blockquote className="quote">
          <p>
            "Cualquiera puede escribir código que una computadora entienda. Los buenos programadores escriben código que
            los humanos pueden entender."
          </p>
          <footer>— Martin Fowler</footer>
        </blockquote>
      </div>
    </div>
  );
}
