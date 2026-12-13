import { globalStyle, style } from "@vanilla-extract/css";
import { skeletonStyle } from "../../../../styles/skeleton.css";
import { breakpoints, vars } from "../../../../styles/theme.css";
import { resultItemAddToBuildButtonStyle } from "./ResultItem/ResultItem.css";

export const resultListContainerStyle = style({
  margin: "0 0 2rem",
  padding: 0,
  listStyle: "none",
  boxShadow: `0.5rem 0.5rem 0 ${vars.colour.shadow}`,
});

export const resultItemLiStyle = style({
  borderStyle: "solid",
  borderColor: vars.colour.primary,
  borderWidth: 0,
  selectors: {
    "&:nth-child(even)": {
      backgroundColor: vars.colour.accent,
    },
    "&:nth-child(odd)": {
      backgroundColor: vars.colour.paper,
    },
    "&:first-child": {
      borderTopWidth: "3px",
    },
    "&:last-child": {
      borderBottomWidth: "3px",
    },
  },
});

/**
 * The first/last row frame borders now live on the `li` (the real siblings
 * inside the `ul`), so the add-to-build button needs its own frame edge
 * removed there instead of on the container div.
 */
globalStyle(`${resultItemLiStyle}:first-child ${resultItemAddToBuildButtonStyle}`, {
  "@media": {
    [breakpoints.desktop]: {
      borderTopWidth: 0,
    },
  },
});

globalStyle(`${resultItemLiStyle}:last-child ${resultItemAddToBuildButtonStyle}`, {
  borderBottomWidth: 0,
});

export const resultsTextSkeletonStyle = style([
  skeletonStyle,
  { width: "25%", height: "1.25rem", margin: "1rem 0" },
]);

export const resultsItemSkeletonStyle = style([
  skeletonStyle,
  { display: "block", marginTop: "0.5rem", width: "100%", height: "3.875rem" },
]);

export const resultsListSkeletonContainerStyle = style({
  width: "100%",
  height: "6.5rem",
  "@media": {
    [breakpoints.tablet]: {
      height: "4.5rem",
    },
  },
});

export const resultFilterSkeletonStyle = style([
  skeletonStyle,
  { display: "block", minHeight: "2.5rem", width: "10rem" },
]);
