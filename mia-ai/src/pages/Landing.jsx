import React, { useEffect, useRef } from 'react'
import { useNavigate } from 'react-router-dom'
import MiaLogo from '../components/MiaLogo'
import styles from './Landing.module.css'

const SUGGESTIONS = [
  'O que é a Amazônia?',
  'Escreva um poema sobre a floresta',
  'Como funciona a fotossíntese?',
  'Me ajude a criar um email profissional',
]

const FEATURES = [
  {
    icon: '🌿',
    title: 'Nascida no Amazonas',
    desc: 'Uma IA com identidade e alma brasileira, criada com orgulho do Norte do Brasil.'
  },
  {
    icon: '🧠',
    title: 'Inteligência Profunda',
    desc: 'Respostas elaboradas, contextuais e precisas para qualquer desafio.'
  },
  {
    icon: '💬',
    title: 'Conversa Natural',
    desc: 'Interface fluida que parece uma conversa real com alguém que realmente te entende.'
  },
  {
    icon: '🔒',
    title: 'Privacidade Total',
    desc: 'Seus dados ficam no seu dispositivo. Sem rastreamento, sem surpresas.'
  },
]

const DEMO_MESSAGES = [
  { role: 'user', text: 'Qual é o animal mais fascinante da Amazônia?' },
  { role: 'ai', text: 'Fascinante pergunta! 🌿 A Amazônia é um tesouro de biodiversidade. Eu destacaria o **boto-cor-de-rosa** (*Inia geoffrensis*) — um golfinho de rio que vive nas águas escuras do Amazonas e é cercado de lendas indígenas belíssimas. Diz a tradição que ele se transforma em homem nas noites de festa para seduzir as moças da ribeira...' },
]

