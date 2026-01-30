<template>
  <section class="about-section section">
    <div class="container">
      <div class="about-grid">
        <!-- Text Column -->
        <div class="about-content">
          <span class="text-script text-terracotta">Nuestra Historia</span>
          <h2 class="heading-2">Enraizados en la Tierra</h2>
          
          <div class="about-text">
            <p>
              Awita Cafayate es más que un alojamiento; es un diálogo con el entorno. 
              Nacido de la visión de Belén de una hospitalidad sostenible, cada piedra 
              y viga refleja la autenticidad de Salta.
            </p>
            <p>
              Aquí, el tiempo se ralentiza al ritmo de las fuentes de agua. Te invitamos 
              a experimentar el lujo del silencio y la calidez de un hogar que respira 
              con las montañas.
            </p>
          </div>

          <div class="about-features">
            <div class="feature">
              <div class="feature-icon">
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round">
                  <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10"/>
                </svg>
              </div>
              <div class="feature-text">
                <h4>Hospedaje Íntimo</h4>
                <p>Solo 3 suites exclusivas</p>
              </div>
            </div>
            <div class="feature">
              <div class="feature-icon">
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round">
                  <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/>
                  <circle cx="9" cy="7" r="4"/>
                  <path d="M23 21v-2a4 4 0 0 0-3-3.87"/>
                  <path d="M16 3.13a4 4 0 0 1 0 7.75"/>
                </svg>
              </div>
              <div class="feature-text">
                <h4>Atención Personalizada</h4>
                <p>Belén como tu anfitriona</p>
              </div>
            </div>
          </div>

          <NuxtLink to="/experiencia" class="btn btn-outline">
            Descubre la Experiencia
          </NuxtLink>
        </div>

        <!-- Image Column -->
        <div class="about-image-col">
          <div class="image-wrapper">
            <div class="main-image hover-scale">
              <img 
                :src="mainImage" 
                alt="Belén Álvarez García" 
              />
            </div>
            <div class="floating-card glass-card">
              <span class="card-label">Anfitriona & Propietaria</span>
              <span class="card-name">Belén Álvarez García</span>
            </div>
          </div>
          
          <!-- Decorative secondary image -->
          <div class="secondary-image">
            <img 
              :src="secondaryImage" 
              alt="Detalle del lugar" 
            />
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup>
defineProps({
  mainImage: {
    type: String,
    default: 'https://images.pexels.com/photos/2682111/pexels-photo-2682111.jpeg?auto=compress&cs=tinysrgb&w=800'
  },
  secondaryImage: {
    type: String,
    default: 'https://images.pexels.com/photos/2134224/pexels-photo-2134224.jpeg?auto=compress&cs=tinysrgb&w=600'
  }
})
</script>

<style scoped>
.about-section {
  background: var(--color-cream);
}

.about-grid {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: var(--space-4xl);
  align-items: center;
}

/* Content */
.about-content {
  max-width: 520px;
}

.about-content .heading-2 {
  margin-top: var(--space-sm);
  margin-bottom: var(--space-xl);
}

.about-text {
  margin-bottom: var(--space-2xl);
}

.about-text p {
  font-size: var(--text-base);
  line-height: 1.8;
  color: var(--color-charcoal-light);
  margin-bottom: var(--space-md);
}

.about-features {
  display: flex;
  flex-direction: column;
  gap: var(--space-lg);
  margin-bottom: var(--space-2xl);
}

.feature {
  display: flex;
  align-items: flex-start;
  gap: var(--space-md);
}

.feature-icon {
  width: 48px;
  height: 48px;
  display: flex;
  align-items: center;
  justify-content: center;
  background: var(--color-sand);
  border-radius: var(--radius-md);
  color: var(--color-sage);
  flex-shrink: 0;
}

.feature-text h4 {
  font-family: var(--font-heading);
  font-size: var(--text-lg);
  font-weight: 500;
  color: var(--color-charcoal);
  margin-bottom: var(--space-xs);
}

.feature-text p {
  font-size: var(--text-sm);
  color: var(--color-charcoal-light);
}

/* Image Column */
.about-image-col {
  position: relative;
}

.image-wrapper {
  position: relative;
  z-index: 2;
}

.main-image {
  border-radius: var(--radius-xl);
  overflow: hidden;
  box-shadow: var(--shadow-lg);
}

.main-image img {
  width: 100%;
  height: auto;
  aspect-ratio: 4/5;
  object-fit: cover;
}

.floating-card {
  position: absolute;
  bottom: -20px;
  right: -20px;
  display: flex;
  flex-direction: column;
  padding: var(--space-lg) var(--space-xl);
  z-index: 10;
}

.card-label {
  font-size: var(--text-xs);
  text-transform: uppercase;
  letter-spacing: 0.1em;
  color: var(--color-charcoal-light);
  margin-bottom: var(--space-xs);
}

.card-name {
  font-family: var(--font-heading);
  font-size: var(--text-lg);
  font-weight: 500;
  color: var(--color-charcoal);
}

.secondary-image {
  position: absolute;
  top: 60%;
  left: -40px;
  width: 180px;
  height: 220px;
  z-index: 1;
  border-radius: var(--radius-lg);
  overflow: hidden;
  box-shadow: var(--shadow-md);
  transform: rotate(-5deg);
}

.secondary-image img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

/* Responsive */
@media (max-width: 1024px) {
  .about-grid {
    gap: var(--space-3xl);
  }

  .floating-card {
    right: 0;
  }

  .secondary-image {
    left: -20px;
    width: 140px;
    height: 180px;
  }
}

@media (max-width: 768px) {
  .about-grid {
    grid-template-columns: 1fr;
    gap: var(--space-3xl);
  }

  .about-content {
    max-width: none;
    text-align: center;
  }

  .about-features {
    align-items: center;
  }

  .feature {
    flex-direction: column;
    align-items: center;
    text-align: center;
  }

  .about-image-col {
    max-width: 400px;
    margin: 0 auto;
  }

  .secondary-image {
    display: none;
  }

  .floating-card {
    position: relative;
    right: auto;
    bottom: auto;
    margin-top: var(--space-lg);
    text-align: center;
  }
}
</style>
