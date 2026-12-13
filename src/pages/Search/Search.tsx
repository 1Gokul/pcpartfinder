import { useSearchParams } from "wouter";
import { useQueryClient } from "@tanstack/react-query";
import {
  formHeading,
  formStyle,
  inputFieldStyle,
  logoStyle,
  submitButtonStyle,
} from "./Search.css";
import { useState, type SyntheticEvent } from "react";
import { ArrowRight } from "lucide-react";
import { ResultsList } from "./components/ResultsList/ResultsList";
import logo from "../../assets/logo.svg?inline";
import { visuallyHidden } from "../../styles/common.css";
import { useSEO } from "../../hooks/useSEO";

export function Search() {
  const [searchParams, setSearchParams] = useSearchParams();
  const query = searchParams.get("query") ?? "";
  const hasQuery = query.length > 0;
  const queryClient = useQueryClient();

  useSEO({
    title: hasQuery ? `Search results for "${query}"` : "Search",
    description: hasQuery
      ? `Search results for "${query}" across major Indian PC component stores.`
      : "Search for PC components across major Indian stores and build your next PC.",
  });

  const [searchQuery, setSearchQuery] = useState(query);

  const onSubmit = (event: SyntheticEvent) => {
    event.preventDefault();

    const query = searchQuery.trim();
    if (!query) {
      return;
    }

    if (searchParams.get("query") === query) {
      void queryClient.invalidateQueries({ queryKey: ["product-search"] });
      return;
    }

    setSearchParams({ query });
  };

  return (
    <>
      {!hasQuery && (
        <img
          src={logo}
          alt="PC Part Finder"
          width={1015}
          height={157}
          fetchPriority="high"
          className={logoStyle}
        />
      )}
      <h1 className={hasQuery ? visuallyHidden : formHeading}>
        {hasQuery
          ? `Search results for ${searchParams.get("query") ?? ""}`
          : "Your search engine for components in major Indian stores."}
      </h1>

      <form onSubmit={onSubmit}>
        <label htmlFor="query" className={visuallyHidden}>
          Search for a product
        </label>
        <div className={formStyle}>
          <input
            type="search"
            value={searchQuery}
            onChange={(event) => setSearchQuery(event.target.value)}
            required
            name="query"
            id="query"
            enterKeyHint="search"
            className={inputFieldStyle}
          />
          <button type="submit" className={submitButtonStyle}>
            Search
            <ArrowRight strokeWidth={1.5} aria-hidden="true" />
          </button>
        </div>
      </form>

      <ResultsList />
    </>
  );
}
