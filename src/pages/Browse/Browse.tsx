import { Link, useLocation, useSearchParams } from "wouter";
import { Categories, CategoryCopies } from "../../constants/categories";
import {
  browseHeadingStyle,
  categoryCardStyle,
  categoryGridStyle,
  categoryItemStyle,
  categoryMetaStyle,
  categoryNameStyle,
} from "./Browse.css";
import { ResultsList } from "../Search/components/ResultsList/ResultsList";
import { useSEO } from "../../hooks/useSEO";

const categoryIconSize = 32;

export function Browse() {
  const [searchParams] = useSearchParams();
  const [_, navigate] = useLocation();

  const category = searchParams.get("category")?.toUpperCase() as (typeof Categories)[number];
  if (category && !Categories.some((cat) => cat === category)) {
    navigate("/browse");
  }

  const categoryCopy = category ? CategoryCopies[category] : null;

  useSEO({
    title: categoryCopy ? `Browse ${categoryCopy.title}` : "Browse categories",
    description: categoryCopy
      ? `Browse ${categoryCopy.title} components from major Indian PC stores.`
      : "Browse PC component categories to find parts for your build.",
  });
  return (
    <>
      {category ? (
        <h1 className={browseHeadingStyle}>{CategoryCopies[category].title}.</h1>
      ) : (
        <>
          <h1 className={browseHeadingStyle}>Browse categories.</h1>

          <ul className={categoryGridStyle} aria-label="Categories">
            {Categories.map((category) => {
              const { icon: Icon, title } = CategoryCopies[category];
              return (
                <li key={category} className={categoryItemStyle}>
                  <Link
                    href={`/browse?category=${encodeURIComponent(category)}&page=1`}
                    className={categoryCardStyle}
                  >
                    <span className={categoryMetaStyle}>
                      <Icon size={categoryIconSize} aria-hidden="true" />
                    </span>
                    <span className={categoryNameStyle}>{title}</span>
                  </Link>
                </li>
              );
            })}
          </ul>
        </>
      )}

      <ResultsList />
    </>
  );
}
