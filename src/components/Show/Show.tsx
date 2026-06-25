import { useParams } from 'react-router-dom';
import { useSelector } from 'react-redux';
import type { RootState } from '../../app/store';
import './Show.css';

const Show = () => {
  const { id } = useParams<{ id: string }>();
  const show = useSelector((state: RootState) =>
    state.search.shows.find((item) => item.id === Number(id)),
  );

  if (!show) {
    return <p>Show not found</p>;
  }

  return (
    <div className="show">
      {show.image && <img className="showImage" src={show.image.medium} alt={show.name} />}

      <div className="showInfo">
        <h2 className="showTitle">{show.name}</h2>

        {show.genres.length > 0 && (
          <p className="showRow">Genres: {show.genres.join(', ')}</p>
        )}

        {show.premiered && <p className="showRow">Premiered: {show.premiered}</p>}

        {show.rating.average !== null && (
          <p className="showRow">Rating: {show.rating.average}</p>
        )}

        {show.summary && (
          <div
            className="showSummary"
            dangerouslySetInnerHTML={{ __html: show.summary }}
          />
        )}
      </div>
    </div>
  );
};

export default Show;
