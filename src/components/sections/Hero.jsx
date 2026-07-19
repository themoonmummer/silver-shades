import React from "react";
import { ChevronRight } from "lucide-react";
import { motion } from "framer-motion";

const heroVideos = Object.values(
  import.meta.glob("../assets/**/*", {
    eager: true,
    query: "?url",
    import: "default",
  })
).filter((file) => file.endsWith(".mp4"));

const Hero = () => {
  const heroVideo = heroVideos[0];

  const scrollToContact = () => {
    document
      .getElementById("contact")
      ?.scrollIntoView({ behavior: "smooth" });
  };

  const scrollToServices = () => {
    document
      .getElementById("services")
      ?.scrollIntoView({ behavior: "smooth" });
  };

  return (
   <section id="home" className=" relative h-screen w-full overflow-hidden flex items-center"
      >
      {/* Background Video */}
      <div className="absolute inset-0 h-full w-full">

        {heroVideo && (
          <video
            src={heroVideo}
            autoPlay
            muted
            loop
            playsInline
            className="
              absolute
              inset-0
              h-full
              w-full
              object-cover
            "
          />
        )}

        {/* Soft cinematic overlay */}
        <div className="absolute inset-0 bg-black/15" />

        <div
          className="
          absolute
          inset-0
          bg-gradient-to-r
          from-black/40
          via-black/10
          to-transparent
          "
        />

        <div
          className="
          absolute
          bottom-0
          inset-x-0
          h-40
          bg-gradient-to-t
          from-black/60
          to-transparent
          "
        />
      </div>

      {/* Content */}
      <motion.div
        initial={{
          opacity: 0,
          x: -40,
        }}
        animate={{
          opacity: 1,
          x: 0,
        }}
        transition={{
          duration: 1,
        }}
        className="
        relative
        z-10
        w-full
        max-w-7xl
        px-6
        sm:px-10
        lg:px-20
        xl:px-28
        "
      >
        <div className="max-w-2xl">
          <p
            className="
            mb-5
            text-xs
            uppercase
            tracking-[0.55em]
            text-yellow-400
            sm:text-sm
            "
          >
            Silver Shades Event Planner
          </p>

          <h1
            className="
            font-serif
            text-3xl
            leading-tight
            text-white
            sm:text-4xl
            md:text-5xl
            lg:text-6xl
            "
          >

            Creating Moments

            <br />

            <span
              className="
              bg-gradient-to-r
              from-yellow-200
              via-yellow-500
              to-yellow-200
              bg-clip-text
              italic
              text-transparent
              "
            >
              That Become Memories
            </span>
          </h1>

          <p
            className="
            mt-6
            max-w-xl
            text-base
            leading-7
            text-gray-200
            sm:text-lg
            "
          >
            From intimate celebrations to unforgettable luxury experiences,
            Silver Shades brings elegance, creativity, and perfection to every
            occasion.
          </p>

          <div
            className="
            mt-8
            flex
            flex-col
            gap-4
            sm:flex-row
            "
          >

            <button
              onClick={scrollToContact}
              className="
              group
              flex
              items-center
              justify-center
              gap-2
              rounded-full
              bg-gradient-to-r
              from-yellow-400
              to-yellow-600
              px-8
              py-4
              text-xs
              font-semibold
              uppercase
              tracking-[0.25em]
              text-black
              shadow-[0_15px_40px_rgba(234,179,8,.45)]
              transition
              hover:scale-105
              "
            >
              Plan Your Event

              <ChevronRight
                size={17}
                className="
                transition
                group-hover:translate-x-1
                "
              />

            </button>

            <button
              onClick={scrollToServices}
              className="
              rounded-full
              border
              border-white/40
              bg-white/5
              px-8
              py-4
              text-xs
              uppercase
              tracking-[0.25em]
              text-white
              backdrop-blur-md
              transition
              hover:border-yellow-400
              hover:text-yellow-400
              "
            >
              Explore Experiences
            </button>
          </div>
        </div>
      </motion.div>
    </section>
  );
};

export default Hero;