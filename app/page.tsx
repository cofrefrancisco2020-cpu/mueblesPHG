"use client";

import { FormEvent, useEffect, useMemo, useState } from "react";

const whatsapp = "https://wa.me/56993380592";

const categories = [
  { name: "Cocinas", note: "Diseñadas para tu espacio", image: "/assets/cocina-madera-en-l-profesional.webp", filter: "Cocinas" },
  { name: "Tapicería", note: "Confort hecho a tu medida", image: "/assets/seccional-gris-chaise-profesional.webp", filter: "Tapicería" },
  { name: "Dormitorios", note: "Orden en madera sólida", image: "/assets/closet-madera-cerrado-profesional.webp", filter: "Dormitorios" },
  { name: "Comedores", note: "El centro de la casa", image: "/assets/comedor-madera-clasico-profesional.webp", filter: "Comedores" },
  { name: "Baños", note: "Vanitorios con carácter", image: "/assets/vanitorio-lavamanos-profesional.webp", filter: "Baños" },
];

const gallery = [
  { title: "Seccional chaise gris", category: "Tapicería", image: "/assets/seccional-gris-chaise-profesional.webp", alt: "Sofá seccional gris con chaise longue y cuatro cojines" },
  { title: "Sofá con poufs coordinados", category: "Tapicería", image: "/assets/sofa-beige-poufs-mejorado-ia.webp", alt: "Sofá beige con tres cojines y dos poufs florales" },
  { title: "Living en cuero café", category: "Tapicería", image: "/assets/living-cuero-cafe-profesional.webp", alt: "Juego de living café con sofá y dos sillones" },
  { title: "Seccional con cojines florales", category: "Tapicería", image: "/assets/seccional-gris-floral-profesional.webp", alt: "Sofá seccional gris con cinco cojines de flores moradas" },
  { title: "Cocina en L", category: "Cocinas", image: "/assets/cocina-madera-en-l-profesional.webp", alt: "Cocina en L de madera clara con puertas y cajones" },
  { title: "Cocina en madera oscura", category: "Cocinas", image: "/assets/cocina-madera-oscura-profesional.webp", alt: "Muebles de cocina de madera oscura con cubierta negra" },
  { title: "Mueble de cocina con alacena", category: "Cocinas", image: "/assets/mueble-cocina-alacena-profesional.webp", alt: "Alacena de cocina de madera con mueble inferior" },
  { title: "Isla con encimera", category: "Cocinas", image: "/assets/isla-cocina-encimera-profesional.webp", alt: "Isla de cocina de madera con encimera a gas" },
  { title: "Clóset de cuatro puertas", category: "Dormitorios", image: "/assets/closet-madera-cerrado-profesional.webp", alt: "Clóset alto de madera con cuatro puertas y cuatro cajones" },
  { title: "Clóset con interior organizado", category: "Dormitorios", image: "/assets/closet-madera-interior-profesional.webp", alt: "Interior de clóset de madera con repisas y espacio para colgar" },
  { title: "Cómoda rústica", category: "Dormitorios", image: "/assets/comoda-rustica-ocho-cajones-profesional.webp", alt: "Cómoda rústica ancha con ocho cajones" },
  { title: "Cómoda clásica", category: "Dormitorios", image: "/assets/comoda-cinco-cajones-profesional.webp", alt: "Cómoda de madera con cinco cajones y tiradores clásicos" },
  { title: "Comedor de madera sólida", category: "Comedores", image: "/assets/comedor-madera-clasico-profesional.webp", alt: "Mesa de comedor de madera con seis sillas" },
  { title: "Comedor blanco", category: "Comedores", image: "/assets/comedor-blanco-seis-sillas-profesional.webp", alt: "Mesa de comedor blanca con seis sillas de respaldo alto" },
  { title: "Aparador de madera", category: "Comedores", image: "/assets/rack-aparador-madera-profesional.webp", alt: "Aparador de madera con puertas laterales y espacio central" },
  { title: "Vanitorio con lavamanos", category: "Baños", image: "/assets/vanitorio-lavamanos-profesional.webp", alt: "Vanitorio blanco con cubierta de madera y lavamanos sobrepuesto" },
];

const filters = ["Todos", "Cocinas", "Tapicería", "Dormitorios", "Comedores", "Baños"];

