import React from "react";
import birthday40 from "../assets/bdy/birthday40.jpeg";

const About = () => {
  const aboutImage = birthday40;

  return (
    <section
      id="about"
      className="
      relative
      overflow-hidden
      bg-black
      py-20
      lg:py-24
      "
    >

      <div
        className="
        max-w-screen-2xl 
        mx-auto px-6 
        lg:px-20
        sm:px-8
        lg:px-12
        "
      >

        <div
          className="
          grid
          items-center
          gap-12
          lg:grid-cols-2
          lg:gap-14
          "
        >

          {/* IMAGE */}

          <div className="relative group">

            <div
              className="
              absolute
              -inset-3
              translate-x-4
              translate-y-4
              border
              border-yellow-500/20
              transition-all
              duration-700
              group-hover:translate-x-2
              group-hover:translate-y-2
              "
            />

            <div
              className="
              relative
              h-[420px]
              overflow-hidden
              sm:h-[480px]
              lg:h-[520px]
              "
            >

              <img
                src={aboutImage}
                alt="Silver Shades Event Experience"
                className="
                h-full
                w-full
                object-cover
                transition-transform
                duration-[1200ms]
                group-hover:scale-105
                "
              />

              <div
                className="
                absolute
                inset-0
                bg-gradient-to-t
                from-black/80
                via-black/20
                to-transparent
                "
              />

              <div
                className="
                absolute
                bottom-6
                left-6
                border
                border-white/20
                bg-black/50
                px-5
                py-4
                backdrop-blur-xl
                "
              >

                <p
                  className="
                  text-xs
                  uppercase
                  tracking-[0.3em]
                  text-yellow-500
                  "
                >
                  Delhi's Luxury
                </p>

                <p
                  className="
                  mt-2
                  font-serif
                  text-xl
                  text-white
                  "
                >
                  Event Experiences
                </p>
              </div>
            </div>
          </div>

          {/* CONTENT */}
          <div>
            <p
              className="
              mb-5
              text-xs
              uppercase
              tracking-[0.5em]
              text-yellow-500
              "
            >
              About Silver Shades
            </p>

            <h2
              className="
              font-serif
              text-3xl
              leading-tight
              text-white
              sm:text-4xl
              lg:text-5xl
              "
            >
              Creating
              <span
                className="
                italic
                text-yellow-500
                "
              >
                {" "}Celebrations
              </span>
              <br />
              Beyond Expectations
            </h2>

            <div
              className="
              mt-6
              space-y-4
              text-base
              leading-relaxed
              text-gray-400
              sm:text-lg
              "
            >

              <p>
                Silver Shades Event Planner transforms special occasions into
                unforgettable experiences through creative concepts, elegant
                designs, and flawless execution.
              </p>

              <p>
                From intimate celebrations to grand gatherings, every detail
                is managed with passion and precision while your vision comes
                to life.
              </p>

            </div>
            <div
              className="
              mt-8
              grid
              grid-cols-2
              gap-6
              border-y
              border-white/10
              py-6
              "
            >
              <div>
                <h3
                  className="
                  font-serif
                  text-lg
                  text-white
                  "
                >
                  Creative Concepts
                </h3>

                <p
                  className="
                  mt-2
                  text-sm
                  text-gray-500
                  "
                >
                  Unique themes designed around your celebration.
                </p>
              </div>

              <div>
                <h3
                  className="
                  font-serif
                  text-lg
                  text-white
                  "
                >
                  Complete Management
                </h3>

                <p
                  className="
                  mt-2
                  text-sm
                  text-gray-500
                  "
                >
                  Every detail handled from planning to execution.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;