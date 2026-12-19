import { useLocation, useSearchParams } from "wouter";
import { useGetSearchResults } from "../../hooks/useGetSearchResults";
import type { SearchParams } from "../../types/searchResult";
import { ResultItem } from "./ResultItem/ResultItem";
import {
  resultFilterSkeletonStyle,
  resultItemReplacementPromptLiStyle,
  resultListContainerNoShadowStyle,
  resultListContainerStyle,
  resultItemLiStyle,
  resultsItemSkeletonStyle,
  resultsTextSkeletonStyle,
} from "./ResultsList.css";
import { Pagination } from "../Pagination/Pagination";
import {
  paginationAndFilterContainerStyle,
  paginationGridStyle,
} from "../Pagination/Pagination.css";
import { getToNArray } from "../../../../utils/common";
import { resultFilterContainerStyle } from "../ResultFilter/ResultFilter.css";
import { useAtom } from "jotai";
import { useEffect } from "react";
import { newBuildItemIdAtom } from "../../../../atoms/build";
import { visuallyHidden } from "../../../../styles/common.css";

export function ResultsList() {
  const [searchParams] = useSearchParams();

  const [location, navigate] = useLocation();

  const query = searchParams.get("query");
  const category = searchParams.get("category") as SearchParams["category"] | null;
  const sort = searchParams.get("sort") as SearchParams["sort"];
  const page = Number(searchParams.get("page") ?? 1);
  const stores = searchParams.getAll("store") ?? [];

  const { data, isLoading } = useGetSearchResults({
    query,
    category,
    sort,
    page,
    stores,
  });

  const [incomingBuildItemId, setIncomingBuildItemId] = useAtom(newBuildItemIdAtom);

  useEffect(() => {
    if (incomingBuildItemId) {
      setIncomingBuildItemId(null);
    }
  }, [location]);

  if (!query && !category) {
    return null;
  }

  if (location === "/search" && !!category) {
    navigate("/search");
  }

  if (!data || isLoading) {
    return (
      <>
        <p className={visuallyHidden} role="status">
          Loading results...
        </p>
        <div className={resultsTextSkeletonStyle} aria-hidden="true" />
        <div className={paginationAndFilterContainerStyle["default"]} aria-hidden="true">
          <div className={paginationGridStyle["default"]}>
            {getToNArray(5).map((num) => (
              <span key={`skeleton-loader-pagination-${num}`} />
            ))}
          </div>
          <div className={resultFilterContainerStyle}>
            <div className={resultFilterSkeletonStyle} />
            <div className={resultFilterSkeletonStyle} />
          </div>
        </div>
        <>
          {getToNArray(6).map((num) => (
            <span
              key={`skeleton-loader-result-${num}`}
              className={resultsItemSkeletonStyle}
              aria-hidden="true"
            />
          ))}
        </>
      </>
    );
  }

  return (
    <>
      <Pagination currentPage={page} totalResults={data?.total ?? 0} />
      <ul
        className={
          incomingBuildItemId
            ? `${resultListContainerStyle} ${resultListContainerNoShadowStyle}`
            : resultListContainerStyle
        }
        aria-label="Search results"
      >
        {data?.total > 0 &&
          data.results.map((item) => (
            <li
              key={item.id}
              className={
                incomingBuildItemId === item.id
                  ? `${resultItemLiStyle} ${resultItemReplacementPromptLiStyle}`
                  : resultItemLiStyle
              }
            >
              <ResultItem data={item} />
            </li>
          ))}
      </ul>
    </>
  );
}
