import React, { useEffect, useState } from "react";
import { Menu, X, Phone } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

const Header = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };

    window.addEventListener("scroll", handleScroll);

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { name: "Home", href: "#home" },
    { name: "About", href: "#about" },
    { name: "Experiences", href: "#services" },
    { name: "Gallery", href: "#gallery" },
    { name: "Contact", href: "#contact" },
  ];

  return (
    <>
      <motion.header
        initial={{ y: -60, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.8 }}
        className={`
        fixed
        top-0
        left-0
        z-50
        w-full
        transition-all
        duration-500

        ${
          isScrolled
            ? `
            bg-black/75
            backdrop-blur-xl
            border-b
            border-yellow-500/20
            shadow-[0_15px_40px_rgba(0,0,0,.45)]
            `
            :
            `
            bg-transparent
            `
        }
        `}
      >

        <div
          className="
          mx-auto
          flex
          h-20
          max-w-7xl
          items-center
          justify-between
          px-6
          sm:px-8
          lg:px-12
          "
        >

          {/* LOGO */}
          <motion.a
            href="#home"
            whileHover={{ scale: 1.03 }}
          >

            <h1
              className="
              font-serif
              text-lg
              tracking-[0.3em]
              text-white
              sm:text-xl
              "
            >
              SILVER
              <span className="text-yellow-500">
                {" "}SHADES
              </span>
            </h1>

            <p
              className="
              mt-1
              hidden
              text-[8px]
              uppercase
              tracking-[0.45em]
              text-gray-400
              sm:block
              "
            >
              Luxury Event Atelier
            </p>

          </motion.a>

          {/* DESKTOP NAV */}
          <nav
            className="
            hidden
            items-center
            gap-7
            lg:flex
            xl:gap-10
            "
          >

            {navLinks.map((link)=>(
              <motion.a
                key={link.name}
                href={link.href}
                whileHover={{ y:-2 }}
                className="
                relative
                text-[11px]
                uppercase
                tracking-[0.28em]
                text-gray-300
                transition
                hover:text-yellow-400
                "
               
              >
                {link.name}
              </motion.a>
            ))}

          </nav>

          {/* MOBILE BUTTON */}
          <button
            onClick={() => setMobileOpen(!mobileOpen)}
            className="text-white lg:hidden"
          >
            {
              mobileOpen
              ?
              <X size={28}/>
              :
              <Menu size={28}/>
            }
          </button>
        </div>
      </motion.header>

      {/* MOBILE MENU */}
      <AnimatePresence>
      {
        mobileOpen && (
          <motion.div
            initial={{x:"100%"}}
            animate={{x:0}}
            exit={{x:"100%"}}
            transition={{duration:.45}}
            className="
            fixed
            inset-0
            z-40
            flex
            flex-col
            justify-center
            bg-black
            px-8
            lg:hidden
            "
          >

            <div
              className="
              absolute
              right-0
              top-1/4
              h-[350px]
              w-[350px]
              rounded-full
              bg-yellow-500/10
              blur-[130px]
              "
            />

            <div className="relative z-10">
              <h2
                className="
                font-serif
                text-3xl
                tracking-[0.3em]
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
                mt-2
                text-xs
                uppercase
                tracking-[0.4em]
                text-gray-400
                "
              >
                Luxury Event Atelier
              </p>

              <div className="mt-12 flex flex-col gap-8">
                {
                  navLinks.map((link)=>(
                    <a
                      key={link.name}
                      href={link.href}
                      onClick={()=>setMobileOpen(false)}
                      className="
                      font-serif
                      text-3xl
                      uppercase
                      tracking-[0.15em]
                      text-white
                      transition
                      hover:text-yellow-500
                      "
                    >
                      {link.name}
                    </a>
                  ))
                }

              </div>
              <div
                className="
                mt-10
                space-y-4
                text-sm
                text-gray-400
                "
              >

                <div
                  className="
                  flex
                  items-center
                  gap-3
                  "
                >
                  <Phone
                    size={16}
                    className="text-yellow-500"
                  />

                  <span>
                    +91 XXXXX XXXXX
                  </span>

                </div>

                <p
                  className="
                  text-xs
                  uppercase
                  tracking-[0.3em]
                  text-yellow-500
                  "
                >
                  Delhi • 10 AM - 8 PM
                </p>
              </div>
            </div>
          </motion.div>
        )
      }
      </AnimatePresence>
    </>
  );
};

export default Header;