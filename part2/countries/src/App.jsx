import { useEffect, useState } from "react";
import { SearchCountry } from "./components/SearchCountry";
import countryService from "./services/countries";

const App = () => {
  const [countries, setCountries] = useState([]);
  const [searchWord, setSearchWord] = useState("");

  useEffect(() => {
    countryService.getAll().then((data) => {
      setCountries(data);
    });
  }, [searchWord]);

  return (
    <>
      <h1>Data for countries</h1>
      <SearchCountry countries={countries} searchWord={searchWord} setSearchWord={setSearchWord} />
    </>
  );
};

export default App;