"use client";

import { MessageCircle } from "lucide-react";

const WhatsAppButton = () => {

  return (
    <a
      href="https://wa.me/91XXXXXXXXXX"
      target="_blank"
      rel="noopener noreferrer"

      className="
        fixed
        bottom-6
        right-6
        z-[9999]

        w-16
        h-16

        rounded-full

        bg-[#25D366]

        flex
        items-center
        justify-center

        shadow-[0_0_35px_rgba(37,211,102,0.5)]

        hover:scale-110

        transition-all
        duration-300
      "
    >

      <MessageCircle
        size={32}
        className="text-white"
      />

    </a>
  );
};


export default WhatsAppButton;