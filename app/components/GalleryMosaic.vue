<template>
  <section class="gallery-mosaic section">
    <div class="container">
      <!-- Section Header -->
      <div class="section-header">
        <span class="text-script text-terracotta">Descubre</span>
        <h2 class="heading-2">Momentos que Perduran</h2>
      </div>

      <!-- Masonry Grid -->
      <div class="mosaic-grid">
        <div 
          v-for="(item, index) in galleryItems" 
          :key="index"
          class="mosaic-item"
          :class="item.size"
          @click="openLightbox(index)"
        >
          <div class="item-inner hover-scale">
            <img :src="item.image" :alt="item.title" class="item-image" />
            <div class="item-overlay">
              <div class="item-content">
                <span v-if="item.label" class="item-label">{{ item.label }}</span>
                <h3 class="item-title">{{ item.title }}</h3>
                <p v-if="item.subtitle" class="item-subtitle">{{ item.subtitle }}</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- Lightbox -->
    <Teleport to="body">
      <Transition name="lightbox">
        <div v-if="lightboxOpen" class="lightbox" @click.self="closeLightbox">
          <button class="lightbox-close" @click="closeLightbox" aria-label="Cerrar">
            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
              <path d="M18 6 6 18"/><path d="m6 6 12 12"/>
            </svg>
          </button>
          
          <button class="lightbox-nav prev" @click.stop="prevImage" aria-label="Anterior">
            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
              <path d="m15 18-6-6 6-6"/>
            </svg>
          </button>

          <div class="lightbox-content">
            <img :src="galleryItems[currentIndex]?.image" :alt="galleryItems[currentIndex]?.title" />
            <div class="lightbox-caption">
              <h3>{{ galleryItems[currentIndex]?.title }}</h3>
              <p>{{ galleryItems[currentIndex]?.subtitle }}</p>
            </div>
          </div>

          <button class="lightbox-nav next" @click.stop="nextImage" aria-label="Siguiente">
            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
              <path d="m9 18 6-6-6-6"/>
            </svg>
          </button>
        </div>
      </Transition>
    </Teleport>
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
    image: 'https://images.pexels.com/photos/4613459/pexels-photo-4613459.jpeg?auto=compress&cs=tinysrgb&w=800',
    title: 'Amanecer',
    subtitle: 'Los primeros rayos sobre los viñedos',
    label: 'Naturaleza',
    size: 'tall'
  },
  {
    image: 'https://images.pexels.com/photos/7031217/pexels-photo-7031217.jpeg?auto=compress&cs=tinysrgb&w=600',
    title: 'Suite Tierra',
    subtitle: 'Texturas de terracota y madera',
    size: 'normal'
  },
  {
    image: 'https://images.pexels.com/photos/14737803/pexels-photo-14737803.jpeg?auto=compress&cs=tinysrgb&w=600',
    title: 'Viñedos',
    subtitle: 'A pasos de las bodegas',
    size: 'normal'
  },
  {
    image: 'https://images.pexels.com/photos/13146457/pexels-photo-13146457.jpeg?auto=compress&cs=tinysrgb&w=800',
    title: 'Quebrada',
    subtitle: 'Colores de la tierra',
    label: 'Paisaje',
    size: 'wide'
  },
  {
    image: 'https://images.pexels.com/photos/7166637/pexels-photo-7166637.jpeg?auto=compress&cs=tinysrgb&w=600',
    title: 'Horizonte',
    subtitle: 'Vistas panorámicas',
    size: 'normal'
  },
  {
    image: 'https://images.pexels.com/photos/2134224/pexels-photo-2134224.jpeg?auto=compress&cs=tinysrgb&w=600',
    title: 'Texturas',
    subtitle: 'Detalles artesanales',
    size: 'normal'
  },
  {
    image: 'https://images.pexels.com/photos/7167060/pexels-photo-7167060.jpeg?auto=compress&cs=tinysrgb&w=600',
    title: 'Suite Agua',
    subtitle: 'Fluidez y luz matinal',
    size: 'tall'
  },
  {
    image: 'https://images.pexels.com/photos/16797514/pexels-photo-16797514.jpeg?auto=compress&cs=tinysrgb&w=600',
    title: 'Sabores',
    subtitle: 'Vinos de la región',
    label: 'Gastronomía',
    size: 'normal'
  }
]

const galleryItems = computed(() => props.items.length ? props.items : defaultItems)

const lightboxOpen = ref(false)
const currentIndex = ref(0)

const openLightbox = (index) => {
  currentIndex.value = index
  lightboxOpen.value = true
  document.body.style.overflow = 'hidden'
}

const closeLightbox = () => {
  lightboxOpen.value = false
  document.body.style.overflow = ''
}

const nextImage = () => {
  currentIndex.value = (currentIndex.value + 1) % galleryItems.value.length
}

