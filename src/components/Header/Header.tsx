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
  themeToggleStyle,
} from "./Header.css";
import logo from "../../assets/logo.svg";
import { navLinks } from "./constants";
import { MenuIcon, MoonStar, Sun, XIcon } from "lucide-react";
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
  const visibleNavLinks = isCompact
    ? navLinks.filter(({ title }) => title !== "Search")
    : navLinks;

  const toggleMobileNav = () => {
    setIsMobileNavOpen((prev) => !prev);
  };

  const toggleColourTheme = () => {
    const nextTheme = theme === "dark" ? "light" : "dark";
    setTheme(nextTheme);
    setThemeState(nextTheme);
  };

  return (
    <header className={headerWrapperStyle}>
      <div className={headerContainerStyle[isCompact ? "compact" : "default"]}>
        {!isCompact && <img src={logo} className={headerLogoStyle} />}

        <div className={desktopNavStyle}>
          {visibleNavLinks.map(({ title, route }) => (
            <Link key={`navlink-${title}`} href={route} className={desktopNavLinkStyle}>
              {title}
            </Link>
          ))}
        </div>

        <button
          className={mobileMenuButtonStyle}
          onClick={toggleMobileNav}
          aria-label="Toggle mobile menu"
          aria-expanded={isMobileNavOpen}
        >
          {isMobileNavOpen ? <XIcon width="2rem" /> : <MenuIcon width="2rem" />}
        </button>

        <button
          className={themeToggleStyle}
          onClick={toggleColourTheme}
          aria-label={`Switch to ${theme === "dark" ? "light" : "dark"} mode`}
        >
          {theme === "dark" ? <MoonStar width="1.5rem" /> : <Sun width="1.5rem" />}
        </button>
      </div>

      <nav className={mobileNavContainerStyle[isMobileNavOpen ? "open" : "default"]}>
        {visibleNavLinks.map(({ title, route }) => (
          <Link
            key={`mobile-navlink-${title}`}
            href={route}
            className={mobileNavLinkStyle}
            onClick={() => setIsMobileNavOpen(false)}
          >
            {title}
          </Link>
        ))}
      </nav>
    </header>
  );
}
