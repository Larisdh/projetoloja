'use client';

import React, { useState } from 'react';
// ...existing code...
// substituído next/navigation por expo-router para evitar erro de resolução do módulo
import { useRouter } from 'expo-router';

export default function LoginPage() {
  const router = useRouter();
  const [showManagerLogin, setShowManagerLogin] = useState(false);
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  const enterAsCustomer = () => {
    router.push('/produtos');
  };

  const submitManager = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    if (password === '1234') {
      router.push('/explore');
    } else {
      setError('Senha incorreta');
    }
  };

  return (
    <main style={styles.container}>
      <div style={styles.card}>
        <h1 style={styles.title}>Bem-vindo ao TechMarket</h1>

        <div style={styles.actions}>
          <button style={styles.button} onClick={enterAsCustomer}>
            Entrar como cliente
          </button>

          <button
            style={{ ...styles.button, ...styles.ghost }}
            onClick={() => {
              setError('');
              setPassword('');
              setShowManagerLogin((s) => !s);
            }}
            type="button"
          >
            Entrar como gerente
          </button>
        </div>

        {showManagerLogin && (
          <form onSubmit={submitManager} style={styles.form}>
            <label style={styles.label}>
              Senha do gerente
              <input
                autoFocus
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                style={styles.input}
                placeholder="Digite a senha"
                aria-label="Senha do gerente"
              />
            </label>
            <div style={styles.formActions}>
              <button type="submit" style={styles.button}>
                Entrar
              </button>
              <button
                type="button"
                style={{ ...styles.button, ...styles.ghost }}
                onClick={() => {
                  setShowManagerLogin(false);
                  setPassword('');
                  setError('');
                }}
              >
                Cancelar
              </button>
            </div>
            {error && <p style={styles.error}>{error}</p>}
          </form>
        )}
      </div>
    </main>
  );
}

const styles: Record<string, React.CSSProperties> = {
  container: {
    minHeight: '100vh',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    background: '#f6f8fa',
    padding: 20,
  },
  card: {
    width: '100%',
    maxWidth: 420,
    padding: 24,
    borderRadius: 8,
    boxShadow: '0 6px 18px rgba(0,0,0,0.08)',
    background: '#fff',
  },
  title: {
    margin: 0,
    marginBottom: 16,
    fontSize: 20,
    textAlign: 'center',
  },
  actions: {
    display: 'flex',
    gap: 12,
    justifyContent: 'center',
    marginBottom: 12,
    flexWrap: 'wrap',
  },
  button: {
    padding: '10px 16px',
    borderRadius: 6,
    border: 'none',
    cursor: 'pointer',
    background: '#0070f3',
    color: '#fff',
    fontWeight: 600,
  },
  ghost: {
    background: '#eaeef8',
    color: '#111827',
  },
  form: {
    marginTop: 8,
  },
  label: {
    display: 'block',
    fontSize: 14,
    marginBottom: 8,
  },
  input: {
    width: '100%',
    padding: '8px 10px',
    borderRadius: 6,
    border: '1px solid #d1d5db',
    marginTop: 6,
    boxSizing: 'border-box',
  },
  formActions: {
    display: 'flex',
    gap: 8,
    marginTop: 12,
  },
  error: {
    color: '#b91c1c',
    marginTop: 8,
  },
};