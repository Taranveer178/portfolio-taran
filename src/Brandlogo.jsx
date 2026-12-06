const BrandLogo = ({ darkText = true }) => {
  return (
    <a href="#" className="inline-flex items-center gap-3 group">
      <img
        src="/assets/taranveer-favicon.webp"
        alt=""
        className="w-9 h-9 rounded-full object-cover shrink-0 transition-transform duration-200 group-hover:scale-105"
      />

      <span
        className={`text-lg font-extrabold tracking-tight ${
          darkText ? 'text-brand-dark' : 'text-white'
        }`}
      >
        Taranveer
      </span>
    </a>
  );
};

export default BrandLogo;