const prevImage = () => {
  currentIndex.value = (currentIndex.value - 1 + galleryItems.value.length) % galleryItems.value.length
}

// Keyboard navigation
onMounted(() => {
  const handleKeydown = (e) => {
    if (!lightboxOpen.value) return
    if (e.key === 'Escape') closeLightbox()
    if (e.key === 'ArrowRight') nextImage()
    if (e.key === 'ArrowLeft') prevImage()
  }
  window.addEventListener('keydown', handleKeydown)
  onUnmounted(() => window.removeEventListener('keydown', handleKeydown))
})
</script>

<style scoped>
.gallery-mosaic {
  background: var(--color-cream);
}

/* Masonry Grid */
.mosaic-grid {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  grid-auto-rows: 200px;
  gap: var(--space-md);
}

.mosaic-item {
  cursor: pointer;
}

.mosaic-item.tall {
  grid-row: span 2;
}

.mosaic-item.wide {
  grid-column: span 2;
}

.mosaic-item.large {
  grid-column: span 2;
  grid-row: span 2;
}

.item-inner {
  width: 100%;
  height: 100%;
  border-radius: var(--radius-lg);
  overflow: hidden;
  position: relative;
}

.item-image {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

/* Overlay */
.item-overlay {
  position: absolute;
  inset: 0;
  background: linear-gradient(
    to top,
    rgba(0, 0, 0, 0.7) 0%,
    rgba(0, 0, 0, 0.2) 40%,
    transparent 100%
  );
  display: flex;
  align-items: flex-end;
  padding: var(--space-lg);
  opacity: 0;
  transition: opacity var(--transition-base);
}

.item-inner:hover .item-overlay {
  opacity: 1;
}

.item-content {
  color: var(--color-white);
}

.item-label {
  font-size: var(--text-xs);
  text-transform: uppercase;
  letter-spacing: 0.1em;
  color: var(--color-terracotta);
  display: block;
  margin-bottom: var(--space-xs);
}

.item-title {
  font-family: var(--font-heading);
  font-size: var(--text-xl);
  font-weight: 500;
  margin-bottom: var(--space-xs);
}

.item-subtitle {
  font-size: var(--text-sm);
  opacity: 0.8;
}

/* Lightbox */
.lightbox {
  position: fixed;
  inset: 0;
  background: rgba(0, 0, 0, 0.95);
  z-index: 1000;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: var(--space-xl);
}

.lightbox-close {
  position: absolute;
  top: var(--space-xl);
  right: var(--space-xl);
  color: var(--color-white);
  padding: var(--space-sm);
  transition: opacity var(--transition-fast);
  z-index: 10;
}

.lightbox-close:hover {
  opacity: 0.7;
}

.lightbox-nav {
  position: absolute;
  top: 50%;
  transform: translateY(-50%);
  color: var(--color-white);
  padding: var(--space-md);
  transition: opacity var(--transition-fast);
  z-index: 10;
}

.lightbox-nav:hover {
  opacity: 0.7;
}

.lightbox-nav.prev {
  left: var(--space-xl);
}

.lightbox-nav.next {
  right: var(--space-xl);
}

.lightbox-content {
  max-width: 90%;
  max-height: 85vh;
  text-align: center;
}

.lightbox-content img {
  max-width: 100%;
  max-height: 75vh;
  border-radius: var(--radius-md);
  object-fit: contain;
}

.lightbox-caption {
  color: var(--color-white);
  margin-top: var(--space-lg);
}

.lightbox-caption h3 {
  font-family: var(--font-heading);
  font-size: var(--text-2xl);
  margin-bottom: var(--space-xs);
}

.lightbox-caption p {
  font-size: var(--text-base);
  opacity: 0.7;
}

/* Lightbox Transitions */
.lightbox-enter-active,
.lightbox-leave-active {
  transition: opacity 0.3s ease;
}

.lightbox-enter-from,
.lightbox-leave-to {
  opacity: 0;
}

/* Responsive */
@media (max-width: 1024px) {
  .mosaic-grid {
    grid-template-columns: repeat(3, 1fr);
    grid-auto-rows: 180px;
  }
}

@media (max-width: 768px) {
  .mosaic-grid {
    grid-template-columns: repeat(2, 1fr);
    grid-auto-rows: 160px;
    gap: var(--space-sm);
  }

  .mosaic-item.wide {
    grid-column: span 2;
  }

  .item-overlay {
    opacity: 1;
  }
}

@media (max-width: 480px) {
  .mosaic-grid {
    grid-template-columns: 1fr;
    grid-auto-rows: 200px;
  }

  .mosaic-item.tall,
  .mosaic-item.wide,
  .mosaic-item.large {
    grid-column: span 1;
    grid-row: span 1;
  }
}
</style>
