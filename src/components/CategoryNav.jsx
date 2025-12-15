export default function CategoryNav({ categories, active, onChange }) {
  return (
    <nav className="category-nav">
      {categories.map(cat => (
        <button
          key={cat.id}
          className={`category-btn ${active === cat.id ? "active" : ""}`}
          onClick={() => onChange(cat.id)}
        >
          {cat.label}
        </button>
      ))}
    </nav>
  );
}
