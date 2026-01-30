<template>
  <section class="cta-section">
    <div class="cta-container">
      <div class="cta-card">
        <!-- Image Side -->
        <div class="cta-image">
          <img :src="image" :alt="title" />
          <div class="image-overlay"></div>
        </div>

        <!-- Content Side -->
        <div class="cta-content">
          <span class="cta-label text-script">{{ label }}</span>
          <h2 class="heading-2 text-white">{{ title }}</h2>
          <p class="cta-description">{{ description }}</p>

          <ul class="cta-benefits">
            <li v-for="(benefit, index) in benefits" :key="index" class="benefit-item">
              <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                <path d="M20 6 9 17l-5-5"/>
              </svg>
              <span>{{ benefit }}</span>
            </li>
          </ul>

          <NuxtLink to="/reservar" class="btn btn-secondary btn-lg">
            {{ ctaText }}
          </NuxtLink>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup>
defineProps({
  image: {
    type: String,
    default: 'https://images.pexels.com/photos/8143674/pexels-photo-8143674.jpeg?auto=compress&cs=tinysrgb&w=800'
  },
  label: {
    type: String,
    default: 'Tu retiro te espera'
  },
  title: {
    type: String,
    default: 'Reserva tu Experiencia'
  },
  description: {
    type: String,
    default: 'Suites limitadas disponibles para la próxima temporada. Reconéctate con la tierra y el agua de Cafayate.'
  },
  benefits: {
    type: Array,
    default: () => [
      'Desayuno orgánico incluido',
      'Experiencias personalizadas',
      'Vista a los viñedos'
    ]
  },
  ctaText: {
    type: String,
    default: 'Asegurar mis Fechas'
  }
})
</script>

<style scoped>
.cta-section {
  padding: var(--space-4xl) 0;
  background: var(--color-cream);
}

.cta-container {
  max-width: var(--max-width);
  margin: 0 auto;
  padding: 0 var(--space-xl);
}

.cta-card {
  display: grid;
  grid-template-columns: 1fr 1fr;
  border-radius: var(--radius-2xl);
  overflow: hidden;
  background: var(--color-sage);
  box-shadow: var(--shadow-xl);
}

/* Image Side */
.cta-image {
  position: relative;
  min-height: 500px;
}

.cta-image img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.image-overlay {
  position: absolute;
  inset: 0;
  background: linear-gradient(
    to right,
    transparent 0%,
    rgba(107, 138, 114, 0.3) 100%
  );
}

/* Content Side */
.cta-content {
  padding: var(--space-4xl);
  display: flex;
  flex-direction: column;
  justify-content: center;
}

.cta-label {
  color: var(--color-terracotta);
  font-size: var(--text-2xl);
  display: block;
  margin-bottom: var(--space-sm);
}

.cta-content .heading-2 {
  margin-bottom: var(--space-lg);
}

.cta-description {
  font-size: var(--text-lg);
  color: rgba(255, 255, 255, 0.85);
  line-height: 1.7;
  margin-bottom: var(--space-xl);
}

.cta-benefits {
  display: flex;
  flex-direction: column;
  gap: var(--space-md);
  margin-bottom: var(--space-2xl);
}

.benefit-item {
  display: flex;
  align-items: center;
  gap: var(--space-sm);
  color: var(--color-white);
  font-size: var(--text-base);
}

.benefit-item svg {
  color: var(--color-terracotta);
  flex-shrink: 0;
}

.btn-lg {
  padding: var(--space-lg) var(--space-2xl);
  font-size: var(--text-base);
  width: fit-content;
}

/* Responsive */
@media (max-width: 1024px) {
  .cta-card {
    grid-template-columns: 1fr;
  }

  .cta-image {
    min-height: 300px;
  }
}

@media (max-width: 768px) {
  .cta-section {
    padding: var(--space-3xl) 0;
  }

  .cta-container {
    padding: 0 var(--space-md);
  }

  .cta-content {
    padding: var(--space-2xl);
  }

  .cta-image {
    min-height: 250px;
  }

  .btn-lg {
    width: 100%;
    justify-content: center;
  }
}
</style>
