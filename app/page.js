// app/page.js
// RENDERIZAÇÃO: SSG (Static Site Generation)
// Esta página é gerada estaticamente no build e servida como HTML puro

export default function Home() {
  return (
    <section className="hero">
      <h1 className="hero-title">Matuê Programador</h1>
      <div className="subtitle">Full Stack do Trap — faço o beat e o backend</div>
      <div className="location">Based In Fortal</div>
      <div className="profile-image">
        <img
          src="https://i.ytimg.com/vi/TYocRWmi9aM/hqdefault.jpg"
          alt="Matuê Programador"
        />
      </div>
    </section>
  )
}