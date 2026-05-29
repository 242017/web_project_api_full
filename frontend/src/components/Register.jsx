import { useState } from "react";
import { Link } from "react-router-dom";

function Register({ onRegister }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  async function handleSubmit(evt) {
    evt.preventDefault();
    setIsSubmitting(true);

    try {
      await onRegister({ email, password });
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <main className="auth">
      <form className="auth__form" onSubmit={handleSubmit}>
        <h1 className="auth__title">Registrate</h1>
        <label className="auth__field">
          <input
            className="auth__input"
            type="email"
            name="email"
            placeholder="Email"
            value={email}
            onChange={(evt) => setEmail(evt.target.value)}
            required
          />
        </label>
        <label className="auth__field">
          <input
            className="auth__input"
            type="password"
            name="password"
            placeholder="Contrasena"
            value={password}
            onChange={(evt) => setPassword(evt.target.value)}
            required
          />
        </label>
        <button className="auth__button" type="submit" disabled={isSubmitting}>
          {isSubmitting ? "Registrando..." : "Registrate"}
        </button>
        <Link className="auth__link" to="/signin">
          ¿Ya eres miembro? Inicia sesion aqui
        </Link>
      </form>
    </main>
  );
}

export default Register;
