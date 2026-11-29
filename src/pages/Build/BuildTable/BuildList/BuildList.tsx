import { Dot, XIcon, CheckIcon, BetweenHorizontalStart, SquareMousePointer } from "lucide-react";
import { buildLargePriceStyle } from "../BuildTable.css";
import {
  buildItemRowStyle,
  buildItemNameStyle,
  buildItemDetailsStyle,
  hideOnMobileStyle,
  dotsStyle,
  buildSmallPriceStyle,
  deleteButtonContainerStyle,
  deleteButtonStyle,
  buildIconStyle,
  buildListStyle,
} from "./BuildList.css";
import { useAtom } from "jotai";
import { Fragment, useState } from "react";
import { buildAtom } from "../../../../atoms/build";
import type { SearchResultItem } from "../../../Search/types/searchResult";
import { Categories, CategoryCopies, categoryLimits } from "../../../../constants/categories";
import { Link } from "wouter";

const dots = " . ".repeat(200);

export function BuildList() {
  const [build, setBuild] = useAtom(buildAtom);

  const [buildItemToBeRemoved, setBuildItemToBeRemoved] = useState<{
    category: SearchResultItem["category"];
    index: number;
  } | null>(null);

  const handleDeleteClick = (category: SearchResultItem["category"], index: number = 0) => {
    if (category === buildItemToBeRemoved?.category && index === buildItemToBeRemoved.index) {
      setBuild({ ...build, [category]: build[category].filter((_, itemIdx) => itemIdx !== index) });
      setBuildItemToBeRemoved(null);
    } else {
      setBuildItemToBeRemoved({ category, index });
    }
  };

  return (
    <ul className={buildListStyle}>
      {Categories.map((category) => {
        const itemsInCategory = build[category];

        const numberOfAdditionalItemsThatCanBeAdded =
          categoryLimits[category] - itemsInCategory.length;

        return (
          <Fragment key={category}>
            {/* List of items in this category */}
            {itemsInCategory.length ? (
              itemsInCategory.map((item, index) => {
                const isItemGoingToBeRemoved =
                  category === buildItemToBeRemoved?.category &&
                  index === buildItemToBeRemoved.index;

                const price = item.price <= 0 ? "N/A" : `₹${item.price.toLocaleString("en-IN")}`;
                return (
                  <Fragment key={`${category}-${item.id}-${index}`}>
                    <li className={buildItemRowStyle["itemExists"]}>
                      <div>
                        <div className={buildItemNameStyle}>{item.name}</div>

                        <div className={buildItemDetailsStyle}>
                          <span className="category-label">{item.category}</span>

                          <Dot className={hideOnMobileStyle} aria-hidden="true" />

                          <span>{item.store}</span>
                          <div className={dotsStyle} aria-hidden="true">
                            {dots}
                          </div>

                          <div className={buildSmallPriceStyle}>{price}</div>

                          <div className={deleteButtonContainerStyle}>
                            {isItemGoingToBeRemoved && (
                              <button
                                type="button"
                                className={deleteButtonStyle["confirm"]}
                                aria-label={`Confirm removing ${item.name} from build`}
                                onClick={() => handleDeleteClick(category, index)}
                              >
                                <CheckIcon className={buildIconStyle} aria-hidden="true" />
                              </button>
                            )}
                            <button
                              type="button"
                              className={
                                deleteButtonStyle[isItemGoingToBeRemoved ? "cancel" : "delete"]
                              }
                              aria-label={
                                isItemGoingToBeRemoved
                                  ? "Cancel removal"
                                  : `Remove ${item.name} from build`
                              }
                              onClick={() =>
                                isItemGoingToBeRemoved
                                  ? setBuildItemToBeRemoved(null)
                                  : handleDeleteClick(category, index)
                              }
                            >
                              <XIcon className={buildIconStyle} aria-hidden="true" />
                            </button>
                          </div>
                        </div>
                      </div>

                      <div className={buildLargePriceStyle}>{price}</div>
                    </li>

                    {numberOfAdditionalItemsThatCanBeAdded ? (
                      <li>
                        <Link
                          className={buildItemRowStyle["empty"]}
                          to={`/browse?category=${category.toLowerCase()}`}
                        >
                          <BetweenHorizontalStart className={buildIconStyle} aria-hidden="true" />
                          <span>
                            You can also add additional{" "}
                            <span className="category-label">
                              {" "}
                              {CategoryCopies[category].title}.
                            </span>
                          </span>
                        </Link>
                      </li>
                    ) : null}
                  </Fragment>
                );
              })
            ) : (
              <li>
                <Link
                  className={buildItemRowStyle["empty"]}
                  to={`/browse?category=${category.toLowerCase()}`}
                >
                  <SquareMousePointer className={buildIconStyle} aria-hidden="true" />
                  <span>
                    Click here to browse{" "}
                    <span className="category-label">{CategoryCopies[category].title}.</span>
                  </span>
                </Link>
              </li>
            )}
          </Fragment>
        );
      })}
    </ul>
  );
}
