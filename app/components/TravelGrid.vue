<template>
  <section class="travel-grid section">
    <div class="container">
      <div class="section-header">
        <span class="text-script text-terracotta">Aventura</span>
        <h2 class="heading-2">Experiencias Únicas</h2>
      </div>

      <div class="grid-layout">
        <div 
          v-for="(item, index) in gridItems" 
          :key="index"
          class="grid-item"
          :class="`item-${index + 1}`"
        >
          <div class="item-wrapper" :class="item.type">
            <!-- Image Card -->
            <template v-if="item.type === 'image'">
              <div class="image-card hover-scale">
                <img :src="item.image" :alt="item.title" class="card-img" />
                <div class="card-overlay">
                  <span v-if="item.tag" class="card-tag">{{ item.tag }}</span>
                  <h3 class="card-title">{{ item.title }}</h3>
                  <p v-if="item.subtitle" class="card-subtitle">{{ item.subtitle }}</p>
                </div>
                <!-- Decorative icon if any -->
                <div v-if="item.icon" class="card-icon">
                  <component :is="item.icon" />
                </div>
              </div>
            </template>

            <!-- Text Card -->
            <template v-else-if="item.type === 'text'">
              <div class="text-card" :class="item.variant">
                <span v-if="item.tag" class="text-tag">{{ item.tag }}</span>
                <h3 class="text-title text-script">{{ item.title }}</h3>
                <p v-if="item.description" class="text-description">{{ item.description }}</p>
              </div>
            </template>

            <!-- Quote Card -->
            <template v-else-if="item.type === 'quote'">
              <div class="quote-card">
                <blockquote class="quote-text">{{ item.quote }}</blockquote>
                <cite class="quote-author">— {{ item.author }}</cite>
              </div>
            </template>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup>
const props = defineProps({
  items: {
    type: Array,
    default: () => []
  }
})

const defaultItems = [
  {
    type: 'image',
    image: 'https://images.pexels.com/photos/4613459/pexels-photo-4613459.jpeg?auto=compress&cs=tinysrgb&w=600',
    title: 'Explora',
    tag: 'get to',
    subtitle: 'travel times'
  },
  {
    type: 'image',
    image: 'https://images.pexels.com/photos/14737803/pexels-photo-14737803.jpeg?auto=compress&cs=tinysrgb&w=600',
    title: 'Cafayate',
    tag: 'Valles Calchaquíes',
    subtitle: ''
  },
  {
    type: 'image',
    image: 'https://images.pexels.com/photos/7031217/pexels-photo-7031217.jpeg?auto=compress&cs=tinysrgb&w=600',
    title: 'No molestar',
    tag: 'relax',
    subtitle: ''
  },
  {
    type: 'text',
    title: 'Viajes de ensueño',
    tag: 'más de 18 años',
    description: 'en turismo',
    variant: 'light'
  },
  {
    type: 'image',
    image: 'https://images.pexels.com/photos/16797514/pexels-photo-16797514.jpeg?auto=compress&cs=tinysrgb&w=600',
    title: 'Nueva Experiencia',
    tag: 'vinos',
    subtitle: 'paisajes del norte'
  },
  {
    type: 'image',
    image: 'https://images.pexels.com/photos/2682111/pexels-photo-2682111.jpeg?auto=compress&cs=tinysrgb&w=600',
    title: 'Awita',
    tag: 'un lugar perdido',
    subtitle: ''
  },
  {
    type: 'image',
    image: 'https://images.pexels.com/photos/13146457/pexels-photo-13146457.jpeg?auto=compress&cs=tinysrgb&w=600',
    title: '3 suites',
    tag: 'exclusivo',
    subtitle: 'que te enamorarán'
  },
  {
    type: 'text',
    title: '¿A dónde volar este otoño?',
    description: '',
    variant: 'dark'
  },
  {
    type: 'image',
    image: 'https://images.pexels.com/photos/2134224/pexels-photo-2134224.jpeg?auto=compress&cs=tinysrgb&w=600',
    title: 'Viaje a Salta',
    tag: '2026',
    subtitle: 'viaje en el tiempo'
  }
]

