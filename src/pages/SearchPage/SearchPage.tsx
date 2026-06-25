import { Outlet } from "react-router-dom";
import SearchInput from "../../components/SearchInput/SearchInput";
import "./SearchPage.css";

const SearchPage = () => {
  return (
    <>
      <div className="layout">
        <header className="layoutHeader">
          <SearchInput />
        </header>
        <p>Start typing above to search for TV shows.</p>

        <main className="layoutMain">
          <Outlet />
        </main>
      </div>
    </>
  );
};

export default SearchPage;
