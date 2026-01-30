<template>
  <section class="featured-cards section">
    <div class="featured-wrapper">
      <!-- Background Image -->
      <div class="featured-bg">
        <img :src="backgroundImage" alt="Fondo" class="bg-image" />
        <div class="bg-overlay"></div>
      </div>

      <!-- Content -->
      <div class="featured-content">
        <div class="content-left">
          <span class="featured-label">{{ label }}</span>
          <h2 class="heading-1 text-white">{{ title }}</h2>
          <p class="featured-description">{{ description }}</p>
          <button class="btn btn-glass" @click="$emit('cta-click')">
            <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
              <path d="M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0"/>
              <circle cx="12" cy="10" r="3"/>
            </svg>
            <span>Descubrir Ubicación</span>
          </button>
        </div>

        <!-- Cards Carousel -->
        <div class="cards-carousel">
          <div class="cards-track" :style="{ transform: `translateX(-${currentSlide * (cardWidth + gap)}px)` }">
            <div 
              v-for="(card, index) in cards" 
              :key="index"
              class="featured-card glass-card"
              :class="{ 'is-active': index === currentSlide }"
            >
              <div class="card-image-wrapper">
                <img :src="card.image" :alt="card.title" class="card-image" />
              </div>
              <div class="card-content">
                <span class="card-location">{{ card.location }}</span>
                <h3 class="card-title">{{ card.title }}</h3>
              </div>
            </div>
          </div>

          <!-- Navigation -->
          <div class="carousel-nav">
            <button class="nav-btn" @click="prevSlide" :disabled="currentSlide === 0">
              <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                <path d="m15 18-6-6 6-6"/>
              </svg>
            </button>
            <button class="nav-btn" @click="nextSlide" :disabled="currentSlide >= cards.length - visibleCards">
              <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                <path d="m9 18 6-6-6-6"/>
              </svg>
            </button>
          </div>

          <!-- Slide Counter -->
          <div class="slide-counter">
            <span class="counter-current">{{ String(currentSlide + 1).padStart(2, '0') }}</span>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup>
const props = defineProps({
  backgroundImage: {
    type: String,
    default: 'https://images.pexels.com/photos/4613459/pexels-photo-4613459.jpeg?auto=compress&cs=tinysrgb&w=1600'
  },
  label: {
    type: String,
    default: 'Desierto de Cafayate - Salta'
  },
  title: {
    type: String,
    default: 'Valles Calchaquíes'
  },
  description: {
    type: String,
    default: 'Explora las maravillas naturales que rodean nuestro santuario.'
  },
  cards: {
    type: Array,
    default: () => [
      {
        image: 'https://images.pexels.com/photos/13146457/pexels-photo-13146457.jpeg?auto=compress&cs=tinysrgb&w=600',
        title: 'Quebrada de las Conchas',
        location: 'Salta, Argentina'
      },
      {
        image: 'https://images.pexels.com/photos/14737803/pexels-photo-14737803.jpeg?auto=compress&cs=tinysrgb&w=600',
        title: 'Viñedos del Valle',
        location: 'Cafayate, Salta'
      },
      {
        image: 'https://images.pexels.com/photos/16797514/pexels-photo-16797514.jpeg?auto=compress&cs=tinysrgb&w=600',
        title: 'Bodegas Artesanales',
        location: 'Ruta del Vino'
      },
      {
        image: 'https://images.pexels.com/photos/2134224/pexels-photo-2134224.jpeg?auto=compress&cs=tinysrgb&w=600',
        title: 'Cerros Colorados',
        location: 'Norte Argentino'
      }
    ]
  }
})

defineEmits(['cta-click'])

const currentSlide = ref(0)
const cardWidth = ref(280)
const gap = 24
const visibleCards = ref(3)

const updateVisibleCards = () => {
  if (typeof window === 'undefined') return
  if (window.innerWidth < 640) {
    visibleCards.value = 1
    cardWidth.value = 260
  } else if (window.innerWidth < 1024) {
    visibleCards.value = 2
    cardWidth.value = 260
  } else {
    visibleCards.value = 3
    cardWidth.value = 280
  }
}

const nextSlide = () => {
  if (currentSlide.value < props.cards.length - visibleCards.value) {
    currentSlide.value++
  }
}

const prevSlide = () => {
  if (currentSlide.value > 0) {
    currentSlide.value--
  }
}

