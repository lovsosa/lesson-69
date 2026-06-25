import { Routes, Route } from 'react-router-dom';
import SearchPage from './pages/SearchPage/SearchPage';
import Show from './components/Show/Show';

function App() {
  return (
    <Routes>
      <Route path="/" element={<SearchPage />}>
        <Route path="shows/:id" element={<Show />} />
      </Route>
    </Routes>
  );
}

export default App;
