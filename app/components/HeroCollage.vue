<template>
  <section class="hero-collage">
    <!-- Vertical Text Left -->
    <div class="hero-text-vertical hero-text-left">
      <span>Explora el Mundo</span>
    </div>

    <!-- Collage Grid -->
    <div class="collage-container">
      <div class="collage-grid">
        <!-- Column 1 -->
        <div class="collage-column col-1">
          <div class="column-header">
            <span class="location-label">Cafayate</span>
            <span class="location-name">Salta</span>
          </div>
          <div class="column-content">
            <p class="column-text">
              Donde la tierra susurra y el agua fluye. Un santuario íntimo en el corazón de los Valles Calchaquíes.
            </p>
          </div>
          <div class="collage-image-wrapper hover-scale">
            <img 
              :src="images.col1 || placeholderImage(1)" 
              alt="Vista de Cafayate" 
              class="collage-image"
            />
          </div>
        </div>

        <!-- Column 2 (Taller) -->
        <div class="collage-column col-2">
          <div class="collage-image-wrapper hover-scale main-image">
            <img 
              :src="images.col2 || placeholderImage(2)" 
              alt="Experiencia Awita" 
              class="collage-image"
            />
          </div>
        </div>

        <!-- Column 3 -->
        <div class="collage-column col-3">
          <div class="collage-image-wrapper hover-scale">
            <img 
              :src="images.col3 || placeholderImage(3)" 
              alt="Paisaje de montañas" 
              class="collage-image"
            />
          </div>
          <div class="column-footer">
            <p class="column-text">
              Respira el silencio. Siente la conexión con la naturaleza.
            </p>
          </div>
        </div>

        <!-- Column 4 -->
        <div class="collage-column col-4">
          <div class="column-content">
            <p class="column-text-small">
              Una inmersión sensorial en el paisaje único de Cafayate.
            </p>
          </div>
          <div class="collage-image-wrapper hover-scale">
            <img 
              :src="images.col4 || placeholderImage(4)" 
              alt="Detalles del lugar" 
              class="collage-image"
            />
          </div>
        </div>
      </div>
    </div>

    <!-- Vertical Text Right -->
    <div class="hero-text-vertical hero-text-right">
      <span>A través de montañas y colinas</span>
    </div>

    <!-- Scroll Indicator -->
    <div class="scroll-indicator">
      <div class="scroll-line"></div>
      <span class="scroll-text">Scroll</span>
    </div>
  </section>
</template>

<script setup>
const props = defineProps({
  images: {
    type: Object,
    default: () => ({
      col1: '',
      col2: '',
      col3: '',
      col4: ''
    })
  }
})

const placeholderImage = (index) => {
  const placeholders = {
    1: 'https://images.pexels.com/photos/4613459/pexels-photo-4613459.jpeg?auto=compress&cs=tinysrgb&w=800',
    2: 'https://images.pexels.com/photos/2682111/pexels-photo-2682111.jpeg?auto=compress&cs=tinysrgb&w=800',
    3: 'https://images.pexels.com/photos/13146457/pexels-photo-13146457.jpeg?auto=compress&cs=tinysrgb&w=800',
    4: 'https://images.pexels.com/photos/14737803/pexels-photo-14737803.jpeg?auto=compress&cs=tinysrgb&w=800'
  }
  return placeholders[index]
}
</script>

<style scoped>
.hero-collage {
  min-height: 100vh;
  display: flex;
  align-items: stretch;
  background: var(--color-cream);
  padding: var(--space-4xl) 0;
  position: relative;
}

/* Vertical Text Styling */
.hero-text-vertical {
  position: absolute;
  top: 50%;
  transform: translateY(-50%);
  z-index: 10;
}

.hero-text-left {
  left: var(--space-lg);
  writing-mode: vertical-rl;
  transform: translateY(-50%) rotate(180deg);
}

.hero-text-right {
  right: var(--space-lg);
  writing-mode: vertical-rl;
}

