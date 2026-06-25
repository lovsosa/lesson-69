import { Routes, Route } from 'react-router-dom';
import SearchPage from './pages/SearchPage/SearchPage';

function App() {
  return (
    <Routes>
      <Route path="/" element={<SearchPage />}>
      </Route>
    </Routes>
  );
}

export default App;