onMounted(() => {
  updateVisibleCards()
  window.addEventListener('resize', updateVisibleCards)
})

onUnmounted(() => {
  window.removeEventListener('resize', updateVisibleCards)
})
</script>

<style scoped>
.featured-cards {
  padding: 0;
}

.featured-wrapper {
  position: relative;
  min-height: 85vh;
  display: flex;
  align-items: center;
}

/* Background */
.featured-bg {
  position: absolute;
  inset: 0;
  z-index: 0;
}

.bg-image {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.bg-overlay {
  position: absolute;
  inset: 0;
  background: linear-gradient(
    to right,
    rgba(0, 0, 0, 0.7) 0%,
    rgba(0, 0, 0, 0.4) 50%,
    rgba(0, 0, 0, 0.2) 100%
  );
}

/* Content */
.featured-content {
  position: relative;
  z-index: 10;
  width: 100%;
  max-width: var(--max-width);
  margin: 0 auto;
  padding: var(--space-4xl) var(--space-xl);
  display: flex;
  align-items: center;
  gap: var(--space-4xl);
}

.content-left {
  flex: 1;
  max-width: 500px;
}

.featured-label {
  font-size: var(--text-sm);
  text-transform: uppercase;
  letter-spacing: 0.1em;
  color: var(--color-terracotta);
  display: block;
  margin-bottom: var(--space-md);
}

.featured-description {
  font-size: var(--text-lg);
  color: rgba(255, 255, 255, 0.8);
  margin: var(--space-xl) 0;
  line-height: 1.7;
}

/* Cards Carousel */
.cards-carousel {
  flex: 1;
  overflow: hidden;
  position: relative;
}

.cards-track {
  display: flex;
  gap: 24px;
  transition: transform var(--transition-slow);
}

.featured-card {
  flex-shrink: 0;
  width: 280px;
  padding: var(--space-md);
  transition: transform var(--transition-base), box-shadow var(--transition-base);
}

.featured-card:hover,
.featured-card.is-active {
  transform: translateY(-8px);
  box-shadow: var(--shadow-xl);
}

.card-image-wrapper {
  height: 280px;
  border-radius: var(--radius-lg);
  overflow: hidden;
  margin-bottom: var(--space-md);
}

.card-image {
  width: 100%;
  height: 100%;
  object-fit: cover;
  transition: transform var(--transition-slower);
}

.featured-card:hover .card-image {
  transform: scale(1.05);
}

.card-content {
  text-align: center;
}

.card-location {
  font-size: var(--text-xs);
  text-transform: uppercase;
  letter-spacing: 0.1em;
  color: var(--color-terracotta);
  display: block;
  margin-bottom: var(--space-xs);
}

.card-title {
  font-family: var(--font-heading);
  font-size: var(--text-lg);
  font-weight: 500;
  color: var(--color-charcoal);
}

/* Navigation */
.carousel-nav {
  display: flex;
  gap: var(--space-sm);
  margin-top: var(--space-xl);
}

.nav-btn {
  width: 48px;
  height: 48px;
  border-radius: var(--radius-full);
  background: var(--glass-bg);
  backdrop-filter: blur(10px);
  color: var(--color-charcoal);
  display: flex;
  align-items: center;
  justify-content: center;
  transition: all var(--transition-fast);
}

.nav-btn:hover:not(:disabled) {
  background: var(--color-white);
}

.nav-btn:disabled {
  opacity: 0.5;
  cursor: not-allowed;
}

/* Counter */
.slide-counter {
  position: absolute;
  bottom: var(--space-xl);
  right: 0;
}

.counter-current {
  font-family: var(--font-heading);
  font-size: var(--text-4xl);
  font-weight: 300;
  color: rgba(255, 255, 255, 0.3);
}

/* Responsive */
@media (max-width: 1024px) {
  .featured-content {
    flex-direction: column;
    gap: var(--space-2xl);
  }

  .content-left {
    text-align: center;
    max-width: 600px;
  }
}

@media (max-width: 768px) {
  .featured-wrapper {
    min-height: auto;
    padding: var(--space-4xl) 0;
  }

  .featured-content {
    padding: var(--space-2xl) var(--space-md);
  }

  .carousel-nav {
    justify-content: center;
  }

  .slide-counter {
    display: none;
  }
}
</style>
