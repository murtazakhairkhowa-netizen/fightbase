<template>
  <div class="app-shell">
    <NuxtRouteAnnouncer />
    <header class="topbar">
      <NuxtLink to="/" class="brand">FightBase</NuxtLink>
      <nav class="nav-links">
        <NuxtLink to="/">Home</NuxtLink>
        <NuxtLink to="/news">News</NuxtLink>
        <NuxtLink to="/about">About</NuxtLink>
        <NuxtLink to="/contact">Contact</NuxtLink>
        <NuxtLink to="/login">Login</NuxtLink>
      </nav>
    </header>

    <main>
      <NuxtPage />
    </main>
  </div>
</template>

<style scoped>
:global(body) {
  margin: 0;
  font-family: Arial, Helvetica, sans-serif;
  background: #0f172a;
  color: #f8fafc;
}

:global(*) {
  box-sizing: border-box;
}

.app-shell {
  min-height: 100vh;
  background: linear-gradient(135deg, #0f172a 0%, #1e293b 100%);
}

.topbar {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 1rem 2rem;
  background: rgba(15, 23, 42, 0.9);
  backdrop-filter: blur(8px);
}

.brand {
  font-size: 1.4rem;
  font-weight: 700;
  color: #facc15;
  text-decoration: none;
}

.nav-links {
  display: flex;
  gap: 1rem;
}

.nav-links a {
  color: #f8fafc;
  text-decoration: none;
}

main {
  padding: 2rem;
}

.page {
  max-width: 900px;
  margin: 0 auto;
  padding: 2rem;
  background: rgba(255, 255, 255, 0.08);
  border: 1px solid rgba(255, 255, 255, 0.12);
  border-radius: 20px;
  box-shadow: 0 20px 45px rgba(0, 0, 0, 0.2);
}

.hero {
  margin-bottom: 2rem;
}

.eyebrow {
  text-transform: uppercase;
  letter-spacing: 0.3em;
  color: #facc15;
  font-weight: bold;
  margin-bottom: 0.5rem;
}

h1 {
  font-size: 2.2rem;
  margin: 0 0 0.7rem;
}

.lead {
  font-size: 1.05rem;
  color: #cbd5e1;
  max-width: 640px;
}

.actions {
  display: flex;
  flex-wrap: wrap;
  gap: 0.75rem;
  margin-top: 1rem;
}

.btn {
  display: inline-block;
  padding: 0.75rem 1rem;
  border-radius: 999px;
  text-decoration: none;
  font-weight: 600;
}

.btn-dark {
  background: #facc15;
  color: #111827;
}

.btn-light {
  background: #fff;
  color: #111827;
}

.cards {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));
  gap: 1rem;
}

.cards article,
.contact-card {
  background: rgba(255, 255, 255, 0.08);
  padding: 1rem;
  border-radius: 12px;
}

@media (max-width: 700px) {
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
