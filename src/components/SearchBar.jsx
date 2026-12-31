import { useState, useRef, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { searchCatalog } from '../data/siteData';
import './SearchBar.css';

export default function SearchBar() {
  const [query, setQuery] = useState('');
  const [results, setResults] = useState([]);
  const [open, setOpen] = useState(false);
  const wrapperRef = useRef(null);
  const navigate = useNavigate();

  useEffect(() => {
    if (query.trim()) {
      setResults(searchCatalog(query));
      setOpen(true);
    } else {
      setResults([]);
      setOpen(false);
    }
  }, [query]);

  useEffect(() => {
    function handleClickOutside(e) {
      if (wrapperRef.current && !wrapperRef.current.contains(e.target)) {
        setOpen(false);
      }
    }
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleSelect = (result) => {
    setQuery('');
    setOpen(false);
    navigate(result.path);
  };

  return (
    <div className="search-bar" ref={wrapperRef}>
      <div className="search-input-wrap">
        <svg className="search-icon" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <circle cx="11" cy="11" r="8" />
          <path d="m21 21-4.35-4.35" />
        </svg>
        <input
          type="search"
          placeholder="Search instruments or brands..."
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          onFocus={() => query.trim() && setOpen(true)}
          aria-label="Search instruments or brands"
        />
      </div>

      {open && results.length > 0 && (
        <ul className="search-results">
          {results.map((r) => (
            <li key={`${r.type}-${r.slug}`}>
              <button type="button" onClick={() => handleSelect(r)}>
                <span className={`result-type ${r.type}`}>
                  {r.type === 'product' ? 'Instrument' : 'Brand'}
                </span>
                <span className="result-label">{r.label}</span>
              </button>
            </li>
          ))}
        </ul>
      )}

      {open && query.trim() && results.length === 0 && (
        <div className="search-results search-empty">No matches found</div>
      )}
    </div>
  );
}
