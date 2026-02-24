<template>
  <div class="about-page">
    <!-- Hero -->
    <section class="about-hero">
      <div class="container">
        <span class="badge">{{ $t('about_badge') }}</span>
        <h1 class="about-title">
          {{ $t('about_title_1') }}
          <span class="gradient-text">{{ $t('about_title_2') }}</span>
        </h1>
        <p class="about-subtitle">
          {{ $t('about_subtitle') }}
        </p>
      </div>
    </section>

    <!-- Story -->
    <section class="section">
      <div class="container story-grid">
        <div class="story-content">
          <h2 class="section-title">{{ $t('about_story_title') }}</h2>
          <p class="story-text">
            {{ $t('about_story_1') }}
          </p>
          <p class="story-text">
            {{ $t('about_story_2') }}
          </p>
        </div>
        <div class="story-visual">
          <div class="visual-card glass-card animate-float">
            <span class="vc-emoji">🚀</span>
            <span class="vc-text">{{ $t('about_feature_1') }}</span>
          </div>
          <div class="visual-card glass-card animate-float delay-200">
            <span class="vc-emoji">🌍</span>
            <span class="vc-text">{{ $t('about_feature_2') }}</span>
          </div>
          <div class="visual-card glass-card animate-float delay-400">
            <span class="vc-emoji">💎</span>
            <span class="vc-text">{{ $t('about_feature_3') }}</span>
          </div>
        </div>
      </div>
    </section>

    <!-- Mission & Vision -->
    <section class="section mv-section">
      <div class="container">
        <div class="mv-grid">
          <div class="mv-card glass-card">
            <span class="mv-icon">🎯</span>
            <h3 class="mv-title">{{ $t('about_mission_title') }}</h3>
            <p class="mv-text">{{ $t('about_mission_desc') }}</p>
          </div>
          <div class="mv-card glass-card">
            <span class="mv-icon">🔮</span>
            <h3 class="mv-title">{{ $t('about_vision_title') }}</h3>
            <p class="mv-text">{{ $t('about_vision_desc') }}</p>
          </div>
        </div>
      </div>
    </section>

    <!-- Team -->
    <section class="section">
      <div class="container">
        <h2 class="section-title" style="text-align: center;">{{ $t('about_team_title') }}</h2>
        <p class="section-subtitle" style="text-align: center;">{{ $t('about_team_subtitle') }}</p>
        <div class="team-grid">
          <div v-for="member in team" :key="member.name" class="team-card glass-card">
            <div class="team-avatar">{{ member.emoji }}</div>
            <h4 class="team-name">{{ member.name }}</h4>
            <span class="team-role">{{ member.role }}</span>
          </div>
        </div>
      </div>
    </section>
  </div>
</template>

<script setup lang="ts">
useHead({ title: 'About | Anineplus Game Hub' })

const { t } = useI18n()

const team = computed(() => [
  { name: 'Alex Nguyen', role: t('about_role_ceo'), emoji: '👨‍💼' },
  { name: 'Sarah Chen', role: t('about_role_cto'), emoji: '👩‍💻' },
  { name: 'Mike Tran', role: t('about_role_head'), emoji: '🎮' },
  { name: 'Lisa Park', role: t('about_role_designer'), emoji: '🎨' },
])
</script>

<style scoped>
/* Hero */
.about-hero {
  position: relative;
  padding: var(--space-4xl) 0 var(--space-2xl);
  text-align: center;
}

.about-title {
  font-size: var(--text-5xl);
  font-weight: 800;
  margin: var(--space-lg) 0;
  max-width: 700px;
  margin-left: auto;
  margin-right: auto;
}

.gradient-text {
  background: var(--gradient-hero);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
  background-size: 200% 200%;
  animation: gradient-shift 4s ease infinite;
}

.about-subtitle {
  font-size: var(--text-lg);
  color: var(--text-secondary);
  max-width: 560px;
  margin: 0 auto;
  line-height: 1.7;
}

/* Story */
.story-grid {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: var(--space-3xl);
  align-items: center;
}

.story-text {
  font-size: var(--text-base);
  color: var(--text-secondary);
  line-height: 1.8;
  margin-bottom: var(--space-md);
}

.story-visual {
  display: flex;
  flex-direction: column;
  gap: var(--space-lg);
  align-items: center;
}

.visual-card {
  display: flex;
  align-items: center;
  gap: var(--space-md);
  padding: var(--space-lg) var(--space-xl);
  width: 240px;
}

.vc-emoji { font-size: 2rem; }
.vc-text {
  font-weight: 700;
  font-size: var(--text-base);
}

/* M&V */
.mv-section {
  position: relative;
}

.mv-grid {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: var(--space-xl);
}

.mv-card {
  padding: var(--space-2xl);
  text-align: center;
}

.mv-icon {
  font-size: 2.5rem;
  display: block;
  margin-bottom: var(--space-md);
}

.mv-title {
  font-size: var(--text-xl);
  font-weight: 800;
  margin-bottom: var(--space-md);
  background: var(--gradient-primary);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
}

.mv-text {
  color: var(--text-secondary);
  line-height: 1.7;
}

/* Team */
.team-grid {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: var(--space-lg);
}

.team-card {
  text-align: center;
  padding: var(--space-2xl) var(--space-lg);
}

.team-avatar {
  font-size: 3rem;
  margin-bottom: var(--space-md);
}

.team-name {
  font-size: var(--text-base);
  font-weight: 700;
  margin-bottom: var(--space-xs);
}

.team-role {
  font-size: var(--text-sm);
  color: var(--text-accent);
  font-weight: 500;
}

@media (max-width: 768px) {
  .about-title { font-size: var(--text-3xl); }
  .story-grid { grid-template-columns: 1fr; }
  .mv-grid { grid-template-columns: 1fr; }
  .team-grid { grid-template-columns: repeat(2, 1fr); }
}

@media (max-width: 480px) {
  .team-grid { grid-template-columns: 1fr; }
}
</style>
