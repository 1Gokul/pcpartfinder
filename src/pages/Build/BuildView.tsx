import { Check, ClipboardCheck, ClipboardCopy, Import, Link2 } from "lucide-react";
import { useSetAtom } from "jotai";
import { useEffect, useRef, useState } from "react";
import { toast } from "sonner";
import { useLocation, useParams } from "wouter";
import { useHistoryState } from "wouter/use-browser-location";
import { buildAtom } from "../../atoms/build";
import { Categories, categoryLimits } from "../../constants/categories";
import {
  barcode,
  buildLargePriceStyle,
  buildTableContainerStyle,
  buildTableStyle,
  starSeparator,
  totalCostStyle,
} from "./BuildTable/BuildTable.css";
import { BuildDisclaimers } from "./BuildDisclaimers";
import { BuildItemRow } from "./BuildTable/BuildList/BuildItemRow";
import { buildListStyle } from "./BuildTable/BuildList/BuildList.css";
import {
  buildViewActionBarStyle,
  buildViewActionSectionStyle,
  buildViewDisclaimerStyle,
  buildViewHeadingStyle,
  buildViewStatusStyle,
  buildViewTimestampStyle,
  buildViewWarningStyle,
} from "./BuildView.css";
import { copyLinkButtonStyle, copyMarkdownButtonStyle, publishButtonStyle } from "./Build.css";
import { useGetBuild } from "./hooks/useGetBuild";
import { createMarkdownTable } from "./utils/markdown";
import type { PublishedBuild } from "./types/build";
import type { BuildAtomType } from "../../types/build";
import { useSEO } from "../../hooks/useSEO";
import { visuallyHidden } from "../../styles/common.css";

const stars = " * ".repeat(100);
const ONE_WEEK_MS = 7 * 24 * 60 * 60 * 1000;
const TWO_WEEKS_MS = 2 * ONE_WEEK_MS;

const isRecentlyFound = (lastFound: string | null | undefined, now: number) => {
  if (!lastFound) {
    return false;
  }

  const lastFoundTime = Date.parse(lastFound);

  return Number.isFinite(lastFoundTime) && now - lastFoundTime <= ONE_WEEK_MS;
};

