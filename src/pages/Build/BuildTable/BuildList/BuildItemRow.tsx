import { Dot } from "lucide-react";
import type { ReactNode } from "react";
import type { SearchResultItem } from "../../../Search/types/searchResult";
import { buildLargePriceStyle } from "../BuildTable.css";
import {
  buildItemRowStyle,
  buildItemNameStyle,
  buildItemDetailsStyle,
  hideOnMobileStyle,
  dotsStyle,
  buildSmallPriceStyle,
} from "./BuildList.css";

const dots = " . ".repeat(200);

export const formatBuildItemPrice = (price: number) =>
  price <= 0 ? "N/A" : `₹${price.toLocaleString("en-IN")}`;

export function BuildItemRow({
  item,
  actions,
}: {
  item: SearchResultItem;
  actions?: ReactNode;
}) {
  const price = formatBuildItemPrice(item.price);

  return (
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

          {actions}
        </div>
      </div>

      <div className={buildLargePriceStyle}>{price}</div>
    </li>
  );
}
