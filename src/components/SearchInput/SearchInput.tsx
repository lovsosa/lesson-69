import { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { searchShows } from '../../pages/SearchPage/SearchPageSlicer';
import type { RootState, AppDispatch } from '../../app/store';
import Autocomplete from '../Autocomplete/Autocomplete';
import './SearchInput.css';

const SearchInput = () => {
  const [query, setQuery] = useState('');
  const [open, setOpen] = useState(false);
  const dispatch = useDispatch<AppDispatch>();
  const { shows, loading, error } = useSelector((state: RootState) => state.search);

  useEffect(() => {
    const withoutSpaces = query.trim();
    if (withoutSpaces.length < 3) {
      return;
    }

    const timer = setTimeout(() => {
      dispatch(searchShows(withoutSpaces));
    }, 500);

    return () => clearTimeout(timer);
  }, [query, dispatch]);

  return (
    <div className="searchInput">
      <div className="searchInputField">
        <input
          type="text"
          className="searchInputControl"
          placeholder="Search..."
          value={query}
          onChange={(event) => {
            setQuery(event.target.value);
            setOpen(true);
          }}
          onFocus={() => setOpen(true)}
          onBlur={() => {
            setTimeout(() => setOpen(false), 150);
          }}
        />

        {open && query.trim().length >= 3 && (
          <Autocomplete items={shows} onSelect={() => setOpen(false)} />
        )}
      </div>

      {loading && <p>Loading...</p>}
      {error && <p>{error}</p>}
    </div>
  );
};

export default SearchInput;
