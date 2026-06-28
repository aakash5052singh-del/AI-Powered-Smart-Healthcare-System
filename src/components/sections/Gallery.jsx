import { useState } from 'react'
import SectionHeading from '../ui/SectionHeading'
import Lightbox from '../ui/Lightbox'
import { StaggerContainer, StaggerItem } from '../ui/FadeIn'
import { galleryImages } from '../../data/content'

export default function Gallery() {
  const [lightbox, setLightbox] = useState(null)

  return (
    <section className="section-padding border-t border-border">
      <div className="container-wide">
        <SectionHeading
          eyebrow="Gallery"
          title="Visual showcase"
          subtitle="Illustrations representing AI's role across healthcare domains."
        />

        <StaggerContainer className="columns-2 gap-4 md:columns-3 lg:columns-4">
          {galleryImages.map((img) => (
            <StaggerItem key={img.src} className="mb-4 break-inside-avoid">
              <button
                type="button"
                className="group w-full overflow-hidden rounded-xl border border-border transition-[border-color] duration-200 hover:border-border-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
                onClick={() => setLightbox(img)}
                aria-label={`View ${img.alt}`}
              >
                <img
                  src={img.src}
                  alt={img.alt}
                  className="w-full object-cover transition-opacity duration-300 group-hover:opacity-90"
                  loading="lazy"
                />
              </button>
            </StaggerItem>
          ))}
        </StaggerContainer>

        <Lightbox
          image={lightbox?.src}
          alt={lightbox?.alt}
          isOpen={!!lightbox}
          onClose={() => setLightbox(null)}
        />
      </div>
    </section>
  )
}
