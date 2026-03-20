export default function FAB() {
  return (
    <button className="fixed bottom-10 right-10 h-16 w-16 bg-gradient-to-br from-primary to-primary-container text-white rounded-xl shadow-2xl shadow-primary/30 flex items-center justify-center hover:scale-110 active:scale-95 transition-all z-50">
      <span
        className="material-symbols-outlined text-3xl"
        style={{ fontVariationSettings: "'FILL' 0, 'wght' 600" }}
      >
        add
      </span>
    </button>
  );
}
