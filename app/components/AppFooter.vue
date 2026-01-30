<template>
  <footer class="footer">
    <div class="footer-container">
      <!-- Main Footer Content -->
      <div class="footer-grid">
        <!-- Brand Column -->
        <div class="footer-brand">
          <NuxtLink to="/" class="footer-logo">
            <span class="logo-main">Awita</span>
            <span class="logo-sub">Cafayate</span>
          </NuxtLink>
          <p class="footer-description">
            Un santuario íntimo conectado con la naturaleza, donde el agua, la tierra 
            y el silencio se encuentran. Vive la inmersión sensorial del paisaje único de Cafayate.
          </p>
          <div class="footer-social">
            <a href="https://instagram.com" target="_blank" rel="noopener" aria-label="Instagram" class="social-link">
              <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round">
                <rect width="20" height="20" x="2" y="2" rx="5" ry="5"/>
                <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37"/>
                <line x1="17.5" y1="6.5" x2="17.51" y2="6.5"/>
              </svg>
            </a>
            <a href="https://wa.me/5493871234567" target="_blank" rel="noopener" aria-label="WhatsApp" class="social-link">
              <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round">
                <path d="m3 21 1.65-3.8a9 9 0 1 1 3.4 2.9z"/>
              </svg>
            </a>
          </div>
        </div>

        <!-- Navigation Column -->
        <div class="footer-nav-col">
          <h4 class="footer-heading">Explora</h4>
          <nav class="footer-nav">
            <NuxtLink to="/" class="footer-link">Inicio</NuxtLink>
            <NuxtLink to="/habitaciones" class="footer-link">Habitaciones</NuxtLink>
            <NuxtLink to="/experiencia" class="footer-link">Experiencia</NuxtLink>
            <NuxtLink to="/ubicacion" class="footer-link">Ubicación</NuxtLink>
            <NuxtLink to="/reservar" class="footer-link">Reservar</NuxtLink>
          </nav>
        </div>

        <!-- Contact Column -->
        <div class="footer-contact-col">
          <h4 class="footer-heading">Contacto</h4>
          <div class="contact-items">
            <div class="contact-item">
              <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round">
                <path d="M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0"/>
                <circle cx="12" cy="10" r="3"/>
              </svg>
              <span>Barrio La Ribera, Manzana B, Lote 2, Cafayate, Salta</span>
            </div>
            <div class="contact-item">
              <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round">
                <rect width="20" height="16" x="2" y="4" rx="2"/>
                <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/>
              </svg>
              <a href="mailto:hola@awitacafayate.com">hola@awitacafayate.com</a>
            </div>
          </div>

          <div class="host-signature">
            <span class="host-label">Anfitriona & Propietaria</span>
            <span class="host-name">Belén Álvarez García</span>
          </div>
        </div>
      </div>

      <!-- Footer Bottom -->
      <div class="footer-bottom">
        <p class="copyright">© 2026 Awita Cafayate. Todos los derechos reservados.</p>
        <div class="legal-links">
          <a href="#" class="legal-link">Política de Privacidad</a>
          <a href="#" class="legal-link">Términos de Servicio</a>
        </div>
      </div>
    </div>

    <!-- Decorative Element -->
    <div class="footer-decoration"></div>
  </footer>
</template>

<script setup>
// Footer component
</script>

<style scoped>
.footer {
  position: relative;
  background: var(--color-sand);
  padding: var(--space-4xl) 0 var(--space-xl);
  overflow: hidden;
}

.footer-container {
  max-width: var(--max-width);
  margin: 0 auto;
  padding: 0 var(--space-xl);
}

.footer-grid {
  display: grid;
  grid-template-columns: 1.5fr 1fr 1.2fr;
  gap: var(--space-4xl);
  margin-bottom: var(--space-3xl);
}

/* Brand */
.footer-brand {
  max-width: 380px;
}

.footer-logo {
  display: flex;
  flex-direction: column;
  text-decoration: none;
  margin-bottom: var(--space-lg);
}

.logo-main {
  font-family: var(--font-heading);
  font-size: var(--text-3xl);
  font-weight: 500;
  color: var(--color-charcoal);
  line-height: 1;
}

