import { ArrowRight, MoveLeft, MoveRight } from "lucide-react";
import { Link, useLocation, useSearchParams } from "wouter";
import { browseHeadingStyle } from "../Browse/Browse.css";
import {
  resultsItemSkeletonStyle,
  resultsTextSkeletonStyle,
} from "../Search/components/ResultsList/ResultsList.css";
import {
  paginationButtonStyle,
  paginationLabelStyle,
} from "../Search/components/Pagination/Pagination.css";
import { useGetBuilds } from "./hooks/useGetBuilds";
import type { BuildSummary } from "./types/build";
import { getToNArray } from "../../utils/common";
import { visuallyHidden } from "../../styles/common.css";
import { useSEO } from "../../hooks/useSEO";
import {
  buildRowComponentCategoryStyle,
  buildRowComponentsStyle,
  buildRowDetailGridStyle,
  buildRowNameCellStyle,
  buildRowNameLinkStyle,
  buildRowPriceStyle,
  buildRowStyle,
  buildsListContainerStyle,
  buildsListItemStyle,
  buildsPaginationGridStyle,
  buildsStatusStyle,
  viewBuildButtonStyle,
} from "./Builds.css";

const PAGE_SIZE = 15;

const summaryCategories = ["CPU", "GPU", "MOBO"] as const;

function BuildsListRow({ build }: { build: BuildSummary }) {
  const [, navigate] = useLocation();

  const components = summaryCategories.flatMap((category) => {
    const item = build.build[category]?.[0];

    return item ? [{ category, name: item.name }] : [];
  });

  return (
    <div className={buildRowStyle}>
      <div className={buildRowNameCellStyle}>
        <Link href={`/build/${build.id}`} state={build} className={buildRowNameLinkStyle}>
          {build.name}
        </Link>

        {components.length > 0 && (
          <ul className={buildRowComponentsStyle}>
            {components.map((component) => (
              <li key={component.category}>
                <span className={buildRowComponentCategoryStyle}>{component.category}</span>{" "}
                {component.name}
              </li>
            ))}
          </ul>
        )}
      </div>

      <div className={buildRowDetailGridStyle}>
        <span className={buildRowPriceStyle}>{"₹" + build.totalPrice.toLocaleString("en-IN")}</span>

        <button
          type="button"
          className={viewBuildButtonStyle}
          onClick={() => navigate(`/build/${build.id}`, { state: build })}
          aria-label={`View ${build.name}`}
        >
          View
          <ArrowRight size={16} aria-hidden="true" />
        </button>
      </div>
    </div>
  );
}

export function Builds() {
  const [searchParams, setSearchParams] = useSearchParams();
  const rawPage = Number(searchParams.get("page") ?? 1);
  const page = Number.isInteger(rawPage) && rawPage > 0 ? rawPage : 1;

  const { data, isLoading, isError } = useGetBuilds(page);

  useSEO({
    title: "Browse builds",
    description: "Browse published PC builds and view their parts and total price.",
  });

  const totalPages = data ? Math.ceil(data.total / PAGE_SIZE) : 0;
  let pages = [-2, -1, 0, 1, 2]
    .map((value) => page + value)
    .filter((pageNumber) => pageNumber > 0 && pageNumber <= totalPages);

  if (totalPages > 0) {
    if (!pages.includes(1)) {
      pages = [1, ...pages];
    }
    if (!pages.includes(totalPages)) {
      pages = [...pages, totalPages];
    }
  }

  const onPageButtonClick = (newPage: number) => {
    setSearchParams((prev) => {
      prev.set("page", newPage.toString());
      return prev;
    });
  };

  return (
    <>
      <h1 className={browseHeadingStyle}>Browse builds.</h1>

      {isLoading ? (
        <>
          <p className={visuallyHidden} role="status">
            Loading builds...
          </p>
          <div className={resultsTextSkeletonStyle} aria-hidden="true" />
          {getToNArray(6).map((num) => (
            <span
              key={`skeleton-loader-build-${num}`}
              className={resultsItemSkeletonStyle}
              aria-hidden="true"
            />
          ))}
        </>
      ) : isError || !data ? (
        <p className={buildsStatusStyle} role="alert">
          Could not load builds. Please try again.
        </p>
      ) : (
        <>
          <p className={paginationLabelStyle} role="status" aria-live="polite">
            {data.total > 0
              ? `${(page - 1) * PAGE_SIZE + 1}-${Math.min(page * PAGE_SIZE, data.total)} of ${data.total} builds`
              : "No builds have been published yet."}
          </p>

          {data.total > 0 && (
            <nav className={buildsPaginationGridStyle} aria-label="Pagination">
              {page <= 1 ? null : (
                <button
                  type="button"
                  className={paginationButtonStyle["arrow"]}
                  aria-label="Previous page"
                  onClick={() => onPageButtonClick(page - 1)}
                >
                  <MoveLeft fontWeight={400} height={20} aria-hidden="true" />
                </button>
              )}
              {pages.map((pageNumber) => (
                <button
                  type="button"
                  key={`builds-pagination-page-${pageNumber}`}
                  className={paginationButtonStyle[pageNumber === page ? "active" : "default"]}
                  aria-label={`Page ${pageNumber}`}
                  aria-current={pageNumber === page ? "page" : undefined}
                  onClick={() => onPageButtonClick(pageNumber)}
                >
                  {pageNumber}
                </button>
              ))}
              {page >= totalPages ? null : (
                <button
                  type="button"
                  className={paginationButtonStyle["arrow"]}
                  aria-label="Next page"
                  onClick={() => onPageButtonClick(page + 1)}
                >
                  <MoveRight fontWeight={300} height={20} aria-hidden="true" />
                </button>
              )}
            </nav>
          )}

          <ul className={buildsListContainerStyle} aria-label="Published builds">
            {data.results.map((build) => (
              <li key={build.id} className={buildsListItemStyle}>
                <BuildsListRow build={build} />
              </li>
            ))}
          </ul>
        </>
      )}
    </>
  );
}
