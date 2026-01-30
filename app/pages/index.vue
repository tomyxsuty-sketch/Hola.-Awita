<template>
  <div class="home-page">
    <!-- Hero Collage Section -->
    <HeroCollage 
      :images="{
        col1: '/images/hero/IMG-20260124-WA0127 (1).jpg',
        col2: '/images/hero/IMG-20260124-WA0116 (1).jpg',
        col3: '/images/hero/2.jpg',
        col4: '/images/hero/3.jpg'
      }"
    />

    <!-- Gallery Mosaic -->
    <GalleryMosaic 
      :items="[
        { image: '/images/gallery/1.jpg', title: 'Habitación Cálida', size: 'tall' },
        { image: '/images/gallery/2.jpg', title: 'Detalles Únicos', size: 'normal' },
        { image: '/images/gallery/3.jpg', title: 'Espacios Abiertos', size: 'normal' },
        { image: '/images/gallery/6.jpg', title: 'Exterior', size: 'wide' },
        { image: '/images/gallery/4.jpg', title: 'Decoración', size: 'normal' },
        { image: '/images/gallery/5.jpg', title: 'Confort', size: 'normal' },
        { image: '/images/gallery/7.jpg', title: 'Naturaleza', size: 'tall' },
        { image: '/images/gallery/8.jpg', title: 'Paisaje', size: 'normal' }
      ]"
    />

    <!-- Featured Cards with Background -->
    <FeaturedCards 
      backgroundImage="/images/gallery/6.jpg" 
      label="Desierto de Cafayate - Salta" 
      title="Valles Calchaquíes"
      :cards="[
        { image: '/images/adventure/1.jpeg', title: 'Quebrada de las Conchas', location: 'Salta, Argentina' },
        { image: '/images/adventure/2.jpeg', title: 'Viñedos del Valle', location: 'Cafayate, Salta' },
        { image: '/images/adventure/3.jpeg', title: 'Bodegas Artesanales', location: 'Ruta del Vino' },
        { image: '/images/adventure/4.jpeg', title: 'Cerros Colorados', location: 'Norte Argentino' }
      ]"
    /> 

    <!-- Travel Grid -->
    <TravelGrid 
      :items="[
        { type: 'image', image: '/images/adventure/5.jpeg', title: 'Explora', tag: 'get to', subtitle: 'travel times' },
        { type: 'image', image: '/images/gallery/7.jpg', title: 'Cafayate', tag: 'Valles Calchaquíes', subtitle: '' },
        { type: 'image', image: '/images/gallery/8.jpg', title: 'No molestar', tag: 'relax', subtitle: '' },
        { type: 'text', title: 'Viajes de ensueño', tag: 'más de 18 años', description: 'en turismo', variant: 'light' },
        { type: 'image', image: '/images/adventure/6.jpeg', title: 'Nueva Experiencia', tag: 'vinos', subtitle: 'paisajes del norte' },
        { type: 'image', image: '/images/about/WhatsApp Image 2026-01-19 at 12.05.47.jpeg', title: 'Awita', tag: 'un lugar perdido', subtitle: '' },
        { type: 'image', image: '/images/gallery/1.jpg', title: '3 suites', tag: 'exclusivo', subtitle: 'que te enamorarán' },
        { type: 'text', title: '¿A dónde volar este otoño?', description: '', variant: 'dark' },
        { type: 'image', image: '/images/adventure/7.jpeg', title: 'Viaje a Salta', tag: '2026', subtitle: 'viaje en el tiempo' }
      ]"
    /> 

    <!-- About Section -->
    <AboutSection 
      mainImage="/images/about/WhatsApp Image 2026-01-19 at 12.05.49.jpeg"
      secondaryImage="/images/gallery/4.jpg"
    /> 

    <!-- Story Cards -->
    <StoryCards 
      :cards="[
        { image: '/images/adventure/8.jpeg', title: 'Nueva Aventura', tag: 'New Adventure', description: 'Descubre paisajes inexplorados', imageShape: 'shape-organic', hasLine: true },
        { image: '/images/about/WhatsApp Image 2026-01-19 at 12.05.47.jpeg', title: 'Mi Destino', tag: 'We Top', description: 'Un retiro personal', imageShape: 'shape-rectangle', hasLine: false },
        { image: '/images/gallery/2.jpg', title: 'Viaja a Cualquier Lugar', tag: 'Travel Anywhere', description: '', imageShape: 'shape-rectangle', hasLine: true },
        { image: '/images/gallery/3.jpg', title: 'Viaja a Cualquier Lugar', tag: 'Travel Anywhere', description: 'Momentos que perduran', imageShape: 'shape-organic', hasLine: false },
        { image: '/images/adventure/9.jpeg', title: 'A donde vayas, ve con todo el corazón', tag: 'Wherever you go,', description: '', imageShape: 'shape-duo', hasLine: true },
        { image: '/images/gallery/5.jpg', title: 'Cafayate', tag: 'Salta', description: 'Colores de la tierra', imageShape: 'shape-rectangle', hasLine: false },
        { image: '/images/adventure/10.jpeg', title: 'Explora tu Mundo', tag: 'Explore your World', description: '', imageShape: 'shape-organic', hasLine: true },
        { image: '/images/gallery/6.jpg', title: 'Historia de Viaje', tag: 'Travel Story', description: 'Crea recuerdos', imageShape: 'shape-rectangle', hasLine: false },
        { image: '/images/adventure/11.jpeg', title: 'Nueva Aventura', tag: 'New Adventure', description: 'Tu próximo destino', imageShape: 'shape-rectangle-tall', hasLine: true }
      ]"
    /> 

    <!-- CTA Section -->
    <CtaSection 
      image="/images/hero/IMG-20260124-WA0127 (1).jpg"
      label="Tu retiro te espera" 
      title="Reserva tu Experiencia"
      description="Suites limitadas disponibles para la próxima temporada. Reconéctate con la tierra y el agua de Cafayate."
      :benefits="['Desayuno orgánico incluido', 'Experiencias personalizadas', 'Vista a los viñedos']"
      ctaText="Asegurar mis Fechas"
    />
  </div>
</template>

<script setup>
// SEO Meta
useSeoMeta({
  title: 'Awita Cafayate - Donde la Tierra Susurra y el Agua Fluye',
  ogTitle: 'Awita Cafayate',
  description: 'Un santuario íntimo conectado con el alma del paisaje en Cafayate, Salta, Argentina. Respira el silencio, siente la conexión con la naturaleza.',
  ogDescription: 'Respira el silencio de Cafayate. Un santuario íntimo conectado con el alma del paisaje.',
  ogImage: '/og-image.jpg',
})
</script>

<style scoped>
.home-page {
  overflow-x: hidden;
}
</style>