.logo-sub {
  font-family: var(--font-script);
  font-size: var(--text-xl);
  color: var(--color-terracotta);
}

.footer-description {
  font-size: var(--text-sm);
  color: var(--color-charcoal-light);
  line-height: 1.7;
  margin-bottom: var(--space-xl);
}

.footer-social {
  display: flex;
  gap: var(--space-md);
}

.social-link {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 44px;
  height: 44px;
  background: var(--color-cream);
  border-radius: var(--radius-full);
  color: var(--color-sage);
  transition: all var(--transition-fast);
}

.social-link:hover {
  background: var(--color-sage);
  color: var(--color-white);
  transform: translateY(-3px);
}

/* Navigation */
.footer-heading {
  font-family: var(--font-heading);
  font-size: var(--text-lg);
  font-weight: 500;
  color: var(--color-sage);
  margin-bottom: var(--space-lg);
  position: relative;
  display: inline-block;
}

.footer-heading::after {
  content: '';
  position: absolute;
  bottom: -6px;
  left: 0;
  width: 30px;
  height: 2px;
  background: var(--color-terracotta);
}

.footer-nav {
  display: flex;
  flex-direction: column;
  gap: var(--space-sm);
}

.footer-link {
  font-size: var(--text-base);
  color: var(--color-charcoal-light);
  transition: color var(--transition-fast), padding-left var(--transition-fast);
}

.footer-link:hover {
  color: var(--color-sage);
  padding-left: var(--space-sm);
}

/* Contact */
.contact-items {
  display: flex;
  flex-direction: column;
  gap: var(--space-md);
  margin-bottom: var(--space-xl);
}

.contact-item {
  display: flex;
  align-items: flex-start;
  gap: var(--space-sm);
  font-size: var(--text-sm);
  color: var(--color-charcoal-light);
}

.contact-item svg {
  color: var(--color-terracotta);
  flex-shrink: 0;
  margin-top: 2px;
}

.contact-item a {
  color: inherit;
  transition: color var(--transition-fast);
}

.contact-item a:hover {
  color: var(--color-sage);
}

.host-signature {
  display: flex;
  flex-direction: column;
  padding-left: var(--space-md);
  border-left: 2px solid var(--color-terracotta);
}

.host-label {
  font-size: var(--text-xs);
  text-transform: uppercase;
  letter-spacing: 0.1em;
  color: var(--color-charcoal-light);
  opacity: 0.7;
}

.host-name {
  font-family: var(--font-heading);
  font-size: var(--text-lg);
  font-weight: 500;
  color: var(--color-earth);
}

/* Footer Bottom */
.footer-bottom {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding-top: var(--space-xl);
  border-top: 1px solid rgba(0, 0, 0, 0.08);
}

.copyright {
  font-size: var(--text-sm);
  color: var(--color-charcoal-light);
}

.legal-links {
  display: flex;
  gap: var(--space-lg);
}

.legal-link {
  font-size: var(--text-sm);
  color: var(--color-charcoal-light);
  transition: color var(--transition-fast);
}

.legal-link:hover {
  color: var(--color-sage);
}

/* Decoration */
.footer-decoration {
  position: absolute;
  top: 0;
  right: 0;
  width: 40%;
  height: 100%;
  background: radial-gradient(circle at 80% 20%, rgba(107, 138, 114, 0.08), transparent 60%);
  pointer-events: none;
}

/* Responsive */
@media (max-width: 1024px) {
  .footer-grid {
    grid-template-columns: 1fr 1fr;
    gap: var(--space-3xl);
  }

  .footer-brand {
    grid-column: span 2;
    max-width: none;
  }
}

@media (max-width: 768px) {
  .footer {
    padding: var(--space-3xl) 0 var(--space-lg);
  }

  .footer-grid {
    grid-template-columns: 1fr;
    gap: var(--space-2xl);
  }

  .footer-brand {
    grid-column: auto;
  }

  .footer-bottom {
    flex-direction: column;
    gap: var(--space-md);
    text-align: center;
  }

  .legal-links {
    flex-direction: column;
    gap: var(--space-sm);
  }
}
</style>
