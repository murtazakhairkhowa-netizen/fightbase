<template>
  <section class="page">
    <div class="news-header">
      <p class="eyebrow">FightBase News</p>
      <h1>Daily fight news & updates</h1>
      <p class="lead">
        Stay up to date with the latest headlines, fight announcements, results, and stories from the world of combat sports.
      </p>
    </div>

    <div class="news-list">
      <article v-for="article in articles" :key="article.id" class="news-card">
        <div class="news-card-image">
          <img :src="article.image" :alt="article.title" />
          
        </div>
        <div class="news-card-body">
          <p class="news-date">{{ article.date }}</p>
          <h2>{{ article.title }}</h2>
          <p class="news-excerpt">{{ article.excerpt }}</p>
          <div class="news-footer">
            <span class="news-source">{{ article.source }}</span>
            <span class="news-read-more">Read more →</span>
          </div>
        </div>
      </article>
    </div>

    <div class="newsletter-card">
      <p class="eyebrow">Stay informed</p>
      <h2>Get the latest fight news delivered to your inbox</h2>
      <p>
        Subscribe to our daily newsletter and never miss a headline, fight announcement, or breaking story.
      </p>
      <div class="newsletter-form">
        <input type="email" placeholder="Enter your email" class="newsletter-input" />
        <button class="btn btn-dark">Subscribe</button>
      </div>
    </div>
  </section>
</template>

<script setup>
const articles = [
  {
    id: 1,
    title: 'Islam Makhachev set to defend lightweight title against rising contender',
    excerpt: 'The UFC lightweight champion is expected to return to the octagon in October with a stern test against a surging top-five contender looking to cement their place among the elite.',
    date: 'July 9, 2026',
    category: 'UFC',
    source: 'FightBase News',
    image: '/images/islam-makhachev.jpg',
  },
  {
    id: 2,
    title: 'Alex Pereira calls for trilogy fight after dominant knockout victory',
    excerpt: 'The two-division champion made a emphatic statement in his latest outing, stopping his opponent in the second round and immediately calling for a rubber match with a familiar rival.',
    date: 'July 8, 2026',
    category: 'UFC',
    source: 'FightBase News',
    image: '/images/alex-pereira.jpg',
  },
  {
    id: 3,
    title: 'Jon Jones hints at heavyweight retirement after next title defense',
    excerpt: 'In a candid interview, the heavyweight king suggested his next fight could be his last, leaving fans wondering who will step up to challenge the generational talent.',
    date: 'July 7, 2026',
    category: 'MMA',
    source: 'FightBase News',
    image: '/images/jon-jones.jpg',
  },
  {
    id: 4,
    title: 'Valentina Shevchenko eyes bantamweight gold after clean sweep at flyweight',
    excerpt: 'The dominant flyweight champion has hinted at a move up in weight class, targeting a second division title that would further cement her legacy as one of the greatest of all time.',
    date: 'July 6, 2026',
    category: 'UFC',
    source: 'FightBase News',
    image: '/images/valentina-shevchenko.jpg',
  },
  {
    id: 5,
    title: 'Canelo Alvarez vs David Benavidez officially announced for September',
    excerpt: 'The super middleweight super-fight is finally set. The two champions will meet in Las Vegas in what promises to be the biggest boxing event of the year.',
    date: 'July 5, 2026',
    category: 'Boxing',
    source: 'FightBase News',
    image: '/images/islam-makhachev.jpg',
  },
  {
    id: 6,
    title: 'Rising star meets veteran legend in main event showdown',
    excerpt: 'A compelling clash of generations headlines this weekend\'s fight card as a promising undefeated prospect takes on a battle-tested former champion with everything on the line.',
    date: 'July 4, 2026',
    category: 'Results',
    source: 'FightBase News',
    image: '/images/alex-pereira.jpg',
  },
];

</script>

<style scoped>
.news-header {
  margin-bottom: 2rem;
}

.news-header h1 {
  margin: 0.2rem 0 0.5rem;
  font-size: 2rem;
}

.news-list {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
  gap: 1.2rem;
  margin-bottom: 2.5rem;
}

.news-card {
  background: rgba(255, 255, 255, 0.08);
  border: 1px solid rgba(255, 255, 255, 0.12);
  border-radius: 14px;
  overflow: hidden;
  transition: transform 0.2s, box-shadow 0.2s;
  display: flex;
  flex-direction: column;
}

.news-card:hover {
  transform: translateY(-4px);
  box-shadow: 0 12px 30px rgba(0, 0, 0, 0.3);
  border-color: rgba(250, 204, 21, 0.4);
}

.news-card-image {
  position: relative;
  width: 100%;
  height: 200px;
  overflow: hidden;
}

.news-card-image img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  object-position: center top;
  display: block;
  transition: transform 0.3s;
}

.news-card:hover .news-card-image img {
  transform: scale(1.05);
}

.news-card-body {
  padding: 1.2rem;
  flex: 1;
  display: flex;
  flex-direction: column;
}

.news-date {
  font-size: 0.8rem;
  color: #94a3b8;
  margin: 0 0 0.4rem;
  text-transform: uppercase;
  letter-spacing: 0.05em;
}

.news-card-body h2 {
  font-size: 1.15rem;
  margin: 0 0 0.5rem;
  color: #f8fafc;
  line-height: 1.3;
}

.news-excerpt {
  font-size: 0.9rem;
  color: #cbd5e1;
  line-height: 1.5;
  margin: 0 0 1rem;
  flex: 1;
}

.news-footer {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding-top: 0.75rem;
  border-top: 1px solid rgba(255, 255, 255, 0.08);
}

.news-source {
  font-size: 0.8rem;
  color: #94a3b8;
  font-weight: 600;
}

.news-read-more {
  font-size: 0.85rem;
  color: #facc15;
  font-weight: 600;
  transition: opacity 0.2s;
}

.news-card:hover .news-read-more {
  opacity: 1;
}

.newsletter-card {
  margin-top: 1rem;
  padding: 1.5rem;
  border-radius: 16px;
  background: linear-gradient(135deg, rgba(250, 204, 21, 0.2), rgba(251, 146, 60, 0.2));
  border: 1px solid rgba(250, 204, 21, 0.35);
  text-align: center;
}

.newsletter-card h2 {
  margin: 0.2rem 0 0.5rem;
  font-size: 1.3rem;
}

.newsletter-card p {
  color: #cbd5e1;
  max-width: 520px;
  margin: 0 auto 1rem;
}

.newsletter-form {
  display: flex;
  gap: 0.75rem;
  justify-content: center;
  flex-wrap: wrap;
}

.newsletter-input {
  padding: 0.75rem 1rem;
  border-radius: 999px;
  border: 1px solid rgba(255, 255, 255, 0.2);
  background: rgba(255, 255, 255, 0.1);
  color: #f8fafc;
  font-size: 0.95rem;
  min-width: 260px;
  outline: none;
  transition: border-color 0.2s;
}

.newsletter-input::placeholder {
  color: #94a3b8;
}

.newsletter-input:focus {
  border-color: #facc15;
}

@media (max-width: 700px) {
  .news-list {
    grid-template-columns: 1fr;
  }

  .newsletter-input {
    min-width: 100%;
  }

  .newsletter-form {
    flex-direction: column;
    align-items: stretch;
  }
}
</style>