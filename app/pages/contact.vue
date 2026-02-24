<template>
  <div class="contact-page">
    <div class="container">
      <!-- Header -->
      <div class="page-header" style="text-align: center;">
        <span class="badge">{{ $t('contact_badge') }}</span>
        <h1 class="page-title">{{ $t('contact_title') }}</h1>
        <p class="page-subtitle">{{ $t('contact_subtitle') }}</p>
      </div>

      <div class="contact-grid">
        <!-- Form -->
        <div class="contact-form glass-card">
          <h2 class="form-title">{{ $t('contact_form_title') }}</h2>
          <form @submit.prevent="handleSubmit">
            <div class="form-group">
              <label for="name" class="form-label">{{ $t('contact_form_name') }}</label>
              <input id="name" v-model="form.name" type="text" class="form-input" :placeholder="$t('contact_form_name_ph')" required />
            </div>
            <div class="form-group">
              <label for="email" class="form-label">{{ $t('contact_form_email') }}</label>
              <input id="email" v-model="form.email" type="email" class="form-input" :placeholder="$t('contact_form_email_ph')" required />
            </div>
            <div class="form-group">
              <label for="subject" class="form-label">{{ $t('contact_form_subject') }}</label>
              <select id="subject" v-model="form.subject" class="form-input" required>
                <option value="" disabled>{{ $t('contact_form_subject_ph') }}</option>
                <option value="general">{{ $t('contact_subj_general') }}</option>
                <option value="partnership">{{ $t('contact_subj_partner') }}</option>
                <option value="support">{{ $t('contact_subj_support') }}</option>
                <option value="feedback">{{ $t('contact_subj_feedback') }}</option>
              </select>
            </div>
            <div class="form-group">
              <label for="message" class="form-label">{{ $t('contact_form_msg') }}</label>
              <textarea id="message" v-model="form.message" class="form-input form-textarea" :placeholder="$t('contact_form_msg_ph')" rows="5" required></textarea>
            </div>
            <button type="submit" class="btn btn-primary btn-block" :disabled="submitted">
              {{ submitted ? $t('contact_form_sent') : $t('contact_form_send') }}
            </button>
          </form>
        </div>

        <!-- Info -->
        <div class="contact-info">
          <div v-for="item in contactInfo" :key="item.label" class="info-card glass-card">
            <span class="info-icon">{{ item.icon }}</span>
            <div>
              <h4 class="info-label">{{ item.label }}</h4>
              <p class="info-value">{{ item.value }}</p>
            </div>
          </div>

          <!-- Social -->
          <div class="social-section glass-card">
            <h4 class="info-label" style="margin-bottom: 0.75rem;">{{ $t('contact_follow') }}</h4>
            <div class="social-links">
              <a v-for="social in socials" :key="social.label" :href="social.url" target="_blank" class="social-btn" :aria-label="social.label">
                {{ social.icon }}
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
useHead({ title: 'Contact | Anineplus Game Hub' })

const form = reactive({
  name: '',
  email: '',
  subject: '',
  message: '',
})

const submitted = ref(false)

function handleSubmit() {
  submitted.value = true
  setTimeout(() => {
    submitted.value = false
    form.name = ''
    form.email = ''
    form.subject = ''
    form.message = ''
  }, 3000)
}

const { t } = useI18n()

const contactInfo = computed(() => [
  { icon: '📧', label: t('contact_info_email'), value: 'hello@anineplus.com' },
  { icon: '🕐', label: t('contact_info_hours'), value: t('contact_info_hours_val') },
])

const socials = [
  { icon: '𝕏', label: 'Twitter', url: '#' },
  { icon: 'f', label: 'Facebook', url: '#' },
  { icon: '🎮', label: 'Discord', url: '#' },
  { icon: '📸', label: 'Instagram', url: '#' },
]
</script>

<style scoped>
.contact-page {
  padding: var(--space-2xl) 0 var(--space-4xl);
}

.page-header {
  margin-bottom: var(--space-2xl);
}

.page-title {
  font-size: var(--text-4xl);
  font-weight: 800;
  margin: var(--space-md) 0 var(--space-sm);
}

.page-subtitle {
  font-size: var(--text-lg);
  color: var(--text-secondary);
  max-width: 500px;
  margin: 0 auto;
}

/* Grid */
.contact-grid {
  display: grid;
  grid-template-columns: 1fr 380px;
  gap: var(--space-2xl);
  align-items: start;
}

/* Form */
.contact-form {
  padding: var(--space-2xl);
}

.form-title {
  font-size: var(--text-xl);
  font-weight: 700;
  margin-bottom: var(--space-xl);
}

.form-group {
  margin-bottom: var(--space-lg);
}

.form-label {
  display: block;
  font-size: var(--text-sm);
  font-weight: 500;
  color: var(--text-secondary);
  margin-bottom: var(--space-sm);
}

.form-input {
  width: 100%;
  padding: 0.75rem 1rem;
  background: var(--bg-glass);
  border: 1px solid var(--border-subtle);
  border-radius: var(--radius-md);
  color: var(--text-primary);
  font-size: var(--text-base);
  outline: none;
  transition: all var(--transition-fast);
}

.form-input:focus {
  border-color: var(--accent-primary);
  box-shadow: 0 0 0 3px rgba(124, 58, 237, 0.1);
}

.form-input::placeholder {
  color: var(--text-tertiary);
}

.form-input option {
  background: var(--bg-secondary);
  color: var(--text-primary);
}

.form-textarea {
  resize: vertical;
  min-height: 120px;
}

.btn-block {
  width: 100%;
  padding: 0.875rem;
  font-size: var(--text-base);
}

.btn-block:disabled {
  opacity: 0.8;
  cursor: default;
}

/* Info */
.contact-info {
  display: flex;
  flex-direction: column;
  gap: var(--space-md);
}

.info-card {
  display: flex;
  align-items: center;
  gap: var(--space-md);
  padding: var(--space-lg);
}

.info-icon {
  font-size: 1.5rem;
  flex-shrink: 0;
}

.info-label {
  font-size: var(--text-sm);
  font-weight: 700;
  color: var(--text-primary);
  margin-bottom: 0.2rem;
}

.info-value {
  font-size: var(--text-sm);
  color: var(--text-secondary);
}

/* Social */
.social-section {
  padding: var(--space-lg);
}

.social-links {
  display: flex;
  gap: var(--space-sm);
}

.social-btn {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 40px;
  height: 40px;
  border-radius: var(--radius-md);
  background: var(--bg-glass);
  border: 1px solid var(--border-subtle);
  color: var(--text-secondary);
  font-size: 1rem;
  text-decoration: none;
  transition: all var(--transition-fast);
}

.social-btn:hover {
  color: var(--accent-primary);
  border-color: var(--accent-primary);
  background: rgba(124, 58, 237, 0.1);
  transform: translateY(-2px);
}

@media (max-width: 768px) {
  .contact-grid {
    grid-template-columns: 1fr;
  }
}
</style>
