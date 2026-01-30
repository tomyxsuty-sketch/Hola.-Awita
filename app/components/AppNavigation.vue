<template>
  <header class="navigation" :class="{ 'is-scrolled': isScrolled, 'is-hidden': isHidden }">
    <div class="nav-container">
      <!-- Left Links (Desktop) -->
      <nav class="nav-links nav-left desktop-only">
        <NuxtLink to="/habitaciones" class="nav-link">Habitaciones</NuxtLink>
        <NuxtLink to="/experiencia" class="nav-link">Experiencia</NuxtLink>
      </nav>

      <!-- Logo -->
      <NuxtLink to="/" class="nav-logo">
        <span class="logo-text">Awita</span>
        <span class="logo-tagline">Cafayate</span>
      </NuxtLink>

      <!-- Right Links (Desktop) -->
      <nav class="nav-links nav-right desktop-only">
        <NuxtLink to="/ubicacion" class="nav-link">Ubicación</NuxtLink>
        <NuxtLink to="/reservar" class="btn btn-primary btn-sm">Reservar</NuxtLink>
      </nav>

      <!-- Mobile Menu Toggle -->
      <button 
        class="mobile-toggle mobile-only" 
        @click="toggleMobileMenu"
        :aria-expanded="isMobileOpen"
        aria-label="Abrir menú"
      >
        <span class="toggle-line" :class="{ 'is-open': isMobileOpen }"></span>
        <span class="toggle-line" :class="{ 'is-open': isMobileOpen }"></span>
      </button>
    </div>

    <!-- Mobile Menu Overlay -->
    <Transition name="overlay">
      <div v-if="isMobileOpen" class="mobile-overlay" @click.self="closeMobileMenu">
        <nav class="mobile-nav">
          <NuxtLink to="/" class="mobile-link" @click="closeMobileMenu">Inicio</NuxtLink>
          <NuxtLink to="/habitaciones" class="mobile-link" @click="closeMobileMenu">Habitaciones</NuxtLink>
          <NuxtLink to="/experiencia" class="mobile-link" @click="closeMobileMenu">Experiencia</NuxtLink>
          <NuxtLink to="/ubicacion" class="mobile-link" @click="closeMobileMenu">Ubicación</NuxtLink>
          <NuxtLink to="/reservar" class="btn btn-primary mobile-cta" @click="closeMobileMenu">
            Reservar Ahora
          </NuxtLink>
        </nav>

        <div class="mobile-footer">
          <div class="mobile-social">
            <a href="https://instagram.com" target="_blank" rel="noopener" aria-label="Instagram">
              <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round">
                <rect width="20" height="20" x="2" y="2" rx="5" ry="5"/>
                <path d="M16 11.37A4 4 0 1 1 12.63 8A4 4 0 0 1 16 11.37"/>
                <line x1="17.5" y1="6.5" x2="17.51" y2="6.5"/>
              </svg>
            </a>
            <a href="https://wa.me/5493871234567" target="_blank" rel="noopener" aria-label="WhatsApp">
              <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round">
                <path d="m3 21l1.65-3.8a9 9 0 1 1 3.4 2.9z"/>
              </svg>
            </a>
          </div>
          <p class="mobile-address">Barrio La Ribera, Cafayate, Salta</p>
        </div>
      </div>
    </Transition>
  </header>
</template>

<script setup>
const isScrolled = ref(false)
const isHidden = ref(false)
const isMobileOpen = ref(false)
let lastScrollY = 0

const toggleMobileMenu = () => {
  isMobileOpen.value = !isMobileOpen.value
  document.body.style.overflow = isMobileOpen.value ? 'hidden' : ''
}

const closeMobileMenu = () => {
  isMobileOpen.value = false
  document.body.style.overflow = ''
}

const handleScroll = () => {
  const currentScrollY = window.scrollY
  
  isScrolled.value = currentScrollY > 50
  
  if (currentScrollY > lastScrollY && currentScrollY > 100) {
    isHidden.value = true
  } else {
    isHidden.value = false
  }
  
  lastScrollY = currentScrollY
}

onMounted(() => {
  window.addEventListener('scroll', handleScroll, { passive: true })
})

onUnmounted(() => {
  window.removeEventListener('scroll', handleScroll)
})
</script>

<style scoped>
.navigation {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  z-index: 100;
  padding: var(--space-md) 0;
  transition: transform var(--transition-base), background-color var(--transition-base), backdrop-filter var(--transition-base);
}

