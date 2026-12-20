import { useAppDispatch, useAppSelector } from "../../../app/store/hooks";
import { setSelectedCountry } from "../../../app/store/slices/country/country.slice";
import { selectSelectedCountry } from "../../../app/store/selectors/country.selectors";

import type { Country } from "../../../config/types";

const countries: Country[] = [
  {
    id: "1",
    code: "UA",
    name: "Ukraine",
    nativeName: "Україна",
    officialLanguage: "uk",
  },
  {
    id: "2",
    code: "US",
    name: "United States",
    nativeName: "United States",
    officialLanguage: "en",
  },
  {
    id: "3",
    code: "DE",
    name: "Germany",
    nativeName: "Deutschland",
    officialLanguage: "de",
  },
  {
    id: "4",
    code: "PL",
    name: "Poland",
    nativeName: "Polska",
    officialLanguage: "pl",
  },
];

export default function CountrySelector() {
  const dispatch = useAppDispatch();
  const selectedCountry = useAppSelector(selectSelectedCountry);

  const handleCountryChange = (code: string) => {
    const country = countries.find((item) => item.code === code);

    if (country) {
      dispatch(setSelectedCountry(country));
    }
  };

  return (
    <div className="country-selector">
      <label htmlFor="country-selector">Selected country</label>

      <select
        id="country-selector"
        value={selectedCountry?.code ?? ""}
        onChange={(event) => handleCountryChange(event.target.value)}
      >
        <option value="" disabled>
          Select a country
        </option>

        {countries.map((country) => (
          <option key={country.id} value={country.code}>
            {country.nativeName}
          </option>
        ))}
      </select>
    </div>
  );
}