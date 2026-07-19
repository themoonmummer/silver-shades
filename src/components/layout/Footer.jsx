import React from "react";
import {
  Phone,
  Mail,
  MapPin,
  Clock,
  ArrowRight
} from "lucide-react";

import { motion } from "framer-motion";
const Footer = () => {
  const socials = [
    {
      name: "Instagram",
      link: "#"
    },
    {
      name: "Facebook",
      link: "#"
    },
    {
      name: "YouTube",
      link: "#"
    },
    {
      name: "LinkedIn",
      link: "#"
    }
  ];
  const links = [
    {
      name: "About",
      href: "#about"
    },
    {
      name: "Experiences",
      href: "#services"
    },
    {
      name: "Gallery",
      href: "#gallery"
    },
    {
      name: "Contact",
      href: "#contact"
    }
  ];

  return (
    <footer
      className="
      relative
      overflow-hidden
      bg-black
      border-t
      border-white/10
      pt-28
      pb-10
      "
    >

      {/* Background Glow */}
      <div
        className="
        absolute
        top-0
        left-1/2
        -translate-x-1/2
        w-[600px]
        h-[300px]
        bg-yellow-500/10
        blur-[150px]
        rounded-full
        "
      />

      <div
        className="
        relative
        z-10
        max-w-screen-2xl
        mx-auto
        px-6
        md:px-12
        "
      >

        <motion.div
          initial={{
            opacity: 0,
            y: 40
          }}

          whileInView={{
            opacity: 1,
            y: 0
          }}

          viewport={{
            once: true
          }}

          transition={{
            duration: 0.8
          }}

          className="
          grid
          lg:grid-cols-3
          gap-16
          pb-20
          "
        >

          {/* Brand */}
          <div>
            <h2
              className="
              text-4xl
              font-serif
              tracking-[0.35em]
              text-white
              "
            >
              SILVER
              <span className="text-yellow-500">
                {" "}SHADES
              </span>
            </h2>

            <p
              className="
              mt-3
              uppercase
              tracking-[0.5em]
              text-[9px]
              text-gray-500
              "
            >
              Luxury Event Atelier • Delhi
            </p>

            <p
              className="
              mt-8
              text-gray-400
              leading-relaxed
              max-w-md
              font-light
              "
            >
              Creating extraordinary celebrations through
              luxury design, immersive experiences, and
              flawless event execution.
            </p>

            {/* Social Text Links */}
            <div className="flex gap-6 mt-8 flex-wrap">
              {socials.map((item, index) => (

                <motion.a
                  key={index}
                  href={item.link}

                  whileHover={{
                    y: -3
                  }}

                  className="
                  text-gray-400
                  hover:text-yellow-400
                  transition
                  text-xs
                  uppercase
                  tracking-[0.25em]
                  "
                >
                  {item.name}
                </motion.a>

              ))}
            </div>
          </div>

          {/* Navigation */}
          <div>
            <h3
              className="
              text-white
              font-serif
              text-2xl
              mb-8
              "
            >
              Explore
            </h3>

            <ul className="space-y-5">
              {links.map((link) => (
                <li key={link.name}>
                  <a
                    href={link.href}
                    className="
                    text-gray-400
                    hover:text-yellow-400
                    transition
                    uppercase
                    text-xs
                    tracking-[0.25em]
                    "
                  >
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3
              className="
              text-white
              font-serif
              text-2xl
              mb-8
              "
            >
              Visit Us
            </h3>

            <div
              className="
              space-y-5
              text-gray-400
              text-sm
              "
            >
              <p className="flex gap-3 items-center">
                <MapPin
                  size={17}
                  className="text-yellow-500"
                />
                Delhi, India
              </p>

              <p className="flex gap-3 items-center">
                <Clock
                  size={17}
                  className="text-yellow-500"
                />
                10:00 AM - 8:00 PM
              </p>

              <p className="flex gap-3 items-center">
                <Phone
                  size={17}
                  className="text-yellow-500"
                />
                +91 XXXXX XXXXX
              </p>

              <p className="flex gap-3 items-center">
                <Mail
                  size={17}
                  className="text-yellow-500"
                />
                hello@silvershades.com
              </p>
            </div>

            <motion.a
              href="#contact"
              whileHover={{
                scale: 1.04
              }}

              className="
              mt-10
              inline-flex
              items-center
              gap-3
              rounded-full
              bg-gradient-to-r
              from-yellow-400
              to-yellow-600
              px-8
              py-4
              text-black
              text-xs
              uppercase
              tracking-[0.25em]
              font-semibold
              "
            >

              Plan Your Event

              <ArrowRight size={15}/>
            </motion.a>
          </div>
        </motion.div>

        {/* Bottom */}
        <div
          className="
          border-t
          border-white/10
          pt-8
          flex
          flex-col
          md:flex-row
          justify-between
          items-center
          gap-4
          "
        >

          <p className="text-gray-600 text-xs">
            © 2026 Silver Shades Event Planner. All rights reserved.
          </p>
          <p
            className="
            text-yellow-600/70
            text-xs
            uppercase
            tracking-[0.3em]
            "
          >
            Creating Memories Beyond Moments
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;