export function BuildView() {
  const { id } = useParams<{ id: string }>();
  const historyState = useHistoryState<PublishedBuild | null>();
  const [, navigate] = useLocation();
  const setBuild = useSetAtom(buildAtom);

  const [copied, setCopied] = useState<"link" | "markdown" | null>(null);
  const copiedResetTimeout = useRef<number | undefined>(undefined);

  useEffect(() => () => window.clearTimeout(copiedResetTimeout.current), []);

  const markCopied = (target: "link" | "markdown") => {
    setCopied(target);
    window.clearTimeout(copiedResetTimeout.current);
    copiedResetTimeout.current = window.setTimeout(() => setCopied(null), 3000);
  };

  const buildFromState = historyState?.id === id ? historyState : null;

  const { data, isLoading, isError } = useGetBuild(buildFromState ? undefined : id);
  const publishedBuild = buildFromState ?? data;

  const total = publishedBuild
    ? Categories.reduce(
        (buildTotal, category) =>
          buildTotal +
          (publishedBuild.build[category] ?? []).reduce(
            (categoryTotal, item) => categoryTotal + (item.price ?? 0),
            0,
          ),
        0,
      )
    : 0;

  useSEO({
    title: publishedBuild ? publishedBuild.name : "Build",
    description: publishedBuild
      ? `View ${publishedBuild.name} - a custom PC build with ${
          Categories.filter((cat) => (publishedBuild.build[cat] ?? []).length > 0).length
        } components. Total: ₹${total.toLocaleString("en-IN")}.`
      : "View a published custom PC build.",
    ogType: "article",
  });

  if (isLoading) {
    return (
      <p className={buildViewStatusStyle} role="status">
        Loading build...
      </p>
    );
  }

  if (isError || !publishedBuild) {
    return (
      <p className={buildViewStatusStyle} role="alert">
        Could not find that build.
      </p>
    );
  }

  const { build, name } = publishedBuild;

  const createdAtTime = publishedBuild.createdAt
    ? Date.parse(publishedBuild.createdAt)
    : Number.NaN;
  const formattedCreatedAt = Number.isFinite(createdAtTime)
    ? new Intl.DateTimeFormat("en-IN", {
        dateStyle: "medium",
        timeStyle: "short",
        timeZone: "Asia/Kolkata",
      }).format(createdAtTime)
    : null;
  const now = Date.now();
  const buildAge = Number.isFinite(createdAtTime) ? now - createdAtTime : null;
  const isMoreThanTwoWeeksOld = buildAge !== null && buildAge > TWO_WEEKS_MS;
  const canUseBuild = buildAge !== null && buildAge <= ONE_WEEK_MS;
  const hasUnavailableComponents = Categories.some((category) =>
    (build[category] ?? []).some((item) => !isRecentlyFound(item.lastFound, now)),
  );

  const handleUseBuild = () => {
    if (!canUseBuild) {
      return;
    }

    const copiedBuild = Categories.reduce<BuildAtomType>((acc, category) => {
      acc[category] = (build[category] ?? [])
        .filter((item) => isRecentlyFound(item.lastFound, now))
        .slice(0, categoryLimits[category]);
      return acc;
    }, {} as BuildAtomType);

    setBuild(copiedBuild);
    toast.success("Build copied to your build page.");
    navigate("/build");
  };

  const handleCopyLink = async () => {
    try {
      await navigator.clipboard.writeText(window.location.href);
      markCopied("link");
    } catch {
      toast.error("Could not copy the link to your clipboard.");
    }
  };

  const handleCopyAsMarkdown = async () => {
    try {
      await navigator.clipboard.writeText(createMarkdownTable(build, name));
      markCopied("markdown");
    } catch {
      toast.error("Could not copy the build to your clipboard.");
    }
  };

  return (
    <>
      <section className={buildTableContainerStyle}>
        <div className={buildTableStyle}>
          <h1 className={buildViewHeadingStyle}>{name}</h1>

          {formattedCreatedAt && (
            <p className={buildViewTimestampStyle}>
              Published{" "}
              <time dateTime={publishedBuild.createdAt ?? undefined}>{formattedCreatedAt}</time> IST
            </p>
          )}

          {isMoreThanTwoWeeksOld && (
            <p className={buildViewWarningStyle} role="note">
              This build is more than 2 weeks old. Some components may not be available.
            </p>
          )}

          {Categories.map((category) => {
            const items = build[category] ?? [];

            if (items.length === 0) {
              return null;
            }

            return (
              <ul key={category} className={buildListStyle}>
                {items.map((item, index) => (
                  <BuildItemRow
                    key={`${category}-${item.id}-${index}`}
                    item={item}
                    showPriceChange
                  />
                ))}
              </ul>
            );
          })}

          <div className={starSeparator} aria-hidden="true">
            {stars}
          </div>

          <p className={totalCostStyle}>
            <span className="total-title">Total:</span>

            <span className={buildLargePriceStyle}>{"₹" + total.toLocaleString("en-IN")}</span>
          </p>
          <p className={barcode}>{publishedBuild.id}</p>
          <BuildDisclaimers />
        </div>
      </section>

      <div className={buildViewActionSectionStyle}>
        <div className={buildViewActionBarStyle}>
          <button
            type="button"
            className={publishButtonStyle}
            disabled={!canUseBuild}
            aria-disabled={!canUseBuild}
            aria-describedby={hasUnavailableComponents ? "build-view-disclaimer" : undefined}
            title={
              canUseBuild
                ? undefined
                : "This build is more than a week old and can no longer be copied."
            }
            onClick={handleUseBuild}
          >
            Import this build
            <Import size={20} strokeWidth={1.5} aria-hidden="true" />
          </button>

          <button
            type="button"
            className={copyLinkButtonStyle}
            onClick={() => void handleCopyLink()}
          >
            {copied === "link" ? "Copied!" : "Copy link"}
            {copied === "link" ? (
              <Check size={20} strokeWidth={1.5} aria-hidden="true" />
            ) : (
              <Link2 size={20} strokeWidth={1.5} aria-hidden="true" />
            )}
          </button>

          <button
            type="button"
            className={copyMarkdownButtonStyle}
            onClick={() => void handleCopyAsMarkdown()}
          >
            {copied === "markdown" ? "Copied!" : "Copy as markdown"}
            {copied === "markdown" ? (
              <ClipboardCheck size={20} strokeWidth={1.5} aria-hidden="true" />
            ) : (
              <ClipboardCopy size={20} strokeWidth={1.5} aria-hidden="true" />
            )}
          </button>

          <span role="status" className={visuallyHidden}>
            {copied === "link"
              ? "Link copied to clipboard"
              : copied === "markdown"
                ? "Build copied to clipboard as markdown"
                : ""}
          </span>
        </div>

        {hasUnavailableComponents && (
          <p id="build-view-disclaimer" className={buildViewDisclaimerStyle} role="note">
            Components no longer found in the database in the past week will not be copied into your
            build.
          </p>
        )}
      </div>
    </>
  );
}
