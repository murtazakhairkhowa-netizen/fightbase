<template>
  <section class="page">
    <h1>About FightBase</h1>
    <p>
      FightBase is a dedicated space for fighters, coaches, and fans who want to share the
      passion, discipline, and energy behind combat sports.
    </p>

    <p>
      Our mission is to build a welcoming community where people can post training updates,
      fight stories, motivational moments, and lessons learned both in and out of the ring.
    </p>

    <div class="about-section">
      <h2>Why UFC matters</h2>
      <p>
        UFC is the world’s premier mixed martial arts organization, bringing together elite athletes
        from different martial arts backgrounds to compete at the highest level. What makes UFC special
        is the combination of skill, strategy, and heart that every fight delivers.
      </p>
      <p>
        From championship clashes to rising contenders, the UFC has transformed combat sports into a
        global spectacle. It has helped fans connect with the stories behind each fighter, from their
        training camps to their personal journeys and career-defining moments.
      </p>
    </div>

    <div class="about-section">
      <h2>What fans love about UFC</h2>
      <ul>
        <li>High-level competition across multiple weight classes</li>
        <li>Different fighting styles, from wrestling and jiu-jitsu to striking and submissions</li>
        <li>Unforgettable title fights and championship drama</li>
        <li>The culture of discipline, respect, and constant improvement</li>
      </ul>
    </div>

    <div class="info-grid">
      <article>
        <h2>Our purpose</h2>
        <p>
          We want to celebrate hard work, resilience, and the courage it takes to keep
          improving every day.
        </p>
      </article>

      <article>
        <h2>What you can share</h2>
        <p>
          From boxing and MMA to workout routines, personal milestones, and inspiring quotes,
          FightBase is a place for real stories and strong voices.
        </p>
      </article>

      <article>
        <h2>Our values</h2>
        <p>
          Respect, discipline, growth, and community are at the heart of everything we share.
        </p>
      </article>
    </div>
  </section>
</template>

<style scoped>
.about-section {
  margin: 1.4rem 0;
  padding: 1rem 1.1rem;
  background: rgba(255,255,255,0.06);
  border: 1px solid rgba(255,255,255,0.1);
  border-radius: 14px;
}

.about-section ul {
  margin: 0.5rem 0 0;
  padding-left: 1.2rem;
  color: #e2e8f0;
}

.about-section li + li {
  margin-top: 0.4rem;
}

.info-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));
  gap: 1rem;
  margin-top: 1.5rem;
}

.info-grid article {
  background: rgba(255,255,255,0.08);
  padding: 1rem;
  border-radius: 14px;
  border: 1px solid rgba(255,255,255,0.12);
}
</style>
