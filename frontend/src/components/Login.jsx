import { useState } from "react";

function Login({ onLogin }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  async function handleSubmit(evt) {
    evt.preventDefault();
    setIsSubmitting(true);

    try {
      await onLogin({ email, password });
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <main className="auth">
      <form className="auth__form" onSubmit={handleSubmit}>
        <h1 className="auth__title">Inicia sesion</h1>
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
          {isSubmitting ? "Entrando..." : "Iniciar sesion"}
        </button>
      </form>
    </main>
  );
}

export default Login;
