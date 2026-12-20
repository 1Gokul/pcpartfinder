import type { ReactNode } from "react";
import { browseHeadingStyle } from "../Browse/Browse.css";
import { visuallyHidden } from "../../styles/common.css";
import { darkColour, lightColour } from "../../styles/theme.css";
import { getContrastingTextColour, hexToOklch } from "../../utils/colour";
import * as styles from "./DesignSystem.css";
import { useSEO } from "../../hooks/useSEO";

type SectionProps = {
  title: string;
  children: ReactNode;
};

function Section({ title, children }: SectionProps) {
  return (
    <section className={styles.sectionStyle}>
      <h2 className={styles.sectionTitleStyle}>{title}</h2>
      {children}
    </section>
  );
}

const textColours = [
  { token: "primary", use: "Default text", className: styles.textPrimaryStyle },
  { token: "secondary", use: "Supporting copy", className: styles.textSecondaryStyle },
  { token: "muted", use: "Hints and metadata", className: styles.textMutedStyle },
  { token: "accentTextHover", use: "Links and emphasis", className: styles.textAccentStyle },
  { token: "red", use: "Errors or outgoing item", className: styles.textErrorStyle },
];

const swatches = [
  "bg",
  "primary",
  "secondary",
  "muted",
  "accent",
  "accentHover",
  "red",
  "gold",
] as const;

type SwatchToken = (typeof swatches)[number];

function formatSwatch(hex: string, fallbackText: string) {
  return {
    hex: hex ? hex.toUpperCase() : "transparent",
    oklch: hexToOklch(hex) ?? "transparent",
    text: getContrastingTextColour(hex, fallbackText),
  };
}

function getSwatchValues(token: SwatchToken) {
  return {
    light: formatSwatch(lightColour[token], lightColour.primary),
    dark: formatSwatch(darkColour[token], darkColour.primary),
  };
}

const buttonStates = [
  { label: "Default", state: undefined, disabled: false },
  { label: "Hover", state: "hover", disabled: false },
  { label: "Active", state: "active", disabled: false },
  { label: "Focus", state: "focus", disabled: false },
  { label: "Disabled", state: undefined, disabled: true },
] as const;

const linkStates = [
  { label: "Default", state: undefined },
  { label: "Hover", state: "hover" },
  { label: "Active", state: "active" },
  { label: "Focus", state: "focus" },
] as const;

