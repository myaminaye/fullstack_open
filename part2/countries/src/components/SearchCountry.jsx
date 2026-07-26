import { useState } from "react";
import { OneCountry } from "./OneCountry";

export const SearchCountry = ({ countries, searchWord, setSearchWord }) => {

    const [selectedCountryData, setSelectedCountryData] = useState(null);

    const handleSearchWordChange = (event) => {
        setSearchWord(event.target.value);
        setSelectedCountryData(null);
    };

    const resultCountries = countries.filter((country) =>
        country.name.common.toLowerCase().includes(searchWord.toLowerCase())
    );

    const handleShowCountry = (name) => {
        // console.log("click show of ", name)
        // countryService.getByName(name).then((data) => {
        //     // console.log("data", data)
        //     setSelectedCountryData(data);
        // });
        setSelectedCountryData(name)
    }

    const hasOneCountry = resultCountries.length === 1;

    return (
        <>
            <label>Find countries </label>
            <input
                type="text"
                value={searchWord}
                onChange={handleSearchWordChange}
            />

            {searchWord && (
                resultCountries.length > 10 ? (
                    <p>Too many matches, specify another filter</p>
                ) :
                    selectedCountryData ? (
                        <OneCountry country={selectedCountryData} />
                    ) : hasOneCountry ? (
                        <OneCountry country={resultCountries[0]} />
                    )
                        :
                        (
                            <ul>
                                {resultCountries.map((country) => (
                                    <li key={country.cca3}>
                                        {country.name.common}
                                        <button onClick={() => handleShowCountry(country)}>Show</button>
                                    </li>
                                ))}
                            </ul>
                        )
            )}
        </>
    );
};