const gridItems = computed(() => props.items.length ? props.items : defaultItems)
</script>

<style scoped>
.travel-grid {
  background: var(--color-cream);
}

/* Grid Layout - Pinterest/Masonry style */
.grid-layout {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  grid-auto-rows: minmax(180px, auto);
  gap: var(--space-md);
}

/* Different grid positions */
.item-1 { grid-row: span 2; }
.item-2 { grid-row: span 1; }
.item-3 { grid-row: span 1; }
.item-4 { grid-row: span 1; }
.item-5 { grid-row: span 2; }
.item-6 { grid-row: span 1; }
.item-7 { grid-row: span 1; }
.item-8 { grid-row: span 1; }
.item-9 { grid-row: span 2; }

.item-wrapper {
  height: 100%;
}

/* Image Card */
.image-card {
  position: relative;
  height: 100%;
  border-radius: var(--radius-lg);
  overflow: hidden;
}

.card-img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.card-overlay {
  position: absolute;
  inset: 0;
  padding: var(--space-xl);
  display: flex;
  flex-direction: column;
  justify-content: flex-end;
  background: linear-gradient(
    to top,
    rgba(0, 0, 0, 0.6) 0%,
    transparent 60%
  );
  color: var(--color-white);
}

.card-tag {
  font-size: var(--text-xs);
  text-transform: uppercase;
  letter-spacing: 0.1em;
  opacity: 0.8;
  margin-bottom: var(--space-xs);
}

.card-title {
  font-family: var(--font-script);
  font-size: var(--text-2xl);
  font-weight: 400;
  line-height: 1.2;
}

.card-subtitle {
  font-size: var(--text-sm);
  opacity: 0.8;
  margin-top: var(--space-xs);
}

.card-icon {
  position: absolute;
  top: var(--space-lg);
  right: var(--space-lg);
  color: var(--color-white);
  opacity: 0.8;
}

/* Text Card */
.text-card {
  height: 100%;
  padding: var(--space-2xl);
  border-radius: var(--radius-lg);
  display: flex;
  flex-direction: column;
  justify-content: center;
}

.text-card.light {
  background: var(--color-sand);
}

.text-card.dark {
  background: var(--color-charcoal);
  color: var(--color-white);
}

.text-tag {
  font-size: var(--text-xs);
  text-transform: uppercase;
  letter-spacing: 0.1em;
  opacity: 0.6;
  margin-bottom: var(--space-sm);
}

.text-title {
  font-size: var(--text-2xl);
  color: inherit;
}

.text-description {
  font-size: var(--text-sm);
  opacity: 0.7;
  margin-top: var(--space-sm);
}

/* Quote Card */
.quote-card {
  height: 100%;
  padding: var(--space-2xl);
  border-radius: var(--radius-lg);
  background: linear-gradient(135deg, var(--color-sage) 0%, var(--color-sage-dark) 100%);
  color: var(--color-white);
  display: flex;
  flex-direction: column;
  justify-content: center;
}

.quote-text {
  font-family: var(--font-heading);
  font-size: var(--text-xl);
  font-style: italic;
  line-height: 1.5;
  margin-bottom: var(--space-md);
}

.quote-author {
  font-size: var(--text-sm);
  opacity: 0.8;
}

/* Responsive */
@media (max-width: 1024px) {
  .grid-layout {
    grid-template-columns: repeat(2, 1fr);
  }

  .item-1, .item-5, .item-9 {
    grid-row: span 1;
  }
}

@media (max-width: 768px) {
  .grid-layout {
    grid-template-columns: 1fr;
    grid-auto-rows: 280px;
  }

  .grid-item {
    grid-row: span 1 !important;
  }
}
</style>
