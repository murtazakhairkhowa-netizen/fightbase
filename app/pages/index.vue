<template>
  <section class="page">
    <div class="hero">
      <div class="hero-copy">
        <p class="eyebrow">FightBase</p>
        <h1>Rise, train, and share your fight.</h1>
        <p class="lead">
          Post your training updates, fight stories, and motivation for athletes and fans in one bold space.
        </p>
        <div class="actions">
          <NuxtLink to="/about" class="btn btn-dark">Learn more</NuxtLink>
          <NuxtLink to="/contact" class="btn btn-light">Contact us</NuxtLink>
        </div>
        <div class="stats">
          <div>
            <strong>24/7</strong>
            <span>Community energy</span>
          </div>
          <div>
            <strong>100+</strong>
            <span>Fighting stories</span>
          </div>
          <div>
            <strong>1</strong>
            <span>Strong purpose</span>
          </div>
        </div>
      </div>

      <div class="hero-card">
        <img class="hero-image" src="/images/islam-makhachev.jpg" alt="Islam Makhachev - UFC Lightweight Champion" />
        <p class="hero-card-label">Featured spotlight</p>
        <h2>Every round has a story.</h2>
        <p>
          From the gym to the ring, share the moments that shaped your journey and inspired others.
        </p>
      </div>
    </div>

    <div class="top-fighters-section">
      <p class="eyebrow">Top UFC Fighters</p>
      <h2>Some of the names shaping the sport today.</h2>
      <div class="fighters-photo-grid">
        <NuxtLink to="/fighters/islam-makhachev" class="fighter-photo-card">
          <img src="/images/islam-makhachev.jpg" alt="Islam Makhachev" />
          <div class="fighter-label">
            <h3>Islam Makhachev</h3>
            <p>Lightweight champion known for elite grappling, pressure, and calm control.</p>
          </div>
        </NuxtLink>
        <NuxtLink to="/fighters/alex-pereira" class="fighter-photo-card">
          <img src="/images/alex-pereira.jpg" alt="Alex Pereira" />
          <div class="fighter-label">
            <h3>Alex Pereira</h3>
            <p>Two-division champion with explosive striking and a fearless fighting style.</p>
          </div>
        </NuxtLink>
        <NuxtLink to="/fighters/jon-jones" class="fighter-photo-card">
          <img src="/images/jon-jones.jpg" alt="Jon Jones" />
          <div class="fighter-label">
            <h3>Jon Jones</h3>
            <p>One of the most decorated athletes in MMA history, famous for technique and versatility.</p>
          </div>
        </NuxtLink>
        <NuxtLink to="/fighters/valentina-shevchenko" class="fighter-photo-card">
          <img src="/images/valentina-shevchenko.jpg" alt="Valentina Shevchenko" />
          <div class="fighter-label">
            <h3>Valentina Shevchenko</h3>
            <p>A master of precision striking and one of the greatest female fighters ever.</p>
          </div>
        </NuxtLink>
      </div>
    </div>

    <div class="fight-card">
      <p class="eyebrow">Upcoming Fight</p>
      <h2>Islam Makhachev vs Ian Machado Garry</h2>
      <p>
        The main event is scheduled for Saturday, August 15, 2026 at Xfinity Mobile Arena in Philadelphia, Pennsylvania.
      </p>
      <p class="fight-meta">
        <strong>Division:</strong> Welterweight<br />
        <strong>Title:</strong> Defending the title
      </p>
    </div>

    <div class="cards">
      <article>
        <h2>Training posts</h2>
        <p>Share your routine, discipline, and progress with a strong community.</p>
      </article>
      <article>
        <h2>Fight highlights</h2>
        <p>Celebrate hard-earned wins, lessons from losses, and unforgettable moments.</p>
      </article>
      <article>
        <h2>Community focus</h2>
        <p>Build a space that inspires fighters and keeps the passion alive.</p>
      </article>
    </div>
  </section>
</template>

<style scoped>
.hero {
  display: grid;
  grid-template-columns: 1.3fr 1fr;
  gap: 1.5rem;
  align-items: center;
  margin-bottom: 2.5rem;
  padding: 0.5rem 0;
}

.hero-copy {
  padding: 1rem 0;
}

.hero-card {
  background: linear-gradient(135deg, #facc15, #fb923c);
  color: #111827;
  padding: 1.4rem;
  border-radius: 20px;
  box-shadow: 0 22px 45px rgba(0, 0, 0, 0.24);
}

.hero-image {
  width: 100%;
  height: 320px;
  object-fit: cover;
  object-position: center top;
  border-radius: 14px;
  margin-bottom: 1rem;
  display: block;
}

.hero-card-label {
  margin: 0 0 0.4rem;
  text-transform: uppercase;
  letter-spacing: 0.25em;
  font-size: 0.8rem;
  font-weight: 700;
}

.stats {
  display: flex;
  flex-wrap: wrap;
  gap: 1rem;
  margin-top: 1.2rem;
}

.stats div {
  background: rgba(255, 255, 255, 0.09);
  border: 1px solid rgba(255, 255, 255, 0.12);
  padding: 0.75rem 0.9rem;
  border-radius: 12px;
  min-width: 110px;
}

.stats strong {
  display: block;
  font-size: 1rem;
  color: #facc15;
}

.stats span {
  font-size: 0.9rem;
  color: #e2e8f0;
}

.top-fighters-section {
  margin: 2rem 0 1.5rem;
}

.top-fighters-section h2 {
  margin: 0.3rem 0 1rem;
}

.fighters-photo-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(260px, 1fr));
  gap: 1rem;
  margin-top: 1rem;
}

.fighter-photo-card {
  background: rgba(255, 255, 255, 0.08);
  border: 1px solid rgba(255, 255, 255, 0.12);
  border-radius: 14px;
  overflow: hidden;
  text-decoration: none;
  color: inherit;
  display: block;
  transition: transform 0.2s, box-shadow 0.2s;
}

.fighter-photo-card:hover {
  transform: translateY(-4px);
  box-shadow: 0 12px 30px rgba(0, 0, 0, 0.3);
  border-color: rgba(250, 204, 21, 0.4);
}

.fighter-photo-card img {
  width: 100%;
  height: 300px;
  object-fit: cover;
  object-position: center top;
  display: block;
}

.fighter-label {
  padding: 1rem;
}

.fighter-label h3 {
  margin: 0 0 0.4rem;
  color: #facc15;
  font-size: 1.2rem;
}

.fighter-label p {
  margin: 0;
  color: #cbd5e1;
  font-size: 0.9rem;
  line-height: 1.4;
}

.fight-card {
  margin-bottom: 1.5rem;
  padding: 1.2rem 1.3rem;
  border-radius: 16px;
  background: linear-gradient(135deg, rgba(250, 204, 21, 0.2), rgba(251, 146, 60, 0.2));
  border: 1px solid rgba(250, 204, 21, 0.35);
}

.fight-card h2 {
  margin: 0.2rem 0 0.5rem;
}

.fight-meta {
  margin-top: 0.7rem;
  color: #e2e8f0;
}

.cards {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));
  gap: 1rem;
}

.cards article {
  background: rgba(255, 255, 255, 0.08);
  padding: 1rem;
  border-radius: 12px;
}

@media (max-width: 700px) {
  .hero {
    grid-template-columns: 1fr;
  }
  
  .topbar {
    flex-direction: column;
    gap: 0.75rem;
  }

  main {
    padding: 1rem;
  }

  .page {
    padding: 1.2rem;
  }
}
</style>
