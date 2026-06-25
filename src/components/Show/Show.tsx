import { useEffect } from 'react';
import { useParams } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { fetchShowById } from './ShowSlicer';
import type { RootState, AppDispatch } from '../../app/store';
import './Show.css';

const Show = () => {
  const { id } = useParams<{ id: string }>();
  const dispatch = useDispatch<AppDispatch>();
  const { show, loading, error } = useSelector((state: RootState) => state.show);

  useEffect(() => {
    if (id) {
      dispatch(fetchShowById(id));
    }
  }, [id, dispatch]);

  if (loading) {
    return <p>Loading...</p>;
  }

  if (error) {
    return <p>{error}</p>;
  }

  if (!show) {
    return null;
  }

  return (
    <div className="show">
      {show.image && <img className="showImage" src={show.image.medium} alt={show.name} />}

      <div className="showInfo">
        <h2 className="showTitle">{show.name}</h2>

        <p className="showRow">Type: {show.type}</p>

        {show.language && <p className="showRow">Language: {show.language}</p>}

        {show.genres.length > 0 && (
          <p className="showRow">Genres: {show.genres.join(', ')}</p>
        )}

        <p className="showRow">Status: {show.status}</p>

        {show.runtime !== null && (
          <p className="showRow">Runtime: {show.runtime} min</p>
        )}

        {show.premiered && <p className="showRow">Premiered: {show.premiered}</p>}

        {show.ended && <p className="showRow">Ended: {show.ended}</p>}

        {show.rating.average !== null && (
          <p className="showRow">Rating: {show.rating.average}</p>
        )}

        {show.network && (
          <p className="showRow">
            Network: {show.network.name}
            {show.network.country ? ` (${show.network.country.name})` : ''}
          </p>
        )}

        {show.officialSite && (
          <p className="showRow">
            Official site:{' '}
            <a href={show.officialSite} target="_blank" rel="noreferrer">
              {show.officialSite}
            </a>
          </p>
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
