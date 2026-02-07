import { useState } from "react";
import { Mail, Lock, Trophy } from "lucide-react";
import "./auth.css";
import api from "../../services/api";

type LoginProps = {
  onLoginSuccess: () => void;
  onGoToSignUp: () => void;
};

export function Login({ onLoginSuccess, onGoToSignUp }: LoginProps) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    // Campos obligatorios
    if (!email.trim() || !password.trim()) {
      setError("Los campos son obligatorios");
      return;
    }

    setLoading(true);

    try {
      const res = await api.post("/auth/login", {
        email: email.trim().toLowerCase(),
        password,
      });

      // Guardar token JWT
      localStorage.setItem("token", res.data.access_token);

      setLoading(false);
      onLoginSuccess();
    } catch (err) {
      setLoading(false);
      setError("Credenciales no válidas");
    }
  };

  return (
    <div className="auth-page">
      <div className="auth-card">
        <div className="auth-header">
          <div className="auth-badge">
            <Trophy size={36} />
          </div>

          <h1 className="auth-title">MetaTrack</h1>
          <p className="auth-subtitle">
            Plataforma de retos para desarrollo personal
          </p>
        </div>

        <form className="auth-form" onSubmit={handleSubmit}>
          <div className="auth-field">
            <label className="auth-label">Correo electrónico</label>
            <div className="auth-inputWrap">
              <Mail className="auth-icon" size={18} />
              <input
                className="auth-input"
                type="email"
                placeholder="tu@email.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                autoComplete="email"
              />
            </div>
          </div>

          <div className="auth-field">
            <label className="auth-label">Contraseña</label>
            <div className="auth-inputWrap">
              <Lock className="auth-icon" size={18} />
              <input
                className="auth-input"
                type="password"
                placeholder="••••••••"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                autoComplete="current-password"
              />
            </div>
          </div>

          {error && <div className="auth-alert">{error}</div>}

          <button className="auth-btn" type="submit" disabled={loading}>
            {loading ? "Validando..." : "Iniciar sesión"}
          </button>

          <button
            type="button"
            className="auth-link"
            onClick={onGoToSignUp}
          >
            ¿No tienes cuenta? Regístrate
          </button>
        </form>
      </div>
    </div>
  );
}