export function DesignSystem() {
  useSEO({
    title: "Design system",
    description:
      "PC Part Finder design system documentation including typography, colors, buttons, links, and form inputs.",
  });
  return (
    <div className={styles.pageStyle}>
      <header className={styles.headerStyle}>
        <h1 className={browseHeadingStyle}>Design system.</h1>
        <p className={styles.introStyle}>
          I chose green for the theme of this site to resemble the green of a motherboard. A lot of
          the site has empty boxes with no backgrounds and thick borders to resemble the circuit
          traces around the motherboard.
        </p>
        <p className={styles.introStyle}>
          I tried to go with a neo-brutalist look with the site with thick borders and hard shadows.
          I eventually gave up with using the same shadows in white for dark mode as it looked too
          harsh on the eyes. So dark mode just has borders and no shadows.
        </p>
        <p className={styles.introStyle}>
          Animations don't have any easing and just snap to their colour or position. I liked how it
          felt.
        </p>
      </header>
      <Section title="Typography">
        <div className={styles.stackStyle}>
          <p className={styles.introStyle}>
            The main font used for headings and body is Mona Sans. I liked how round and thin the
            glyphs were.
          </p>
          <div className={styles.typeRowStyle}>
            <span className={styles.displayStyle}>Display heading</span>
            <span className={styles.typeMetaStyle}>display / 3rem / 800</span>
          </div>
          <div className={styles.typeRowStyle}>
            <span className={styles.headingStyle}>Heading</span>
            <span className={styles.typeMetaStyle}>2xl / 1.5rem / 800</span>
          </div>
          <div className={styles.typeRowStyle}>
            <span className={styles.subheadingStyle}>Subheading</span>
            <span className={styles.typeMetaStyle}>xl / 1.25rem / 700</span>
          </div>
          <div className={styles.typeRowStyle}>
            <span className={styles.bodyStyle}>Body text.</span>
            <span className={styles.typeMetaStyle}>base / 1rem / 500</span>
          </div>
          <div className={styles.typeRowStyle}>
            <span className={styles.smallStyle}>Small text for metadata</span>
            <span className={styles.typeMetaStyle}>sm / 0.875rem / 500</span>
          </div>
        </div>
      </Section>
      <Section title="Text colours">
        <div className={styles.stackStyle}>
          {textColours.map((colour) => (
            <div key={colour.token} className={styles.textColourRowStyle}>
              <span className={`${styles.textColourSampleStyle} ${colour.className}`}>
                {colour.use}
              </span>
              <span className={styles.textColourNameStyle}>{colour.token}</span>
            </div>
          ))}
        </div>
      </Section>
      <Section title="Monospace">
        <div className={styles.stackStyle}>
          <p className={styles.introStyle}>
            I chose{" "}
            <a
              href="https://departuremono.com/"
              target="_blank"
              rel="noreferrer"
              className={styles.linkStyle}
            >
              Departure Mono
              <span className={visuallyHidden}> (opens in a new tab)</span>
            </a>{" "}
            for prices, specs and identifiers. This is a very cool-looking pixel font. It looks
            perfect on the paper bill in the build page.
          </p>
          <div className={styles.stackStyle}>
            <div className={styles.monospaceRowStyle}>
              <span className={styles.inlineCodeStyle}>₹37,499</span>
              <span className={styles.textColourNameStyle}>Price</span>
            </div>
            <div className={styles.monospaceRowStyle}>
              <span className={styles.inlineCodeStyle}>MOBO</span>
              <span className={styles.textColourNameStyle}>Category</span>
            </div>
          </div>
        </div>
      </Section>
      <Section title="Barcode">
        <div className={styles.stackStyle}>
          <p className={styles.introStyle}>
            As the builds are shown as a paper bill, I showed the build id in a barcode font for
            some extra oomph if you may. The font I used is{" "}
            <a
              href="https://graphicore.github.io/librebarcode/documentation/code128.html"
              target="_blank"
              rel="noreferrer"
              className={styles.linkStyle}
            >
              Libre Barcode 128
              <span className={visuallyHidden}> (opens in a new tab)</span>
            </a>
            .
          </p>
          <div className={styles.stackStyle}>
            <div className={styles.monospaceRowStyle}>
              <span className={styles.barcodeSampleStyle}>hero-of-kvatch</span>
              <span className={styles.textColourNameStyle}>hero-of-kvatch</span>
            </div>
            <div className={styles.monospaceRowStyle}>
              <span className={styles.barcodeSampleStyle}>this-is-snake</span>
              <span className={styles.textColourNameStyle}>this-is-snake</span>
            </div>
          </div>
        </div>
      </Section>
      <Section title="Colour">
        <div className={styles.swatchGridStyle}>
          {swatches.map((token) => {
            const values = getSwatchValues(token);

            return (
              <div key={token} className={styles.swatchStyle}>
                <div className={`${styles.swatchBlockStyle} ${styles.swatchColourStyle[token]}`}>
                  <div
                    className={`${styles.swatchValuesStyle} ${styles.swatchValuesLightStyle}`}
                    style={{ color: values.light.text }}
                  >
                    <span>{values.light.hex}</span>
                    <span>{values.light.oklch}</span>
                  </div>
                  <div
                    className={`${styles.swatchValuesStyle} ${styles.swatchValuesDarkStyle}`}
                    style={{ color: values.dark.text }}
                  >
                    <span>{values.dark.hex}</span>
                    <span>{values.dark.oklch}</span>
                  </div>
                </div>
                <span className={styles.swatchLabelStyle}>{token}</span>
              </div>
            );
          })}
        </div>
      </Section>
      <Section title="Buttons">
        <p className={styles.bodyStyle}>
          Buttons have shadows only in light mode. On hover they move up using translate().
        </p>
        <div className={styles.rowStyle}>
          {buttonStates.map((item) => (
            <div key={item.label} className={styles.demoItemStyle}>
              <button
                type="button"
                className={styles.buttonStyle}
                data-state={item.state}
                disabled={item.disabled}
              >
                Button
              </button>
              <span className={styles.demoLabelStyle}>{item.label}</span>
            </div>
          ))}
        </div>
      </Section>
      <Section title="Links">
        <div className={styles.rowStyle}>
          {linkStates.map((item) => (
            <div key={item.label} className={styles.demoItemStyle}>
              <a
                href="#"
                className={styles.linkStyle}
                data-state={item.state}
                onClick={(event) => event.preventDefault()}
              >
                Link
              </a>
              <span className={styles.demoLabelStyle}>{item.label}</span>
            </div>
          ))}
        </div>
      </Section>
      <Section title="Form input">
        <div className={styles.fieldStyle}>
          <label className={styles.labelStyle} htmlFor="design-system-input">
            Search
          </label>
          <input
            id="design-system-input"
            className={styles.inputStyle}
            placeholder="RTX 4070 Super"
          />
        </div>
        <div className={styles.fieldStyle}>
          <label className={styles.labelStyle} htmlFor="design-system-input-error">
            Search
          </label>
          <input
            id="design-system-input-error"
            className={styles.inputStyle}
            defaultValue="RTX 5090 Ti"
            aria-invalid="true"
            aria-describedby="design-system-input-error-message"
          />
          <span id="design-system-input-error-message" className={styles.errorTextStyle}>
            No parts found for that search.
          </span>
        </div>
        <div className={styles.fieldStyle}>
          <label className={styles.labelStyle} htmlFor="design-system-input-disabled">
            Disabled
          </label>
          <input
            id="design-system-input-disabled"
            className={styles.inputStyle}
            value="Unavailable"
            readOnly
            disabled
          />
        </div>
      </Section>
    </div>
  );
}
