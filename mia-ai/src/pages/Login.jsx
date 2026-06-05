import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import MiaLogo from '../components/MiaLogo'
import styles from './Login.module.css'

export default function Login() {
  const nav = useNavigate()
  const { login, register, loginAsGuest } = useAuth()
  const [tab, setTab] = useState('login') // 'login' | 'register'
  const [form, setForm] = useState({ name: '', email: '', password: '' })
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  const handle = (e) => setForm(f => ({ ...f, [e.target.name]: e.target.value }))

  const submit = async () => {
    setError('')
    setLoading(true)
    try {
      if (tab === 'login') {
        await login(form.email, form.password)
      } else {
        if (!form.name.trim()) throw new Error('Informe seu nome.')
        if (!form.email.trim()) throw new Error('Informe seu email.')
        if (form.password.length < 6) throw new Error('A senha deve ter ao menos 6 caracteres.')
        await register(form.name, form.email, form.password)
      }
      nav('/chat')
    } catch (e) {
      setError(e.message)
    } finally {
      setLoading(false)
    }
  }

  const guest = () => {
    loginAsGuest()
    nav('/chat')
  }

  const keyDown = (e) => { if (e.key === 'Enter') submit() }

  return (
    <div className={styles.page}>
      {/* Background decoration */}
      <div className={styles.bgLeft} />
      <div className={styles.bgRight} />

      <div className={styles.card}>
        {/* Logo */}
        <div className={styles.logoWrap} onClick={() => nav('/')}>
          <MiaLogo size={36} textSize="1.6rem" />
        </div>
        <p className={styles.tagline}>A inteligência da floresta</p>

        {/* Tabs */}
        <div className={styles.tabs}>
          <button
            className={`${styles.tab} ${tab === 'login' ? styles.tabActive : ''}`}
            onClick={() => { setTab('login'); setError('') }}
          >Entrar</button>
          <button
            className={`${styles.tab} ${tab === 'register' ? styles.tabActive : ''}`}
            onClick={() => { setTab('register'); setError('') }}
          >Criar conta</button>
        </div>

        {/* Form */}
        <div className={styles.form}>
          {tab === 'register' && (
            <div className={styles.field}>
              <label>Seu nome</label>
              <input
                name="name"
                type="text"
                placeholder="Como posso te chamar?"
                value={form.name}
                onChange={handle}
                onKeyDown={keyDown}
                autoFocus
              />
            </div>
          )}
          <div className={styles.field}>
            <label>Email</label>
            <input
              name="email"
              type="email"
              placeholder="seu@email.com"
              value={form.email}
              onChange={handle}
              onKeyDown={keyDown}
              autoFocus={tab === 'login'}
            />
          </div>
          <div className={styles.field}>
            <label>Senha</label>
            <input
              name="password"
              type="password"
              placeholder={tab === 'register' ? 'Mínimo 6 caracteres' : 'Sua senha'}
              value={form.password}
              onChange={handle}
              onKeyDown={keyDown}
            />
          </div>

          {error && <div className={styles.error}>{error}</div>}

          <button className={styles.btnSubmit} onClick={submit} disabled={loading}>
            {loading ? '🌿 Aguarde...' : tab === 'login' ? 'Entrar na MIA' : 'Criar minha conta'}
          </button>
        </div>

        <div className={styles.divider}><span>ou</span></div>

        <button className={styles.btnGuest} onClick={guest}>
          Continuar sem conta
        </button>

        <p className={styles.terms}>
          Ao continuar você concorda com os{' '}
          <a href="#">Termos de Uso</a> e{' '}
          <a href="#">Política de Privacidade</a>.
        </p>
      </div>

      {/* Leaf decorations */}
      <div className={styles.leafLeft}>🌿</div>
      <div className={styles.leafRight}>🍃</div>
    </div>
  )
}
