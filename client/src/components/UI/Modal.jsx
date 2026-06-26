function Modal({ isOpen, onClose, children, darkMode }) {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black/60 flex justify-center items-center z-50">

      <div
        className={`rounded-xl shadow-2xl p-8 w-[650px] transition-all duration-300 ${
          darkMode
            ? "bg-gray-800 text-white"
            : "bg-sky-100 text-black"
        }`}
      >
        {children}
      </div>

    </div>
  );
}

export default Modal;