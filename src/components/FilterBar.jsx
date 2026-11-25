// The three filter buttons: All / Active / Done.
// "filter" is the current choice, "onChange" tells App when the user picks one.
const FILTERS = [
  { value: "all", label: "All" },
  { value: "active", label: "Active" },
  { value: "done", label: "Done" },
];

export default function FilterBar({ filter, onChange }) {
  return (
    <div className="filter-bar">
      {FILTERS.map((item) => (
        <button
          key={item.value}
          className={filter === item.value ? "filter active" : "filter"}
          onClick={() => onChange(item.value)}
        >
          {item.label}
        </button>
      ))}
    </div>
  );
}