export default function Home() {
  const [filter, setFilter] = useState("Todos");
  const [menuOpen, setMenuOpen] = useState(false);
  const [selected, setSelected] = useState<(typeof gallery)[number] | null>(null);

  const visible = useMemo(
    () => filter === "Todos" ? gallery : gallery.filter((item) => item.category === filter),
    [filter],
  );

  useEffect(() => {
    const elements = document.querySelectorAll<HTMLElement>("[data-reveal]");
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.14 });
    elements.forEach((element) => observer.observe(element));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    document.body.style.overflow = selected ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [selected]);

  function chooseCategory(next: string) {
    setFilter(next);
    document.querySelector("#galeria")?.scrollIntoView({ behavior: "smooth" });
  }

  function sendQuote(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const interest = String(data.get("interes") || "un mueble");
    const message = String(data.get("mensaje") || "").trim();
    const text = `Hola Muebles PHG, quiero cotizar ${interest}.${message ? ` Mi idea: ${message}` : ""}`;
    window.open(`${whatsapp}?text=${encodeURIComponent(text)}`, "_blank", "noopener,noreferrer");
  }

  const structuredData = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "FurnitureStore",
        name: "Muebles PHG",
        description: "Fabricación de muebles de madera sólida, cocinas, clósets, comedores y tapicería en Puerto Montt.",
        telephone: "+56993380592",
        email: "mueblesphg@gmail.com",
        address: {
          "@type": "PostalAddress",
          streetAddress: "Chorrillos 1143",
          addressLocality: "Puerto Montt",
          addressRegion: "Los Lagos",
          postalCode: "5503407",
          addressCountry: "CL",
        },
        sameAs: ["https://web.facebook.com/MueblesPGH"],
      },
      {
        "@type": "FAQPage",
        mainEntity: [
          { "@type": "Question", name: "¿Fabrican muebles a medida?", acceptedAnswer: { "@type": "Answer", text: "Sí. La propuesta se conversa y cotiza según el espacio, el tipo de mueble y las terminaciones requeridas." } },
          { "@type": "Question", name: "¿Dónde está Muebles PHG?", acceptedAnswer: { "@type": "Answer", text: "La tienda está en Chorrillos 1143, Puerto Montt, Región de Los Lagos." } },
          { "@type": "Question", name: "¿Cómo solicito una cotización?", acceptedAnswer: { "@type": "Answer", text: "Puedes enviar tu idea, medidas de referencia y fotografías del espacio directamente por WhatsApp al +56 9 9338 0592." } },
        ],
      },
    ],
  };

  return (
    <main>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }} />

      <header className="site-header">
        <a className="brand" href="#inicio" aria-label="Muebles PHG, inicio">
          <span className="brand-mark" aria-hidden="true">PHG</span>
          <span><b>Muebles PHG</b><small>Madera sólida & tapicería</small></span>
        </a>
        <nav className={menuOpen ? "is-open" : ""} aria-label="Navegación principal">
          <a href="#colecciones" onClick={() => setMenuOpen(false)}>Muebles</a>
          <a href="#trabajo" onClick={() => setMenuOpen(false)}>Nuestro trabajo</a>
          <a href="#ubicacion" onClick={() => setMenuOpen(false)}>Tienda</a>
          <a href="#contacto" onClick={() => setMenuOpen(false)}>Contacto</a>
        </nav>
        <a className="header-cta" href={`${whatsapp}?text=Hola%20Muebles%20PHG%2C%20quiero%20cotizar%20un%20mueble`} target="_blank" rel="noreferrer">Cotizar por WhatsApp</a>
        <button className="menu-toggle" type="button" aria-label="Abrir menú" aria-expanded={menuOpen} onClick={() => setMenuOpen((open) => !open)}>
          <span /><span />
        </button>
      </header>

      <section className="hero" id="inicio">
        <img src="/assets/seccional-gris-chaise-profesional.webp" alt="Sofá seccional gris con chaise longue fabricado por Muebles PHG" />
        <div className="hero-shade" />
        <div className="hero-content">
          <p className="eyebrow">Hecho en Puerto Montt</p>
          <h1>Muebles con oficio.<br /><em>Espacios con historia.</em></h1>
          <p>Diseñamos y fabricamos muebles de madera sólida y tapicería para acompañar la vida real de tu hogar.</p>
          <div className="hero-actions">
            <a className="button primary" href={`${whatsapp}?text=Hola%20Muebles%20PHG%2C%20quiero%20cotizar%20un%20mueble`} target="_blank" rel="noreferrer">Conversemos tu proyecto <span aria-hidden="true">↗</span></a>
            <a className="button secondary" href="#colecciones">Ver trabajos</a>
          </div>
          <div className="hero-trust"><span>Madera sólida</span><span>Fabricación local</span><span>Diseños a medida</span></div>
        </div>
        <a className="scroll-cue" href="#colecciones" aria-label="Bajar a las colecciones"><span>Explorar</span><i aria-hidden="true">↓</i></a>
      </section>

      <section className="proof-strip" aria-label="Datos de confianza">
        <div><strong>1,2 mil</strong><span>seguidores en Facebook</span></div>
        <div><strong>100%</strong><span>fabricación local</span></div>
        <div><strong>5 líneas</strong><span>para cada espacio</span></div>
        <a href="https://maps.google.com/?q=Chorrillos+1143,+Puerto+Montt,+Chile" target="_blank" rel="noreferrer"><strong>Puerto Montt</strong><span>Chorrillos 1143 ↗</span></a>
      </section>

      <section className="section collections" id="colecciones">
        <div className="section-heading" data-reveal>
          <div><p className="eyebrow dark">Muebles para vivirlos</p><h2>Una casa auténtica<br />se construye <em>pieza a pieza.</em></h2></div>
          <p>Desde una cocina completa hasta el sofá donde se reúne la familia. Trabajamos madera sólida, soluciones de guardado y tapicería con carácter.</p>
        </div>
        <div className="category-grid">
          {categories.map((category, index) => (
            <button className="category-card" key={category.name} type="button" onClick={() => chooseCategory(category.filter)} data-reveal style={{ "--delay": `${index * 70}ms` } as React.CSSProperties}>
              <img src={category.image} alt="" />
              <span className="category-wash" />
              <span className="category-copy"><small>0{index + 1}</small><b>{category.name}</b><i>{category.note}</i></span>
              <span className="category-arrow" aria-hidden="true">↗</span>
            </button>
          ))}
        </div>
      </section>

      <section className="story" id="trabajo">
        <div className="story-images" data-reveal>
          <img className="story-main" src="/assets/comedor-madera-clasico-profesional.webp" alt="Comedor de madera sólida fabricado por Muebles PHG" />
          <img className="story-detail" src="/assets/comoda-cinco-cajones-profesional.webp" alt="Detalle de vetas y tiradores en cajones de madera" />
          <span className="story-stamp">Madera<br /><b>sólida</b><br />Puerto Montt</span>
        </div>
        <div className="story-copy" data-reveal>
          <p className="eyebrow dark">Nuestro oficio</p>
          <h2>La veta no se repite.<br /><em>Tu mueble tampoco.</em></h2>
          <p>En Muebles PHG cada pieza nace para resolver una necesidad concreta: guardar mejor, reunir a la familia, aprovechar un rincón o renovar un ambiente. La madera entrega calidez; el oficio le da permanencia.</p>
          <ul>
            <li><b>Diseño funcional</b><span>Pensado desde el uso cotidiano y el espacio disponible.</span></li>
            <li><b>Materialidad honesta</b><span>Madera visible, terminaciones cálidas y estructura sólida.</span></li>
            <li><b>Atención directa</b><span>Conversa tu idea con el equipo que la llevará a la realidad.</span></li>
          </ul>
          <a className="text-link" href={`${whatsapp}?text=Hola%20Muebles%20PHG%2C%20tengo%20una%20idea%20para%20un%20mueble%20a%20medida`} target="_blank" rel="noreferrer">Cuéntanos tu idea <span>↗</span></a>
        </div>
      </section>

      <section className="section gallery-section" id="galeria">
        <div className="section-heading compact" data-reveal>
          <div><p className="eyebrow dark">Trabajos reales</p><h2>Hechos para casas<br /><em>de verdad.</em></h2></div>
          <p>Una selección de muebles fabricados y trabajos de tapicería realizados por Muebles PHG.</p>
        </div>
        <div className="filters" role="group" aria-label="Filtrar trabajos">
          {filters.map((item) => <button key={item} className={filter === item ? "active" : ""} type="button" onClick={() => setFilter(item)}>{item}</button>)}
        </div>
        <div className="gallery-grid" aria-live="polite">
          {visible.map((item, index) => (
            <article className={`gallery-card ${index % 5 === 0 ? "wide" : ""}`} key={item.title} data-reveal style={{ "--delay": `${Math.min(index, 5) * 60}ms` } as React.CSSProperties}>
              <button type="button" onClick={() => setSelected(item)} aria-label={`Ampliar ${item.title}`}><img src={item.image} alt={item.alt} loading="lazy" /></button>
              <div><span>{item.category}</span><h3>{item.title}</h3><a href={`${whatsapp}?text=${encodeURIComponent(`Hola Muebles PHG, me interesa un trabajo como: ${item.title}`)}`} target="_blank" rel="noreferrer">Cotizar similar ↗</a></div>
            </article>
          ))}
        </div>
      </section>

      <section className="feature-sofa">
        <div className="feature-image" data-reveal><img src="/assets/sofa-beige-poufs-mejorado-ia.webp" alt="Sofá beige con cojines y dos poufs coordinados" loading="lazy" /><span>Trabajo real · Tapicería coordinada</span></div>
        <div className="feature-copy" data-reveal>
          <p className="eyebrow light">Tapicería & confort</p>
          <h2>Donde termina el día,<br /><em>empieza el descanso.</em></h2>
          <p>Sofás, seccionales, sillones y poufs combinan estructura, comodidad y telas que aportan identidad al living.</p>
          <div className="detail-points"><span><b>01</b>Configuraciones para tu espacio</span><span><b>02</b>Telas y tonos coordinados</span><span><b>03</b>Atención directa por WhatsApp</span></div>
          <a className="button primary" href={`${whatsapp}?text=Hola%20Muebles%20PHG%2C%20quiero%20cotizar%20un%20sof%C3%A1%20o%20seccional`} target="_blank" rel="noreferrer">Cotizar tapicería ↗</a>
        </div>
      </section>

      <section className="section process">
        <div className="section-heading compact" data-reveal>
          <div><p className="eyebrow dark">De la idea al hogar</p><h2>Un proceso simple,<br /><em>bien conversado.</em></h2></div>
          <p>Para cotizar, envíanos una referencia y las medidas aproximadas. Confirmaremos detalles y posibilidades directamente contigo.</p>
        </div>
        <ol className="process-grid">
          <li data-reveal><b>01</b><h3>Conversemos</h3><p>Cuéntanos qué necesitas y comparte fotos del espacio.</p></li>
          <li data-reveal><b>02</b><h3>Definimos</h3><p>Revisamos medidas, distribución, materialidad y terminaciones.</p></li>
          <li data-reveal><b>03</b><h3>Fabricamos</h3><p>El proyecto toma forma en manos de nuestro equipo local.</p></li>
          <li data-reveal><b>04</b><h3>Coordinamos</h3><p>Confirmamos contigo los detalles para recibir tu mueble.</p></li>
        </ol>
      </section>

      <section className="store" id="ubicacion">
        <div className="store-photo" data-reveal><img src="/assets/fachada-muebles-phg.png" alt="Fachada real de Muebles PHG en Chorrillos 1143, Puerto Montt" loading="lazy" /><span className="photo-caption">Nuestra tienda · Chorrillos 1143</span></div>
        <div className="store-copy" data-reveal>
          <p className="eyebrow light">Ven a conocernos</p>
          <h2>Madera sólida<br />en el corazón de <em>Puerto Montt.</em></h2>
          <p>Visítanos para conocer terminaciones, ver trabajos reales y conversar tu próximo proyecto.</p>
          <address><span>Dirección</span><b>Chorrillos 1143<br />Puerto Montt, Chile</b><span>Contacto</span><a href="tel:+56993380592">+56 9 9338 0592</a><a href="mailto:mueblesphg@gmail.com">mueblesphg@gmail.com</a></address>
          <div className="store-actions"><a className="button primary" href="https://maps.google.com/?q=Chorrillos+1143,+Puerto+Montt,+Chile" target="_blank" rel="noreferrer">Cómo llegar ↗</a><a className="button secondary" href="https://web.facebook.com/MueblesPGH" target="_blank" rel="noreferrer">Ver Facebook</a></div>
        </div>
      </section>

      <section className="map-wrap" aria-label="Mapa de Muebles PHG">
        <iframe title="Mapa de Chorrillos 1143, Puerto Montt" src="https://www.google.com/maps?q=Chorrillos%201143%2C%20Puerto%20Montt%2C%20Chile&output=embed" loading="lazy" referrerPolicy="no-referrer-when-downgrade" />
      </section>

      <section className="contact" id="contacto">
        <div className="contact-intro" data-reveal>
          <p className="eyebrow dark">Hagamos algo duradero</p>
          <h2>¿Tienes un espacio<br />esperando <em>su mueble?</em></h2>
          <p>Envíanos tu idea. Este formulario prepara el mensaje y abre WhatsApp para que puedas adjuntar medidas y fotografías.</p>
          <div className="contact-direct"><span>WhatsApp</span><a href="tel:+56993380592">+56 9 9338 0592</a><span>Correo</span><a href="mailto:mueblesphg@gmail.com">mueblesphg@gmail.com</a></div>
        </div>
        <form onSubmit={sendQuote} data-reveal>
          <label>¿Qué te interesa?<select name="interes" defaultValue="un mueble a medida"><option>un mueble a medida</option><option>una cocina</option><option>un clóset o cómoda</option><option>un comedor</option><option>un sofá o trabajo de tapicería</option><option>un vanitorio</option></select></label>
          <label>Cuéntanos brevemente tu idea<textarea name="mensaje" rows={4} placeholder="Ej.: necesito un clóset para un muro de 2,40 m…" /></label>
          <button className="button primary" type="submit">Continuar por WhatsApp ↗</button>
          <small>La cotización final y los detalles se confirman directamente con Muebles PHG.</small>
        </form>
      </section>

      <section className="section faq">
        <div><p className="eyebrow dark">Preguntas frecuentes</p><h2>Antes de<br /><em>comenzar.</em></h2></div>
        <div className="faq-list">
          <details><summary>¿Fabrican muebles a medida?<span>+</span></summary><p>Sí. La propuesta se conversa y cotiza según el espacio, el tipo de mueble y las terminaciones que necesitas.</p></details>
          <details><summary>¿Qué información envío para cotizar?<span>+</span></summary><p>Idealmente envía medidas aproximadas, fotografías del lugar y una referencia del estilo o uso que buscas.</p></details>
          <details><summary>¿Dónde puedo ver muebles reales?<span>+</span></summary><p>Estamos en Chorrillos 1143, Puerto Montt. Puedes escribir antes por WhatsApp para coordinar tu visita.</p></details>
          <details><summary>¿Tienen precios publicados?<span>+</span></summary><p>Cada proyecto puede variar por medidas, materialidad y terminaciones, por eso el valor se confirma mediante una cotización directa.</p></details>
        </div>
      </section>

      <footer>
        <div className="footer-brand"><span className="brand-mark">PHG</span><div><b>Muebles PHG</b><p>Madera sólida, cocinas, clósets, comedores y tapicería en Puerto Montt.</p></div></div>
        <div><span>Visítanos</span><p>Chorrillos 1143<br />Puerto Montt, Chile</p></div>
        <div><span>Conversemos</span><a href="tel:+56993380592">+56 9 9338 0592</a><a href="mailto:mueblesphg@gmail.com">mueblesphg@gmail.com</a></div>
        <div><span>Síguenos</span><a href="https://web.facebook.com/MueblesPGH" target="_blank" rel="noreferrer">Facebook ↗</a></div>
        <small>© 2026 Muebles PHG. Sitio informativo.</small>
      </footer>

      <a className="floating-whatsapp" href={`${whatsapp}?text=Hola%20Muebles%20PHG%2C%20quiero%20cotizar`} target="_blank" rel="noreferrer" aria-label="Cotizar por WhatsApp"><span>WhatsApp</span><b aria-hidden="true">↗</b></a>

      {selected && (
        <div
          className="lightbox"
          role="dialog"
          aria-modal="true"
          aria-label={selected.title}
        >
          <button className="lightbox-backdrop" type="button" aria-label="Cerrar imagen" onClick={() => setSelected(null)} />
          <button className="lightbox-close" type="button" aria-label="Cerrar imagen" onClick={() => setSelected(null)}>×</button>
          <figure>
            <img src={selected.image} alt={selected.alt} />
            <figcaption>
              <span>{selected.category}</span>
              <b>{selected.title}</b>
              <a href={`${whatsapp}?text=${encodeURIComponent(`Hola Muebles PHG, me interesa un trabajo como: ${selected.title}`)}`} target="_blank" rel="noreferrer">Cotizar similar ↗</a>
            </figcaption>
          </figure>
        </div>
      )}
    </main>
  );
}
