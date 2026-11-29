
function AIFloatingButton({ onClick }) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label="Open AI Assistant"
      title="AI Assistant"
      className="
        fixed bottom-6 right-6 z-40
        flex h-14 w-14 items-center justify-center
        rounded-full bg-blue-600 text-white
        shadow-xl transition-all duration-300
        hover:scale-110 hover:bg-blue-700
        focus:outline-none focus:ring-4
        focus:ring-blue-300/50
      "
    >
      <span className="text-3xl">✦</span>
    </button>
  );
}

export default AIFloatingButton;
