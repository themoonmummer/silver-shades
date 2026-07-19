import React, { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

import babyshowerm from "../assets/babyshower/babyshowerm.jpeg";
import junglebdy from "../assets/bdy/junglebdy.jpeg";
import junglebdy2 from "../assets/bdy/junglebdy2.jpeg";
import birthday40 from "../assets/bdy/birthday40.jpeg";
import birthday402 from "../assets/bdy/2birthday40.jpeg";

const galleryItems = [
  {
    image: babyshowerm,
    category: "Baby Shower",
    title: "Luxury Baby Shower Experience",
    description:
      "A beautifully designed celebration where every detail reflects elegance, warmth, and unforgettable memories.",
  },

  {
    image: junglebdy,
    category: "Birthday Celebration",
    title: "Jungle Birthday Wonderland",
    description:
      "A creative themed experience transformed into a magical world filled with imagination and joy.",
  },

  {
    image: birthday40,
    category: "Premium Decor",
    title: "Elegant Birthday Setup",
    description:
      "Sophisticated styling, refined details, and a celebration designed around your unique vision.",
  },

  {
    image: birthday402,
    category: "Creative Concepts",
    title: "Royal Birthday Theme",
    description:
      "A luxurious atmosphere created through thoughtful design, colors, and personalized experiences.",
  },

  {
    image: junglebdy2,
    category: "Luxury Decoration",
    title: "Custom Jungle Theme",
    description:
      "A fully customized celebration bringing creative concepts and beautiful moments together.",
  },
];

const EventGallery = () => {
  const [active, setActive] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setActive((prev) =>
        prev === galleryItems.length - 1
        ? 0
        : prev + 1
      );

    }, 5000);
    return () => clearInterval(timer);

  }, []);

  const item = galleryItems[active];
  return (
    <section
      id="gallery"
      className="
      relative
      overflow-hidden
      bg-black
      py-20
      lg:py-28
      "
    >

      <div
        className="
        absolute
        -top-40
        left-1/2
        h-[500px]
        w-[500px]
        -translate-x-1/2
        rounded-full
        bg-yellow-500/10
        blur-[150px]
        "
      />

      <div
        className="
        relative
        mx-auto
        max-w-7xl
        px-6
        sm:px-10
        lg:px-12
        "
      >

        <div className="mb-14">
          <p
            className="
            text-xs
            uppercase
            tracking-[0.5em]
            text-yellow-500
            "
          >
            Signature Events
          </p>
          <h2
            className="
            mt-4
            font-serif
            text-4xl
            text-white
            sm:text-5xl
            lg:text-6xl
            "
          >
            Crafted Moments

            <span
              className="
              block
              italic
              text-yellow-500
              "
            >
              Beyond Imagination
            </span>
          </h2>
        </div>
        <div
          className="
          grid
          items-center
          gap-10
          lg:grid-cols-2
          "
        >

          {/* IMAGE */}
          <div
            className="
            relative
            h-[420px]
            overflow-hidden
            sm:h-[520px]
            "
          >

            <AnimatePresence mode="wait">
              <motion.img
                key={item.image}
                src={item.image}
                alt={item.title}

                initial={{
                  opacity:0,
                  scale:1.05
                }}

                animate={{
                  opacity:1,
                  scale:1
                }}

                exit={{
                  opacity:0
                }}

                transition={{
                  duration:1
                }}

                className="
                absolute
                inset-0
                h-full
                w-full
                object-cover
                "
              />

            </AnimatePresence>
            <div
              className="
              absolute
              inset-0
              bg-gradient-to-t
              from-black/60
              via-transparent
              to-transparent
              "
            />
          </div>

          {/* TEXT */}
          <AnimatePresence mode="wait">
            <motion.div
              key={item.title}

              initial={{
                opacity:0,
                x:40
              }}

              animate={{
                opacity:1,
                x:0
              }}

              exit={{
                opacity:0,
                x:-30
              }}

              transition={{
                duration:.8
              }}
            >

              <p
                className="
                text-xs
                uppercase
                tracking-[0.4em]
                text-yellow-500
                "
              >
                {item.category}
              </p>

              <h3
                className="
                mt-5
                font-serif
                text-3xl
                text-white
                sm:text-4xl
                lg:text-5xl
                "
              >
                {item.title}
              </h3>

              <p
                className="
                mt-6
                max-w-lg
                text-base
                leading-relaxed
                text-gray-400
                sm:text-lg
                "
              >
                {item.description}
              </p>

              <div
                className="
                mt-10
                h-px
                w-24
                bg-yellow-500
                "
              />

              <div
                className="
                mt-8
                flex
                gap-3
                "
              >

                {
                  galleryItems.map((_,index)=>(
                    <button
                      key={index}
                      onClick={()=>setActive(index)}
                      className={`
                      h-1
                      rounded-full
                      transition-all
                      ${
                        active===index
                        ?
                        "w-10 bg-yellow-500"
                        :
                        "w-4 bg-white/30"
                      }
                      `}
                    />
                  ))
                }

              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
};
export default EventGallery;