.hero-text-vertical span {
  font-family: var(--font-heading);
  font-size: var(--text-lg);
  font-weight: 500;
  letter-spacing: 0.2em;
  text-transform: uppercase;
  color: var(--color-charcoal-light);
  opacity: 0.7;
}

/* Collage Container */
.collage-container {
  flex: 1;
  display: flex;
  justify-content: center;
  padding: 0 var(--space-4xl);
}

.collage-grid {
  display: grid;
  grid-template-columns: 1fr 1.3fr 1fr 0.9fr;
  gap: var(--space-md);
  max-width: 1200px;
  width: 100%;
  height: calc(100vh - var(--space-4xl) * 2);
  min-height: 600px;
}

/* Columns */
.collage-column {
  display: flex;
  flex-direction: column;
  gap: var(--space-md);
  padding: var(--space-sm);
}

.col-1 {
  padding-top: var(--space-3xl);
}

.col-2 {
  padding-top: 0;
}

.col-3 {
  padding-top: var(--space-4xl);
}

.col-4 {
  padding-top: var(--space-2xl);
}

/* Column Header */
.column-header {
  display: flex;
  flex-direction: column;
  margin-bottom: var(--space-md);
}

.location-label {
  font-size: var(--text-xs);
  text-transform: uppercase;
  letter-spacing: 0.15em;
  color: var(--color-terracotta);
  font-weight: 500;
}

.location-name {
  font-family: var(--font-heading);
  font-size: var(--text-2xl);
  font-weight: 500;
  color: var(--color-charcoal);
}

/* Column Content */
.column-content {
  padding: var(--space-sm) 0;
}

.column-footer {
  padding: var(--space-md) 0;
  margin-top: auto;
}

.column-text {
  font-size: var(--text-sm);
  line-height: 1.7;
  color: var(--color-charcoal-light);
}

.column-text-small {
  font-size: var(--text-xs);
  line-height: 1.6;
  color: var(--color-charcoal-light);
}

/* Image Wrappers */
.collage-image-wrapper {
  flex: 1;
  min-height: 200px;
  border-radius: var(--radius-sm);
  overflow: hidden;
  position: relative;
}

.main-image {
  flex: 1;
  height: 100%;
}

.collage-image {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

/* Scroll Indicator */
.scroll-indicator {
  position: absolute;
  bottom: var(--space-xl);
  left: 50%;
  transform: translateX(-50%);
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: var(--space-sm);
}

.scroll-line {
  width: 1px;
  height: 40px;
  background: linear-gradient(to bottom, var(--color-charcoal), transparent);
  animation: scrollPulse 2s ease-in-out infinite;
}

.scroll-text {
  font-size: var(--text-xs);
  text-transform: uppercase;
  letter-spacing: 0.1em;
  color: var(--color-charcoal-light);
}

@keyframes scrollPulse {
  0%, 100% {
    transform: scaleY(1);
    opacity: 1;
  }
  50% {
    transform: scaleY(0.5);
    opacity: 0.5;
  }
}

/* Responsive */
@media (max-width: 1024px) {
  .hero-text-vertical {
    display: none;
  }

  .collage-container {
    padding: 0 var(--space-xl);
  }

  .collage-grid {
    grid-template-columns: 1fr 1fr;
    height: auto;
    min-height: auto;
  }

  .col-1, .col-2, .col-3, .col-4 {
    padding-top: 0;
  }

  .collage-image-wrapper {
    min-height: 250px;
  }
}

@media (max-width: 768px) {
  .hero-collage {
    padding: var(--space-3xl) 0;
    min-height: auto;
  }

  .collage-container {
    padding: 0 var(--space-md);
  }

  .collage-grid {
    grid-template-columns: 1fr;
    gap: var(--space-xl);
  }

  .collage-column {
    gap: var(--space-md);
  }

  .scroll-indicator {
    display: none;
  }
}
</style>
