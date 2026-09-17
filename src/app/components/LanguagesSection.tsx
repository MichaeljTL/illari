'use client';

import React, { useEffect, useRef, useState } from 'react';

const cultures = [
  {
    id: 'cultura-quechua',
    name: 'Cultura Quechua',
    region: 'Andes del Sur',
    emoji: '🏔️',
    color: 'border-amber-300 bg-amber-50',
    tagColor: 'bg-amber-100 text-amber-700',
    highlights: [
      { icon: '🎭', label: 'Tradiciones', text: 'El Inti Raymi (Fiesta del Sol) se celebra cada 24 de junio en Cusco con más de 100,000 espectadores. Es el segundo espectáculo teatral más grande del mundo.' },
      { icon: '🍽️', label: 'Gastronomía', text: 'La papa, el maíz (sara) y la quinua son la base de la cocina andina. El chuño — papa deshidratada por congelación — es una técnica de conservación de 2,000 años.' },
      { icon: '🎨', label: 'Arte textil', text: 'Los tejidos andinos (awana) son un arte milenario. Cada color y patrón comunica la región, el ayllu y la cosmovisión del tejedor.' },
      { icon: '🏛️', label: 'Historia', text: 'El Tawantinsuyu (Imperio Inca) fue el mayor imperio precolombino de América, con más de 12 millones de habitantes y 4,000 km de extensión.' },
    ],
  },
  {
    id: 'cultura-aimara',
    name: 'Cultura Aimara',
    region: 'Altiplano Andino',
    emoji: '🌊',
    color: 'border-blue-300 bg-blue-50',
    tagColor: 'bg-blue-100 text-blue-700',
    highlights: [
      { icon: '🎭', label: 'Tradiciones', text: 'La Fiesta de la Candelaria en Puno es declarada Patrimonio Inmaterial de la Humanidad. Reúne más de 200 danzas y 40,000 bailarines en el altiplano.' },
      { icon: '🍽️', label: 'Gastronomía', text: 'El chuño, la tunta (papa blanca deshidratada), el charki (carne seca de llama) y el api (bebida de maíz morado) son pilares de la cocina aimara.' },
      { icon: '🎨', label: 'Arte y tejido', text: 'Los tejidos aimaras del Lago Titicaca son reconocidos mundialmente. La isla de Taquile, habitada por aimaras, tiene tejidos declarados Patrimonio de la Humanidad por la UNESCO.' },
      { icon: '🏛️', label: 'Historia', text: 'La cultura Tiwanaku (100-1200 d.C.) fue la civilización aimara más importante, con una ciudad de 20,000 habitantes a 3,850 metros de altitud en Bolivia.' },
    ],
  },
  {
    id: 'cultura-shipibo',
    name: 'Cultura Shipibo-Konibo',
    region: 'Amazonía Peruana',
    emoji: '🌿',
    color: 'border-emerald-300 bg-emerald-50',
    tagColor: 'bg-emerald-100 text-emerald-700',
    highlights: [
      { icon: '🎭', label: 'Tradiciones', text: 'El Tsimiki es el festival fluvial donde la comunidad honra al río Ucayali. Las mujeres pintan diseños kené en sus cuerpos y telas, y los hombres cantan icaros sagrados.' },
      { icon: '🍽️', label: 'Gastronomía', text: 'La yuca (ewa), el plátano (paka), el pescado del Ucayali y el masato (bebida fermentada de yuca) son la base de la dieta Shipibo. Existen más de 100 variedades de yuca cultivadas.' },
      { icon: '🎨', label: 'Arte kené', text: 'Los diseños kené son patrones geométricos sagrados que las mujeres Shipibo crean en telas, cerámica y el cuerpo. Representan la visión del cosmos y son reconocidos como arte contemporáneo indígena a nivel mundial.' },
      { icon: '🏛️', label: 'Historia', text: 'Los Shipibo-Konibo habitan el río Ucayali desde hace más de 3,000 años. Su tradición chamánica con el nishi (ayahuasca) y los icaros es una de las más antiguas y respetadas de la Amazonía.' },
    ],
  },
  {
    id: 'cultura-andina',
    name: 'Cosmovisión Andina',
    region: 'Andes y Amazonía',
    emoji: '☀️',
    color: 'border-violet-300 bg-violet-50',
    tagColor: 'bg-violet-100 text-violet-700',
    highlights: [
      { icon: '🌍', label: 'Pachamama', text: 'La Madre Tierra (Pachamama) es la deidad central de los pueblos andinos. El "pago a la tierra" — ofrenda de gratitud — se practica en comunidades de toda la región andina.' },
      { icon: '🦙', label: 'Fauna sagrada', text: 'La llama y la alpaca fueron esenciales para el Imperio Inca: su lana, carne y estiércol sostenían la economía. El cóndor es el mensajero entre el mundo humano y el mundo de los Apus.' },
      { icon: '🌱', label: 'Sumaq Kawsay', text: '"Buen Vivir" (Sumaq Kawsay en quechua, Jakon Nete en Shipibo) es la filosofía andina de vivir en armonía con la naturaleza, la comunidad y el cosmos — un modelo alternativo al desarrollo occidental.' },
      { icon: '🎵', label: 'Música', text: 'La quena, el charango, el bombo y la zampoña son instrumentos andinos milenarios. La música andina fue declarada Patrimonio Cultural Inmaterial por la UNESCO.' },
    ],
  },
];

