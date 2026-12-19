import { Link, useLocation, useSearchParams } from "wouter";
import { useState } from "react";
import {
  desktopNavLinkStyle,
  desktopNavStyle,
  headerContainerStyle,
  headerLogoStyle,
  headerWrapperStyle,
  mobileMenuButtonStyle,
  mobileNavContainerStyle,
  mobileNavLinkStyle,
  mobileThemeToggleStyle,
  themeToggleStyle,
} from "./Header.css";
import logo from "../../assets/logo.svg?inline";
import { navLinks } from "./constants";
import { GridLinesHorizontal, MoonStar, Sun, XIcon } from "lucide-react";
import { getPreferredTheme, setTheme, type Theme } from "../../utils/theme";

export function Header() {
  const [isMobileNavOpen, setIsMobileNavOpen] = useState(false);
  const [theme, setThemeState] = useState<Theme>(getPreferredTheme);
  const [location] = useLocation();
  const [searchParams] = useSearchParams();

  /**
   * The header becomes compact (logo removed, nav aligned right) on the /search page
   * if the user has not searched for anything yet
   */
  const isCompact = location === "/search" && !searchParams.get("query");
  const visibleNavLinks = isCompact ? navLinks.filter(({ title }) => title !== "Search") : navLinks;

  const toggleMobileNav = () => {
    setIsMobileNavOpen((prev) => !prev);
  };

  const toggleColourTheme = () => {
    const nextTheme = theme === "dark" ? "light" : "dark";
    setTheme(nextTheme);
    setThemeState(nextTheme);
  };

  const isCurrentRoute = (route: string) =>
    route === "/build" ? location.startsWith("/build") : location === route;

  return (
    <header className={headerWrapperStyle}>
      <div className={headerContainerStyle[isCompact ? "compact" : "default"]}>
        {!isCompact && (
          <img
            src={logo}
            alt="PC Part Finder"
            width={1015}
            height={157}
            className={headerLogoStyle}
          />
        )}

        <nav className={desktopNavStyle} aria-label="Main">
          {visibleNavLinks.map(({ title, route }) => (
            <Link
              key={`navlink-${title}`}
              href={route}
              className={desktopNavLinkStyle}
              aria-current={isCurrentRoute(route) ? "page" : undefined}
            >
              {title}
            </Link>
          ))}
        </nav>

        <button
          className={mobileMenuButtonStyle}
          onClick={toggleMobileNav}
          aria-label={isMobileNavOpen ? "Close menu" : "Open menu"}
          aria-expanded={isMobileNavOpen}
          aria-controls="mobile-nav"
        >
          {isMobileNavOpen ? (
            <XIcon width="2rem" aria-hidden="true" />
          ) : (
            <GridLinesHorizontal width="2rem" aria-hidden="true" />
          )}
        </button>

        <button
          className={themeToggleStyle}
          onClick={toggleColourTheme}
          aria-label={`Switch to ${theme === "dark" ? "light" : "dark"} mode`}
        >
          {theme === "dark" ? (
            <MoonStar width="1.5rem" aria-hidden="true" />
          ) : (
            <Sun width="1.5rem" aria-hidden="true" />
          )}
        </button>
      </div>

      <nav
        id="mobile-nav"
        aria-label="Mobile"
        inert={!isMobileNavOpen}
        className={mobileNavContainerStyle[isMobileNavOpen ? "open" : "default"]}
      >
        {visibleNavLinks.map(({ title, route }) => (
          <Link
            key={`mobile-navlink-${title}`}
            href={route}
            className={mobileNavLinkStyle}
            aria-current={isCurrentRoute(route) ? "page" : undefined}
            onClick={() => setIsMobileNavOpen(false)}
          >
            {title}
          </Link>
        ))}
        <button
          type="button"
          className={mobileThemeToggleStyle}
          onClick={() => {
            toggleColourTheme();
            setIsMobileNavOpen(false);
          }}
          aria-label={`Switch to ${theme === "dark" ? "light" : "dark"} mode`}
        >
          {theme === "dark" ? (
            <MoonStar width="1.5rem" aria-hidden="true" />
          ) : (
            <Sun width="1.5rem" aria-hidden="true" />
          )}
          {theme === "dark" ? "Light" : "Dark"}
        </button>
      </nav>
    </header>
  );
}
