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
  buildSmallPriceContainerStyle,
  buildLargePriceContainerStyle,
  buildPriceChangeStyle,
} from "./BuildList.css";

const dots = " . ".repeat(200);

export const formatBuildItemPrice = (price: number) =>
  price <= 0 ? "N/A" : `₹${price.toLocaleString("en-IN")}`;

const formatPriceChange = (difference: number) =>
  `${difference > 0 ? "+" : "-"}₹${Math.abs(difference).toLocaleString("en-IN")}`;

export function BuildItemRow({
  item,
  actions,
  showPriceChange = false,
}: {
  item: SearchResultItem;
  actions?: ReactNode;
  showPriceChange?: boolean;
}) {
  const price = formatBuildItemPrice(item.price);
  const currentPrice = showPriceChange ? item.currentPrice : undefined;
  const priceDifference =
    typeof currentPrice === "number" &&
    Number.isFinite(currentPrice) &&
    currentPrice > 0 &&
    item.price > 0
      ? currentPrice - item.price
      : 0;

  const priceChange =
    priceDifference !== 0 ? (
      <span
        className={buildPriceChangeStyle[priceDifference > 0 ? "increase" : "decrease"]}
        aria-label={
          priceDifference > 0
            ? `Price increased by ₹${Math.abs(priceDifference).toLocaleString("en-IN")}`
            : `Price decreased by ₹${Math.abs(priceDifference).toLocaleString("en-IN")}`
        }
      >
        {formatPriceChange(priceDifference)}
      </span>
    ) : null;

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

          <div className={buildSmallPriceContainerStyle}>
            <div className={buildSmallPriceStyle}>{price}</div>
            {priceChange}
          </div>

          {actions}
        </div>
      </div>

      <div className={buildLargePriceContainerStyle}>
        <div className={buildLargePriceStyle}>{price}</div>
        {priceChange}
      </div>
    </li>
  );
}
