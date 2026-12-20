import { globalStyle } from "@vanilla-extract/css";
import { fonts, vars } from "./theme.css";

// Sonner styles its toasts with `[data-sonner-toast][data-styled='true']`,
// so every override here adds the toaster ancestor to win on specificity.
const toast = "[data-sonner-toaster] [data-sonner-toast][data-styled='true']";

globalStyle(toast, {
  padding: "1rem 1.25rem",
  borderRadius: 0,
  border: `${vars.border.width} ${vars.border.style} ${vars.colour.primary}`,
  backgroundColor: vars.colour.bg,
  color: vars.colour.primary,
  fontFamily: fonts.base,
  fontSize: vars.text.base,
  gap: "0.75rem",
  boxShadow: `0.45rem 0.45rem 0 ${vars.colour.shadow}`,
});

globalStyle(`${toast} [data-title]`, {
  fontWeight: 600,
  lineHeight: 1.4,
  color: "inherit",
});

globalStyle(`${toast} [data-description]`, {
  fontSize: vars.text.sm,
  lineHeight: 1.5,
  color: vars.colour.muted,
});

globalStyle(`${toast} [data-icon]`, {
  alignSelf: "flex-start",
  marginTop: "0.15rem",
});

globalStyle(`${toast} [data-close-button]`, {
  borderRadius: 0,
  border: `2px solid ${vars.colour.primary}`,
  backgroundColor: vars.colour.bg,
  color: vars.colour.primary,
});

globalStyle(`${toast}[data-type='success']`, {
  boxShadow: `0.45rem 0.45rem 0 ${vars.colour.shadow}`,
});

globalStyle(`${toast}[data-type='info']`, {
  boxShadow: `0.45rem 0.45rem 0 ${vars.colour.shadow}`,
});

globalStyle(`${toast}[data-type='warning']`, {
  boxShadow: `0.45rem 0.45rem 0 ${vars.colour.shadow}`,
});

globalStyle(`${toast}[data-type='error']`, {
  backgroundColor: vars.colour.redBg,
  boxShadow: `0.45rem 0.45rem 0 ${vars.colour.shadow}`,
});

// Sonner slides, fades and spins things by default; the site's look is flat,
// so the `html` ancestor is used to outrank its own transitions.
const toaster = "html [data-sonner-toaster]";
const anyToast = `${toaster} [data-sonner-toast]`;

globalStyle(toaster, { transition: "none" });

globalStyle(anyToast, {
  transition: "none",
  animation: "none",
});

globalStyle(`${anyToast} > *`, {
  transition: "none",
  animation: "none",
});

globalStyle(`${toaster} .sonner-loading-bar`, { animation: "none" });
