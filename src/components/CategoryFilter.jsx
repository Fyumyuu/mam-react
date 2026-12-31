export default function CategoryFilter({ categories, selected, onSelect }) {
  return (
    <div className="chips category-filter" role="group" aria-label="Filter kategori">
      {categories.map((category) => (
        <button key={category} type="button" className="chip"
          aria-pressed={selected === category} onClick={() => onSelect(category)}>
          {category}
        </button>
      ))}
    </div>
  );
}