export default function LanguagesSection() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const [activeCulture, setActiveCulture] = useState(cultures?.[0]?.id);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) entry.target.classList.add('visible');
        });
      },
      { threshold: 0.1 }
    );
    const elements = sectionRef?.current?.querySelectorAll('.section-fade-in');
    elements?.forEach((el) => observer?.observe(el));
    return () => observer?.disconnect();
  }, []);

  const active = cultures?.find(c => c?.id === activeCulture) ?? cultures?.[0];

  return (
    <section ref={sectionRef} id="cultura" className="py-20 lg:py-28 bg-cream-dark/40">
      <div className="max-w-screen-2xl mx-auto px-6 lg:px-10 xl:px-16">
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-12 section-fade-in">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 border border-primary/20 mb-4">
            <span className="text-sm font-600 text-primary">Culturas originarias</span>
          </div>
          <h2 className="section-title text-foreground mb-3">Tradiciones, arte e historia viva</h2>
          <p className="text-base text-muted-foreground leading-relaxed">
            Aprender una lengua es entrar a una cultura. Descubre las tradiciones, gastronomía, arte e historia de los pueblos que hablan quechua, aimara y shipibo-konibo.
          </p>
        </div>

        {/* Culture tabs */}
        <div className="flex gap-3 flex-wrap justify-center mb-8 section-fade-in">
          {cultures?.map(c => (
            <button
              key={c?.id}
              onClick={() => setActiveCulture(c?.id)}
              className={`flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-700 border-2 transition-all duration-200 ${
                activeCulture === c?.id
                  ? 'bg-primary text-primary-foreground border-primary shadow-btn'
                  : 'bg-card border-border text-muted-foreground hover:border-primary/50 hover:bg-primary/5'
              }`}
            >
              <span>{c?.emoji}</span>
              {c?.name}
            </button>
          ))}
        </div>

        {/* Active culture content */}
        <div className="section-fade-in">
          <div className={`rounded-3xl border-2 ${active?.color} p-6 lg:p-8`}>
            {/* Culture header */}
            <div className="flex items-center gap-3 mb-6">
              <span className="text-4xl">{active?.emoji}</span>
              <div>
                <h3 className="text-2xl font-800 text-foreground">{active?.name}</h3>
                <span className={`text-xs font-600 px-2.5 py-1 rounded-full ${active?.tagColor}`}>{active?.region}</span>
              </div>
            </div>

            {/* Highlights grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {active?.highlights?.map((h, i) => (
                <div key={`highlight-${i}`} className="bg-white/70 rounded-2xl p-5 border border-white/80 flex flex-col gap-2">
                  <div className="flex items-center gap-2">
                    <span className="text-2xl">{h?.icon}</span>
                    <span className={`text-xs font-700 px-2.5 py-1 rounded-full ${active?.tagColor}`}>{h?.label}</span>
                  </div>
                  <p className="text-sm text-foreground leading-relaxed">{h?.text}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}