.navigation.is-scrolled {
  background: var(--glass-bg);
  backdrop-filter: blur(20px);
  -webkit-backdrop-filter: blur(20px);
  box-shadow: var(--shadow-sm);
}

.navigation.is-hidden {
  transform: translateY(-100%);
}

.nav-container {
  display: flex;
  align-items: center;
  justify-content: space-between;
  max-width: var(--max-width);
  margin: 0 auto;
  padding: 0 var(--space-xl);
}

.nav-links {
  display: flex;
  align-items: center;
  gap: var(--space-2xl);
  flex: 1;
}

.nav-left {
  justify-content: flex-start;
}

.nav-right {
  justify-content: flex-end;
}

.nav-link {
  font-size: var(--text-sm);
  font-weight: 500;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  color: var(--color-charcoal);
  position: relative;
  transition: color var(--transition-fast);
}

.nav-link::after {
  content: '';
  position: absolute;
  bottom: -4px;
  left: 0;
  width: 0;
  height: 1px;
  background: var(--color-sage);
  transition: width var(--transition-base);
}

.nav-link:hover {
  color: var(--color-sage);
}

.nav-link:hover::after {
  width: 100%;
}

.nav-logo {
  display: flex;
  flex-direction: column;
  align-items: center;
  text-decoration: none;
  transition: opacity var(--transition-fast);
}

.nav-logo:hover {
  opacity: 0.8;
}

.logo-text {
  font-family: var(--font-heading);
  font-size: var(--text-2xl);
  font-weight: 500;
  color: var(--color-charcoal);
  line-height: 1;
}

.logo-tagline {
  font-family: var(--font-script);
  font-size: var(--text-lg);
  color: var(--color-terracotta);
  margin-top: -2px;
}

.btn-sm {
  padding: var(--space-sm) var(--space-lg);
  font-size: var(--text-xs);
}

/* Mobile Toggle */
.mobile-toggle {
  display: none;
  flex-direction: column;
  gap: 6px;
  padding: var(--space-sm);
  z-index: 110;
}

.toggle-line {
  width: 24px;
  height: 2px;
  background: var(--color-charcoal);
  transition: transform var(--transition-base), opacity var(--transition-base);
}

.toggle-line.is-open:first-child {
  transform: rotate(45deg) translate(5px, 5px);
}

.toggle-line.is-open:last-child {
  transform: rotate(-45deg) translate(5px, -5px);
}

/* Mobile Overlay */
.mobile-overlay {
  position: fixed;
  inset: 0;
  background: var(--color-cream);
  z-index: 100;
  display: flex;
  flex-direction: column;
  justify-content: center;
  padding: var(--space-3xl);
}

.mobile-nav {
  display: flex;
  flex-direction: column;
  gap: var(--space-lg);
}

.mobile-link {
  font-family: var(--font-heading);
  font-size: var(--text-4xl);
  color: var(--color-charcoal);
  transition: color var(--transition-fast), transform var(--transition-fast);
}

.mobile-link:hover {
  color: var(--color-sage);
  transform: translateX(10px);
}

.mobile-cta {
  margin-top: var(--space-xl);
  width: fit-content;
}

.mobile-footer {
  margin-top: auto;
  padding-top: var(--space-2xl);
  border-top: 1px solid var(--color-sand);
}

.mobile-social {
  display: flex;
  gap: var(--space-lg);
  margin-bottom: var(--space-md);
}

.mobile-social a {
  color: var(--color-charcoal);
  transition: color var(--transition-fast);
}

.mobile-social a:hover {
  color: var(--color-sage);
}

.mobile-address {
  font-size: var(--text-sm);
  color: var(--color-charcoal-light);
}

/* Transitions */
.overlay-enter-active,
.overlay-leave-active {
  transition: opacity 0.4s ease;
}

.overlay-enter-active .mobile-nav,
.overlay-leave-active .mobile-nav {
  transition: transform 0.4s ease 0.1s, opacity 0.4s ease 0.1s;
}

.overlay-enter-from,
.overlay-leave-to {
  opacity: 0;
}

.overlay-enter-from .mobile-nav,
.overlay-leave-to .mobile-nav {
  transform: translateY(20px);
  opacity: 0;
}

/* Responsive */
.desktop-only {
  display: flex;
}

.mobile-only {
  display: none;
}

@media (max-width: 768px) {
  .desktop-only {
    display: none;
  }

  .mobile-only {
    display: flex;
  }

  .nav-container {
    padding: 0 var(--space-lg);
  }
}
</style>
