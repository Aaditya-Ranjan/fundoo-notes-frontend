// Controlled search input. Parent owns the query string so it can also
// use it for filtering. Keeping this component dumb makes it easy to
// drop into any page that needs a search field later.
function SearchBar({ value, onChange, placeholder }) {
  return (
    <div className="fn-search">
      <input
        className="fn-search__input"
        type="search"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder || 'Search your notes...'}
        autoComplete="off"
      />
      {value && (
        <button
          type="button"
          className="fn-search__clear"
          onClick={() => onChange('')}
          aria-label="Clear search"
        >
          Clear
        </button>
      )}
    </div>
  );
}

export default SearchBar;
