import { Link } from 'react-router-dom';
import type { Show } from '../../pages/SearchPage/SearchPageSlicer';
import './Autocomplete.css';

interface AutocompleteProps {
  items: Show[];
  onSelect?: () => void;
}

const Autocomplete = ({ items, onSelect }: AutocompleteProps) => {
  if (items.length === 0) {
    return null;
  }

  return (
    <div className="autocomplete">
      {items.map((show) => (
        <Link
          key={show.id}
          to={`/shows/${show.id}`}
          className="autocompleteItem"
          onClick={onSelect}
        >
          {show.name}
        </Link>
      ))}
    </div>
  );
};

export default Autocomplete;
