// app/portfolio/page.js
// RENDERIZAÇÃO: ISR (Incremental Static Regeneration)
// Página estática que revalida a cada 60 segundos

export const revalidate = 60 // Revalida a cada 60 segundos

// Simula busca de dados (poderia ser de uma API)
async function getProjects() {
  return [
    {
      id: 1,
      title: "Site da 030 Records",
      description: "Landing page responsiva, só que a responsividade é emocional.",
      stack: "React, Tailwind, lágrimas e promessas de freela."
    },
    {
      id: 2,
      title: "API do Trap",
      description: "Endpoint que retorna só verdades e uns bugs poéticos.",
      stack: "Node.js, Express, e uma pitada de autotune."
    },
    {
      id: 3,
      title: "Landing do Beat Milionário",
      description: "Página que carrega mais rápido que o verso do 'Quer Voar'.",
      stack: "Next.js + Supabase."
    },
    {
      id: 4,
      title: "E-commerce do Matuê Store",
      description: "Vende NFT de linhas de código exclusivas (e uns adesivos).",
      stack: "React + Stripe + cara de quem entende Web3."
    },
    {
      id: 5,
      title: "Painel 'Rap do Deploy'",
      description: "Dashboard que monitora quantos commits deram errado — todos.",
      stack: "Vue + Chart.js + café gelado."
    }
  ]
}

export default async function Portfolio() {
  const projects = await getProjects()
  
  return (
    <section className="portfolio-section">
      <h2>💾 Meus Drops</h2>
      <div className="cards">
        {projects.map(project => (
          <div key={project.id} className="card">
            <h3>{project.title}</h3>
            <p>{project.description}</p>
            <p><strong>Stack:</strong> {project.stack}</p>
          </div>
        ))}
      </div>

      <h2>🎧 Skills com Flow</h2>
      <div className="skills-grid">
        <div className="skill">
          <strong>HTML</strong>
          <p>escrevo tag por tag com sentimento.</p>
        </div>
        <div className="skill">
          <strong>CSS</strong>
          <p>estiloso desde o IE6.</p>
        </div>
        <div className="skill">
          <strong>JavaScript</strong>
          <p>faço até o erro dar console.log de respeito.</p>
        </div>
        <div className="skill">
          <strong>React</strong>
          <p>componente modular, tipo feat caro.</p>
        </div>
        <div className="skill">
          <strong>Node.js</strong>
          <p>rodando servidor como se fosse um beat.</p>
        </div>
        <div className="skill">
          <strong>Git</strong>
          <p>git push, git pull, git pray.</p>
        </div>
      </div>

      <h2>🛠️ Colabs & Feats</h2>
      <div className="cards">
        <div className="card">
          <strong>Feat com o Designer</strong>
          <p>layout trapper, responsivo no amor.</p>
        </div>
        <div className="card">
          <strong>Feat com o Cliente</strong>
          <p>ele pediu simples, eu entreguei um hit.</p>
        </div>
        <div className="card">
          <strong>Remix com o DevOps</strong>
          <p>subindo container no Docker com BPM alto.</p>
        </div>
        <div className="card">
          <strong>Ghostwriter de Código</strong>
          <p>escrevo pra outros, mas o flow é meu.</p>
        </div>
      </div>
    </section>
  )
}