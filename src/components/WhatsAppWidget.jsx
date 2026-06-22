import React from 'react';
import { FaWhatsapp } from 'react-icons/fa';

const WhatsAppWidget = () => {
  const whatsappNumber = '919876543210'; // Simulated support number
  const message = encodeURIComponent("Hi PicklePalace! I would like to inquire about your pickles and masalas.");
  const waUrl = `https://wa.me/${whatsappNumber}?text=${message}`;

  return (
    <a
      href={waUrl}
      target="_blank"
      rel="noopener noreferrer"
      className="fixed bottom-6 right-6 z-40 flex items-center space-x-2 bg-green-500 hover:bg-green-600 text-white px-4 py-3 rounded-full shadow-lg transition-all duration-300 animate-whatsapp group cursor-pointer"
      aria-label="Contact support on WhatsApp"
    >
      <FaWhatsapp className="text-xl" />
      <span className="max-w-0 overflow-hidden group-hover:max-w-xs transition-all duration-500 ease-in-out text-sm font-semibold tracking-wide whitespace-nowrap hidden sm:inline-block">
        Message Us
      </span>
      <span className="sm:hidden text-xs font-semibold tracking-wide">Message Us</span>
    </a>
  );
};

export default WhatsAppWidget;
