<template>
  <section class="page fighter-detail">
    <NuxtLink to="/" class="back-link">&larr; Back to home</NuxtLink>
    <div class="fighter-profile">
      <div class="fighter-photo">
        <img src="/images/valentina-shevchenko.jpg" alt="Valentina Shevchenko" />
      </div>
      <div class="fighter-info">
        <p class="eyebrow">Former Flyweight Champion</p>
        <h1>Valentina Shevchenko</h1>
        <div class="record">
          <span class="record-badge">24-5-0</span>
          <span class="record-label">Wins - Losses - Draws</span>
        </div>
        <p class="bio">
          Valentina "Bullet" Shevchenko is a Kyrgyzstani-Peruvian professional mixed martial artist and former kickboxer competing in the Flyweight division of the UFC. A former UFC Flyweight Champion with the longest title reign in the division's history, Shevchenko is renowned for her precision striking, devastating head kicks, and elite fight IQ.
        </p>
        <div class="stats-grid">
          <div class="stat">
            <strong>Height</strong>
            <span>5'5" (165 cm)</span>
          </div>
          <div class="stat">
            <strong>Weight</strong>
            <span>125 lbs (57 kg)</span>
          </div>
          <div class="stat">
            <strong>Reach</strong>
            <span>66" (168 cm)</span>
          </div>
          <div class="stat">
            <strong>Stance</strong>
            <span>Orthodox</span>
          </div>
        </div>
        <div class="achievements">
          <h2>Achievements</h2>
          <ul>
            <li>Former UFC Flyweight Champion (longest reign)</li>
            <li>Most title defenses in UFC Flyweight history</li>
            <li>Multiple-time World Champion in Muay Thai and Kickboxing</li>
            <li>#1 ranked women's pound-for-pound fighter</li>
          </ul>
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped>
.back-link {
  display: inline-block;
  color: #facc15;
  text-decoration: none;
  margin-bottom: 1.5rem;
  font-weight: 600;
  font-size: 1rem;
}
.back-link:hover {
  text-decoration: underline;
}
.fighter-profile {
  display: grid;
  grid-template-columns: 1fr 1.5fr;
  gap: 2rem;
  align-items: start;
}
.fighter-photo {
  border-radius: 20px;
  overflow: hidden;
  border: 2px solid rgba(250, 204, 21, 0.3);
  box-shadow: 0 20px 45px rgba(0, 0, 0, 0.3);
}
.fighter-photo img {
  width: 100%;
  height: 500px;
  object-fit: cover;
  object-position: center top;
  display: block;
}
.fighter-info h1 {
  font-size: 2.5rem;
  margin: 0.3rem 0 0.5rem;
}
.record {
  display: flex;
  align-items: center;
  gap: 0.8rem;
  margin: 0.8rem 0;
}
.record-badge {
  background: #facc15;
  color: #111827;
  font-weight: 800;
  font-size: 1.2rem;
  padding: 0.3rem 0.8rem;
  border-radius: 8px;
}
.record-label {
  color: #94a3b8;
  font-size: 0.85rem;
  text-transform: uppercase;
  letter-spacing: 0.05em;
}
.bio {
  color: #cbd5e1;
  line-height: 1.7;
  font-size: 1.05rem;
  margin: 1rem 0;
}
.stats-grid {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 0.8rem;
  margin: 1.2rem 0;
}
.stat {
  background: rgba(255, 255, 255, 0.08);
  border: 1px solid rgba(255, 255, 255, 0.1);
  padding: 0.8rem;
  border-radius: 12px;
}
.stat strong {
  display: block;
  color: #facc15;
  font-size: 0.8rem;
  text-transform: uppercase;
  letter-spacing: 0.05em;
  margin-bottom: 0.3rem;
}
.stat span {
  color: #f8fafc;
  font-size: 1rem;
}
.achievements {
  margin-top: 1.2rem;
  padding: 1rem;
  background: rgba(250, 204, 21, 0.08);
  border: 1px solid rgba(250, 204, 21, 0.2);
  border-radius: 14px;
}
.achievements h2 {
  color: #facc15;
  font-size: 1.1rem;
  margin: 0 0 0.5rem;
}
.achievements ul {
  margin: 0;
  padding-left: 1.2rem;
  color: #e2e8f0;
}
.achievements li + li {
  margin-top: 0.4rem;
}
@media (max-width: 800px) {
  .fighter-profile {
    grid-template-columns: 1fr;
  }
  .fighter-photo img {
    height: 350px;
  }
}
</style>
