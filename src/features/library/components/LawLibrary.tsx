import { useMemo, useState } from "react";

import { useAppSelector } from "../../../app/store/hooks";
import { selectSelectedCountry } from "../../../app/store/selectors/country.selectors";

import { mockDocuments } from "../data/mock-documents";
import {
  materialTypes,
  materialTypeLabels,
} from "../utils/document-labels";

export default function LawLibrary() {
  const selectedCountry = useAppSelector(selectSelectedCountry);

  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [selectedType, setSelectedType] = useState("all");

  const categories = useMemo(
    () =>
      Array.from(
        new Map(
          mockDocuments.map((document) => [
            document.category.id,
            document.category,
          ]),
        ).values(),
      ),
    [],
  );

  const filteredDocuments = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();

    return mockDocuments.filter((document) => {
      const matchesSearch =
        !query ||
        document.title.toLowerCase().includes(query) ||
        document.description?.toLowerCase().includes(query);

      const matchesCountry =
        !selectedCountry || document.country.code === selectedCountry.code;

      const matchesCategory =
        selectedCategory === "all" || document.category.id === selectedCategory;

      const matchesType =
        selectedType === "all" || document.type === selectedType;

      return matchesSearch && matchesCountry && matchesCategory && matchesType;
    });
  }, [searchQuery, selectedCountry, selectedCategory, selectedType]);

  return (
    <section className="law-library">
      <div className="law-library__header">
        <div>
          <h1>Cybersecurity Law Library</h1>
          <p>
            Explore legislation, regulations and legal materials related to
            cybersecurity.
          </p>
        </div>

        {selectedCountry && (
          <span className="law-library__country">
            {selectedCountry.nativeName ?? selectedCountry.name}
          </span>
        )}
      </div>

      <div className="law-library__filters">
        <input
          type="search"
          placeholder="Search cybersecurity legislation..."
          value={searchQuery}
          onChange={(event) => setSearchQuery(event.target.value)}
          aria-label="Search legal documents"
        />

        <select
          value={selectedCategory}
          onChange={(event) => setSelectedCategory(event.target.value)}
          aria-label="Filter by category"
        >
          <option value="all">All categories</option>
          {categories.map((category) => (
            <option key={category.id} value={category.id}>
              {category.name}
            </option>
          ))}
        </select>

        <select
          value={selectedType}
          onChange={(event) => setSelectedType(event.target.value)}
          aria-label="Filter by document type"
        >
          <option value="all">All types</option>
          {materialTypes.map((type) => (
            <option key={type} value={type}>
              {materialTypeLabels[type]}
            </option>
          ))}
        </select>
      </div>

      <div className="law-library__results">
        {filteredDocuments.length}{" "}
        {filteredDocuments.length === 1 ? "document" : "documents"} found
      </div>

      <div className="law-library__list">
        {filteredDocuments.length > 0 ? (
          filteredDocuments.map((document) => (
            <article className="law-document" key={document.id}>
              <div className="law-document__header">
                <span className="law-document__type">
                  {materialTypeLabels[document.type]}
                </span>

                <span className="law-document__country">
                  {document.country.code}
                </span>
              </div>

              <h2>{document.title}</h2>
              <p>{document.description}</p>

              <div className="law-document__footer">
                <span>{document.category.name}</span>
              </div>
            </article>
          ))
        ) : (
          <div className="law-library__empty">
            No documents found. Try changing your search or filters.
          </div>
        )}
      </div>
    </section>
  );
}