export default function Landing() {
  const nav = useNavigate()
  const heroRef = useRef(null)
  const particlesRef = useRef(null)

  useEffect(() => {
    // Animate particles
    const container = particlesRef.current
    if (!container) return
    const colors = ['#1DB954', '#C9A84C', '#F5EDD6']
    for (let i = 0; i < 18; i++) {
      const p = document.createElement('div')
      const size = Math.random() * 5 + 2
      const left = Math.random() * 100
      const delay = Math.random() * 5
      const duration = Math.random() * 4 + 4
      const dx = (Math.random() - 0.5) * 60
      p.style.cssText = `
        position:absolute; bottom:${Math.random() * 40}%;
        left:${left}%; width:${size}px; height:${size}px;
        border-radius:50%; background:${colors[Math.floor(Math.random() * colors.length)]};
        opacity:0; --dx:${dx}px;
        animation: particle-rise ${duration}s ${delay}s ease-out infinite;
      `
      container.appendChild(p)
    }
    return () => { if (container) container.innerHTML = '' }
  }, [])

  return (
    <div className={styles.page}>
      {/* NAV */}
      <nav className={styles.nav}>
        <MiaLogo size={28} textSize="1.25rem" />
        <div className={styles.navLinks}>
          <a href="#features">Recursos</a>
          <a href="#demo">Demo</a>
          <button className={styles.navBtn} onClick={() => nav('/login')}>
            Entrar
          </button>
        </div>
      </nav>

      {/* HERO */}
      <section className={styles.hero} ref={heroRef}>
        <div className={styles.particles} ref={particlesRef} />
        {/* Pulse rings */}
        <div className={styles.pulseRing} style={{ animationDelay: '0s' }} />
        <div className={styles.pulseRing} style={{ animationDelay: '1s' }} />
        <div className={styles.pulseRing} style={{ animationDelay: '2s' }} />

        <div className={styles.heroContent}>
          <div className={`${styles.badge} animate-fade-up opacity-0`}>
            🌿 Feita no Amazonas, Brasil
          </div>
          <h1 className={`${styles.heroTitle} animate-fade-up opacity-0 delay-100`}>
            A inteligência<br />
            <em>da floresta</em><br />
            para o mundo
          </h1>
          <p className={`${styles.heroSub} animate-fade-up opacity-0 delay-200`}>
            MIA é uma IA diferente de tudo que você já viu. Calorosa, precisa e única —
            como a Amazônia que a inspirou.
          </p>
          <div className={`${styles.heroCtas} animate-fade-up opacity-0 delay-300`}>
            <button className={styles.btnPrimary} onClick={() => nav('/login')}>
              Conversar com a MIA
            </button>
            <button className={styles.btnSecondary} onClick={() => document.getElementById('demo').scrollIntoView({ behavior: 'smooth' })}>
              Ver como funciona →
            </button>
          </div>
          {/* Suggestion chips */}
          <div className={`${styles.chips} animate-fade-up opacity-0 delay-400`}>
            {SUGGESTIONS.map((s, i) => (
              <span key={i} className={styles.chip} onClick={() => nav('/login')}>{s}</span>
            ))}
          </div>
        </div>

        {/* Decorative tree */}
        <div className={styles.treeDecor}>
          <svg viewBox="0 0 200 340" fill="none" xmlns="http://www.w3.org/2000/svg" className={styles.treeSvg}>
            <path d="M100 320 L100 180" stroke="#C9A84C" strokeWidth="3" strokeLinecap="round" />
            <path d="M100 260 L70 230 M100 260 L130 230" stroke="#C9A84C" strokeWidth="1.5" strokeLinecap="round" opacity="0.5" />
            <ellipse cx="100" cy="150" rx="60" ry="80" fill="#0D2B1F" stroke="#1DB954" strokeWidth="1.5" />
            <ellipse cx="70" cy="130" rx="40" ry="55" fill="#0D2B1F" stroke="#1DB954" strokeWidth="1" opacity="0.7" />
            <ellipse cx="130" cy="135" rx="38" ry="50" fill="#0D2B1F" stroke="#1DB954" strokeWidth="1" opacity="0.7" />
            <path d="M100 80 L100 220 M100 120 L75 145 M100 120 L125 145 M100 155 L80 175 M100 155 L120 175"
              stroke="#C9A84C" strokeWidth="0.8" strokeLinecap="round" opacity="0.6" />
            {[...Array(8)].map((_, i) => (
              <circle
                key={i}
                cx={60 + Math.random() * 80}
                cy={60 + Math.random() * 140}
                r={1.5}
                fill="#C9A84C"
                opacity={0.4 + Math.random() * 0.6}
              />
            ))}
          </svg>
        </div>
      </section>

      {/* FEATURES */}
      <section className={styles.features} id="features">
        <div className={styles.sectionLabel}>Por que MIA?</div>
        <h2 className={styles.sectionTitle}>Uma IA diferente de todas as outras</h2>
        <div className={styles.featureGrid}>
          {FEATURES.map((f, i) => (
            <div key={i} className={styles.featureCard}>
              <span className={styles.featureIcon}>{f.icon}</span>
              <h3>{f.title}</h3>
              <p>{f.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* DEMO */}
      <section className={styles.demo} id="demo">
        <div className={styles.sectionLabel}>Veja ao vivo</div>
        <h2 className={styles.sectionTitle}>MIA em ação</h2>
        <div className={styles.demoWindow}>
          <div className={styles.demoBar}>
            <span className={styles.dot} style={{ background: '#ff5f57' }} />
            <span className={styles.dot} style={{ background: '#febc2e' }} />
            <span className={styles.dot} style={{ background: '#28c840' }} />
            <span style={{ marginLeft: 'auto', color: 'var(--text-muted)', fontSize: '0.75rem', fontFamily: 'var(--font-mono)' }}>mia.ai/chat</span>
          </div>
          <div className={styles.demoChat}>
            {DEMO_MESSAGES.map((m, i) => (
              <div key={i} className={m.role === 'user' ? styles.demoUserMsg : styles.demoAiMsg}>
                {m.role === 'ai' && (
                  <div className={styles.demoAvatar}>
                    <svg width="18" height="18" viewBox="0 0 40 40" fill="none">
                      <path d="M20 4C20 4 6 10 6 24C6 32 12 36 20 36C28 36 34 32 34 24C34 10 20 4 20 4Z" fill="#0D2B1F" stroke="#1DB954" strokeWidth="2" />
                      <path d="M20 8V30" stroke="#C9A84C" strokeWidth="1.5" strokeLinecap="round" />
                    </svg>
                  </div>
                )}
                <div className={m.role === 'user' ? styles.demoUserBubble : styles.demoAiBubble}>
                  {m.text}
                </div>
              </div>
            ))}
            <div className={styles.demoTyping}>
              <div className={styles.demoAvatar}>
                <svg width="18" height="18" viewBox="0 0 40 40" fill="none">
                  <path d="M20 4C20 4 6 10 6 24C6 32 12 36 20 36C28 36 34 32 34 24C34 10 20 4 20 4Z" fill="#0D2B1F" stroke="#1DB954" strokeWidth="2" />
                  <path d="M20 8V30" stroke="#C9A84C" strokeWidth="1.5" strokeLinecap="round" />
                </svg>
              </div>
              <div className={styles.typingDots}>
                <span /><span /><span />
              </div>
            </div>
          </div>
        </div>
        <button className={styles.btnPrimary} style={{ margin: '2rem auto 0', display: 'block' }} onClick={() => nav('/login')}>
          Experimente você mesmo →
        </button>
      </section>

      {/* CTA FINAL */}
      <section className={styles.ctaFinal}>
        <div className={styles.ctaGlow} />
        <MiaLogo size={48} textSize="2rem" />
        <h2 className={styles.ctaTitle}>Pronta para conversar com a floresta?</h2>
        <p>Crie sua conta grátis e descubra uma IA que pensa diferente.</p>
        <button className={styles.btnPrimary} onClick={() => nav('/login')}>
          Começar agora — é gratuito
        </button>
      </section>

      {/* FOOTER */}
      <footer className={styles.footer}>
        <MiaLogo size={20} textSize="1rem" />
        <p>© 2025 MIA AI — Feita com orgulho no Amazonas 🌿</p>
        <div className={styles.footerLinks}>
          <a href="#">Privacidade</a>
          <a href="#">Termos</a>
          <a href="#">Contato</a>
        </div>
      </footer>
    </div>
  )
}
