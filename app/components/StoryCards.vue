<template>
  <section class="story-cards section">
    <div class="container">
      <div class="section-header">
        <span class="text-script text-terracotta">Historias</span>
        <h2 class="heading-2">Nuevas Aventuras</h2>
      </div>

      <!-- Cards Grid with organic shapes -->
      <div class="stories-grid">
        <div 
          v-for="(card, index) in storyCards" 
          :key="index"
          class="story-card"
          :class="`card-${index + 1}`"
        >
          <div class="card-inner">
            <!-- Image container with organic shapes -->
            <div class="card-image-container" :class="card.imageShape">
              <img :src="card.image" :alt="card.title" class="card-image" />
            </div>

            <!-- Content -->
            <div class="card-content">
              <span v-if="card.tag" class="card-tag text-script">{{ card.tag }}</span>
              <h3 class="card-title">{{ card.title }}</h3>
              <p v-if="card.description" class="card-description">{{ card.description }}</p>
            </div>

            <!-- Decorative elements -->
            <div v-if="card.hasLine" class="decorative-line"></div>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup>
const props = defineProps({
  cards: {
    type: Array,
    default: () => []
  }
})

const defaultCards = [
  {
    image: 'https://images.pexels.com/photos/4613459/pexels-photo-4613459.jpeg?auto=compress&cs=tinysrgb&w=600',
    title: 'Nueva Aventura',
    tag: 'New Adventure',
    description: 'Descubre paisajes inexplorados',
    imageShape: 'shape-organic',
    hasLine: true
  },
  {
    image: 'https://images.pexels.com/photos/2682111/pexels-photo-2682111.jpeg?auto=compress&cs=tinysrgb&w=600',
    title: 'Mi Destino',
    tag: 'We Top',
    description: 'Un retiro personal',
    imageShape: 'shape-rectangle',
    hasLine: false
  },
  {
    image: 'https://images.pexels.com/photos/14737803/pexels-photo-14737803.jpeg?auto=compress&cs=tinysrgb&w=600',
    title: 'Viaja a Cualquier Lugar',
    tag: 'Travel Anywhere',
    description: '',
    imageShape: 'shape-rectangle',
    hasLine: true
  },
  {
    image: 'https://images.pexels.com/photos/7031217/pexels-photo-7031217.jpeg?auto=compress&cs=tinysrgb&w=600',
    title: 'Viaja a Cualquier Lugar',
    tag: 'Travel Anywhere',
    description: 'Momentos que perduran',
    imageShape: 'shape-organic',
    hasLine: false
  },
  {
    image: 'https://images.pexels.com/photos/16797514/pexels-photo-16797514.jpeg?auto=compress&cs=tinysrgb&w=600',
    title: 'A donde vayas, ve con todo el corazón',
    tag: 'Wherever you go,',
    description: '',
    imageShape: 'shape-duo',
    hasLine: true
  },
  {
    image: 'https://images.pexels.com/photos/13146457/pexels-photo-13146457.jpeg?auto=compress&cs=tinysrgb&w=600',
    title: 'Cafayate',
    tag: 'Salta',
    description: 'Colores de la tierra',
    imageShape: 'shape-rectangle',
    hasLine: false
  },
  {
    image: 'https://images.pexels.com/photos/2134224/pexels-photo-2134224.jpeg?auto=compress&cs=tinysrgb&w=600',
    title: 'Explora tu Mundo',
    tag: 'Explore your World',
    description: '',
    imageShape: 'shape-organic',
    hasLine: true
  },
  {
    image: 'https://images.pexels.com/photos/7166637/pexels-photo-7166637.jpeg?auto=compress&cs=tinysrgb&w=600',
    title: 'Historia de Viaje',
    tag: 'Travel Story',
    description: 'Crea recuerdos',
    imageShape: 'shape-rectangle',
    hasLine: false
  },
  {
    image: 'https://images.pexels.com/photos/7167060/pexels-photo-7167060.jpeg?auto=compress&cs=tinysrgb&w=600',
    title: 'Nueva Aventura',
    tag: 'New Adventure',
    description: 'Tu próximo destino',
    imageShape: 'shape-rectangle-tall',
    hasLine: true
  }
]

const storyCards = computed(() => props.cards.length ? props.cards : defaultCards)
</script>

<style scoped>
.story-cards {
  background: var(--color-cream);
  overflow: hidden;
}

.stories-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: var(--space-xl);
}

.story-card {
  padding: var(--space-md);
}

.card-inner {
  height: 100%;
  display: flex;
  flex-direction: column;
  position: relative;
}

/* Image Shapes */
.card-image-container {
  position: relative;
  overflow: hidden;
  margin-bottom: var(--space-lg);
}

.shape-rectangle {
  border-radius: var(--radius-md);
  aspect-ratio: 3/4;
}

.shape-rectangle-tall {
  border-radius: var(--radius-md);
  aspect-ratio: 2/3;
}

.shape-organic {
  border-radius: 60% 40% 50% 50% / 50% 60% 40% 50%;
  aspect-ratio: 1;
}

.shape-duo {
  border-radius: var(--radius-lg);
  aspect-ratio: 4/5;
}

.card-image {
  width: 100%;
  height: 100%;
  object-fit: cover;
  transition: transform var(--transition-slower);
}

.story-card:hover .card-image {
  transform: scale(1.05);
}

/* Content */
.card-content {
  flex: 1;
  padding: var(--space-sm) 0;
}

.card-tag {
  font-size: var(--text-xl);
  color: var(--color-terracotta);
  display: block;
  margin-bottom: var(--space-xs);
}

.card-title {
  font-family: var(--font-heading);
  font-size: var(--text-lg);
  font-weight: 500;
  color: var(--color-charcoal);
  margin-bottom: var(--space-sm);
}

.card-description {
  font-size: var(--text-sm);
  color: var(--color-charcoal-light);
  line-height: 1.6;
}

/* Decorative Line */
.decorative-line {
  position: absolute;
  top: 50%;
  right: -40px;
  width: 80px;
  height: 1px;
  background: var(--color-sage);
  transform: rotate(-45deg);
  opacity: 0.3;
}

/* Alternating card layouts */
.card-1, .card-4, .card-7 {
  margin-top: var(--space-4xl);
}

.card-2, .card-5, .card-8 {
  margin-top: 0;
}

.card-3, .card-6, .card-9 {
  margin-top: var(--space-2xl);
}

/* Responsive */
@media (max-width: 1024px) {
  .stories-grid {
    grid-template-columns: repeat(2, 1fr);
    gap: var(--space-lg);
  }

  .story-card {
    margin-top: 0 !important;
  }

  .decorative-line {
    display: none;
  }
}

@media (max-width: 768px) {
  .stories-grid {
    grid-template-columns: 1fr;
    gap: var(--space-xl);
  }

  .card-image-container.shape-organic {
    aspect-ratio: 4/3;
    border-radius: var(--radius-lg);
  }
}
</style>
