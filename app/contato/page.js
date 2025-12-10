// app/contato/page.js
// RENDERIZAÇÃO: CSR (Client-Side Rendering)
// Este componente é renderizado no navegador do usuário

'use client'

import { useState } from 'react'

export default function Contato() {
  const [formData, setFormData] = useState({
    nome: '',
    email: '',
    mensagem: ''
  })
  const [status, setStatus] = useState('')

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    })
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    setStatus('Mensagem enviada! 🎵 Logo mais eu respondo no beat.')
    
    // Simula envio
    setTimeout(() => {
      setFormData({ nome: '', email: '', mensagem: '' })
      setStatus('')
    }, 3000)
  }

  return (
    <section className="contato-section">
      <h2>📬 Get In Touch</h2>
      <p className="contato-intro">
        Quer trocar uma ideia? Mandar um feat? Só chamar!
      </p>

      <form className="contato-form" onSubmit={handleSubmit}>
        <div className="form-group">
          <label htmlFor="nome">Nome</label>
          <input
            type="text"
            id="nome"
            name="nome"
            value={formData.nome}
            onChange={handleChange}
            required
            placeholder="Seu nome de artista"
          />
        </div>

        <div className="form-group">
          <label htmlFor="email">Email</label>
          <input
            type="email"
            id="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
            required
            placeholder="seu@email.com"
          />
        </div>

        <div className="form-group">
          <label htmlFor="mensagem">Mensagem</label>
          <textarea
            id="mensagem"
            name="mensagem"
            value={formData.mensagem}
            onChange={handleChange}
            required
            rows="5"
            placeholder="Manda o papo..."
          />
        </div>

        <button type="submit" className="submit-btn">
          Enviar Mensagem 🚀
        </button>

        {status && <p className="status-message">{status}</p>}
      </form>

      <div className="contato-social">
        <h3>Ou me chama nas redes:</h3>
        <div className="social-links">
          <a href="https://github.com" target="_blank" rel="noopener noreferrer">
            GitHub
          </a>
          <a href="https://instagram.com" target="_blank" rel="noopener noreferrer">
            Instagram
          </a>
          <a href="https://twitter.com" target="_blank" rel="noopener noreferrer">
            Twitter
          </a>
          <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer">
            LinkedIn
          </a>
        </div>
      </div>
    </section>
  )
}