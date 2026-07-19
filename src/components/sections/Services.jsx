import React from "react";
import {
  Cake,
  Baby,
  Heart,
  GlassWater,
  Palette,
  Music,
  CalendarCheck,
  Wine,
} from "lucide-react";

const services = [
  {
    title: "Birthday Events",
    description:
      "Luxury themes, immersive decorations, and world-class entertainment for all ages.",
    icon: Cake,
  },
  {
    title: "Baby Showers",
    description:
      "Beautiful, whimsical setups and memorable experiences for the parents-to-be.",
    icon: Baby,
  },
  {
    title: "Anniversary Celebrations",
    description:
      "Romantic and elegant celebrations that honor your unique journey together.",
    icon: Heart,
  },
  {
    title: "Private Parties",
    description:
      "Exclusive and high-energy party experiences tailored to your guest list.",
    icon: Wine,
  },
  {
    title: "Luxury Decorations",
    description:
      "Custom premium event styling with floral artistry and bespoke installations.",
    icon: Palette,
  },
  {
    title: "Bar & Hookah Setup",
    description:
      "Complete party atmosphere solutions with premium service and aesthetics.",
    icon: GlassWater,
  },
  {
    title: "Entertainment",
    description:
      "Curation of music, live performers, and engaging interactive experiences.",
    icon: Music,
  },
  {
    title: "Event Management",
    description:
      "End-to-end planning, designing, and flawless execution of your vision.",
    icon: CalendarCheck,
  },
];

const Services = () => {
  return (
    <section className="relative py-24 bg-black overflow-hidden" id="services">

      <div className="
        absolute
        top-1/2
        left-1/2
        -translate-x-1/2
        -translate-y-1/2
        w-[800px]
        h-[800px]
        bg-amber-900/10
        rounded-full
        blur-[150px]
        pointer-events-none
      "/>

      <div className="
        max-w-screen-2xl
        mx-auto
        px-6
        md:px-12
        mb-20
        text-center
      ">

        <span className="
          text-amber-500
          uppercase
          tracking-[0.4em]
          text-sm
          font-semibold
          mb-4
          block
        ">
          Our Specialities
        </span>


        <h2 className="
          text-4xl
          md:text-6xl
          font-serif
          text-white
        ">
          The{" "}

          <span className="
            italic
            text-transparent
            bg-clip-text
            bg-gradient-to-r
            from-yellow-300
            via-yellow-500
            to-yellow-700
          ">
            Services
          </span>

          {" "}We Offer
        </h2>
      </div>

      <div className="
        max-w-screen-2xl
        mx-auto
        px-6
        md:px-12
        grid
        grid-cols-1
        md:grid-cols-2
        lg:grid-cols-4
        gap-6
      ">

        {services.map((service, index) => {
          const Icon = service.icon;
          return (
            <div
              key={index}
              className="
                group
                relative
                p-8
                bg-white/5
                backdrop-blur-sm
                border
                border-white/10
                hover:border-amber-500/50
                transition-all
                duration-500
                hover:-translate-y-2
                overflow-hidden
              "
            >

              <div className="
                absolute
                inset-0
                bg-gradient-to-br
                from-amber-500/10
                to-transparent
                opacity-0
                group-hover:opacity-100
                transition-opacity
                duration-500
              "/>

              <div className="
                relative
                z-10
                mb-6
                text-amber-500
                group-hover:scale-110
                transition-transform
                duration-500
              ">
              <Icon size={40} strokeWidth={1.5}/>

              </div>

              <div className="relative z-10">
                <h3 className="
                  text-xl
                  font-serif
                  text-white
                  mb-4
                  group-hover:text-amber-400
                  transition-colors
                ">
                  {service.title}
                </h3>

                <p className="
                  text-gray-400
                  text-sm
                  leading-relaxed
                  font-light
                ">
                  {service.description}
                </p>
              </div>

              <div className="
                absolute
                top-0
                right-0
                w-0
                h-0
                border-t-2
                border-r-2
                border-amber-500/0
                group-hover:w-8
                group-hover:h-8
                group-hover:border-amber-500/40
                transition-all
                duration-500
              "/>

            </div>
          );
        })}
      </div>
    </section>
  );
};

export default Services;