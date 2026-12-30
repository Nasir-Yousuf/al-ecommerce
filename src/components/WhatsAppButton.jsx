export default function WhatsAppButton() {
  return (
    <a
      href="https://wa.me/8801816550751"
      target="_blank"
      rel="noreferrer"
      aria-label="Chat on WhatsApp"
      className="fixed bottom-5 right-5 z-40 inline-flex items-center gap-2 rounded-full bg-[#25D366] px-4 py-3 text-sm font-bold text-white shadow-[0_10px_28px_rgba(37,211,102,0.45)] transition duration-200 hover:-translate-y-0.5 hover:bg-[#1ebe5a]"
    >
      <img
        src="https://cdn.simpleicons.org/whatsapp/FFFFFF"
        alt=""
        className="h-5 w-5"
      />
      <span className="hidden sm:inline">WhatsApp</span>
    </a>
  );
}
