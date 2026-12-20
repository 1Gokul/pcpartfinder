import { globalStyle, style } from "@vanilla-extract/css";
import { breakpoints, fonts, vars } from "../../styles/theme.css";

export const buildsStatusStyle = style({
  margin: "3rem auto",
  textAlign: "center",
  fontFamily: fonts.mono,
  fontSize: "1.125rem",
});

export const buildsListContainerStyle = style({
  margin: "0 0 2rem",
  padding: 0,
  listStyle: "none",
  boxShadow: `0.5rem 0.5rem 0 ${vars.colour.shadow}`,
});

export const buildsListItemStyle = style({
  borderStyle: "solid",
  borderColor: vars.colour.primary,
  borderWidth: 0,
  selectors: {
    "&:nth-child(even)": {
      backgroundColor: vars.colour.accent,
    },
    "&:first-child": {
      borderTopWidth: "3px",
    },
    "&:last-child": {
      borderBottomWidth: "3px",
    },
  },
});

export const buildRowStyle = style({
  display: "grid",
  gridTemplateColumns: "1fr",
  alignItems: "center",
  borderWidth: "0 3px",
  borderStyle: "solid",
  borderColor: vars.colour.primary,
  fontWeight: 500,
  "@media": {
    [breakpoints.desktop]: {
      gridTemplateColumns: "8fr 5fr",
    },
    [breakpoints.wide]: {
      fontSize: "1.125rem",
    },
  },
});

export const buildRowNameCellStyle = style({
  display: "flex",
  flexDirection: "column",
  gap: "0.25rem",
  minWidth: 0,
  padding: "1rem 1rem 0.5rem",
  "@media": {
    [breakpoints.desktop]: {
      padding: "1.25rem",
    },
    [breakpoints.wide]: {
      padding: "1.5rem",
    },
  },
});

export const buildRowNameLinkStyle = style({
  display: "block",
  color: vars.colour.primary,
  "@media": {
    [breakpoints.desktop]: {
      textUnderlineOffset: "0.5rem",
      ":hover": {
        textDecoration: "underline",
        color: vars.colour.accentTextHover,
        textUnderlineOffset: "0.75rem",
      },
    },
  },
});

export const buildRowComponentsStyle = style({
  display: "none",
  margin: 0,
  padding: 0,
  listStyle: "none",
  fontSize: "0.75rem",
  lineHeight: 1.35,
  color: vars.colour.secondary,
  "@media": {
    [breakpoints.desktop]: {
      display: "flex",
      flexDirection: "column",
      marginTop: "0.75rem",
      gap: "0.5rem",
    },
  },
});

export const buildRowComponentCategoryStyle = style({
  fontFamily: fonts.mono,
  color: vars.colour.muted,
  textTransform: "uppercase",
  letterSpacing: "0.04em",
  marginRight: "0.25rem",
});

export const buildRowDetailGridStyle = style({
  display: "grid",
  gridTemplateColumns: "1fr 1fr",
  alignItems: "center",
  justifyContent: "center",
  height: "100%",
});

export const buildRowPriceStyle = style({
  fontFamily: fonts.mono,
  textAlign: "center",
});

export const viewBuildButtonStyle = style({
  appearance: "none",
  backgroundClip: "padding-box",
  display: "flex",
  alignItems: "center",
  gap: "0.25rem",
  borderStyle: "solid",
  borderColor: "transparent",
  borderWidth: "3px 0 3px 3px",
  margin: 0,
  padding: "0.5rem",
  justifyContent: "center",
  height: "100%",
  ":hover": {
    backgroundColor: vars.colour.accentHover,
    borderColor: vars.colour.primary,
  },
  ":active": {
    backgroundColor: vars.colour.accentHover,
  },
  "@media": {
    [breakpoints.desktop]: {
      padding: "0",
    },
  },
});

globalStyle(`${buildsListItemStyle}:first-child ${viewBuildButtonStyle}`, {
  "@media": {
    [breakpoints.desktop]: {
      borderTopWidth: 0,
    },
  },
});

globalStyle(`${buildsListItemStyle}:last-child ${viewBuildButtonStyle}`, {
  borderBottomWidth: 0,
});

export const buildsPaginationGridStyle = style({
  display: "grid",
  gridTemplateColumns: "repeat(auto-fit, minmax(50px, 1fr))",
  gap: "0.5rem",
  height: "2.5rem",
  width: "100%",
  marginBlock: "1rem 1.5rem",
  "@media": {
    [breakpoints.mobile]: { gridTemplateColumns: "repeat(9, 1fr)" },
  },
});
