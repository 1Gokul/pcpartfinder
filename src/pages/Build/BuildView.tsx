import { ArrowUpRight } from "lucide-react";
import { useSetAtom } from "jotai";
import { toast } from "sonner";
import { useLocation, useParams } from "wouter";
import { useHistoryState } from "wouter/use-browser-location";
import { buildAtom, buildNameAtom } from "../../atoms/build";
import { Categories, categoryLimits } from "../../constants/categories";
import {
  buildLargePriceStyle,
  buildTableContainerStyle,
  buildTableStyle,
  compatibilityDisclaimerStyle,
  starSeparator,
  totalCostStyle,
} from "./BuildTable/BuildTable.css";
import { BuildItemRow } from "./BuildTable/BuildList/BuildItemRow";
import { buildListStyle } from "./BuildTable/BuildList/BuildList.css";
import {
  buildViewActionsStyle,
  buildViewEmptyStyle,
  buildViewHeadingStyle,
  buildViewStatusStyle,
  buildViewWarningStyle,
} from "./BuildView.css";
import { publishButtonStyle } from "./Build.css";
import { useGetBuild } from "./hooks/useGetBuild";
import type { PublishedBuild } from "./types/build";
import type { BuildAtomType } from "../../types/build";
import { useSEO } from "../../hooks/useSEO";
import { visuallyHidden } from "../../styles/common.css";

const stars = " * ".repeat(100);
const ONE_WEEK_MS = 7 * 24 * 60 * 60 * 1000;
const TWO_WEEKS_MS = 2 * ONE_WEEK_MS;

export function BuildView() {
  const { id } = useParams<{ id: string }>();
  const historyState = useHistoryState<PublishedBuild | null>();
  const [, navigate] = useLocation();
  const setBuild = useSetAtom(buildAtom);
  const setBuildName = useSetAtom(buildNameAtom);

  const buildFromState = historyState?.id === id ? historyState : null;

  const { data, isLoading, isError } = useGetBuild(buildFromState ? undefined : id);
  const publishedBuild = buildFromState ?? data;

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

  const createdAtTime = publishedBuild.createdAt ? Date.parse(publishedBuild.createdAt) : Number.NaN;
  const now = Date.now();
  const buildAge = Number.isFinite(createdAtTime) ? now - createdAtTime : null;
  const isMoreThanTwoWeeksOld = buildAge !== null && buildAge > TWO_WEEKS_MS;
  const canUseBuild = buildAge !== null && buildAge <= ONE_WEEK_MS;

  const total = Categories.reduce(
    (buildTotal, category) =>
      buildTotal +
      (build[category] ?? []).reduce((categoryTotal, item) => categoryTotal + (item.price ?? 0), 0),
    0,
  );

  useSEO({
    title: `${name} build`,
    description: `View ${name} - a custom PC build with ${Categories.filter((cat) => (build[cat] ?? []).length > 0).length} components. Total: ₹${total.toLocaleString("en-IN")}.`,
    ogType: "article",
  });

  const handleUseBuild = () => {
    if (!canUseBuild) {
      return;
    }

    const copiedBuild = Categories.reduce<BuildAtomType>((acc, category) => {
      acc[category] = (build[category] ?? []).slice(0, categoryLimits[category]);
      return acc;
    }, {} as BuildAtomType);

    setBuild(copiedBuild);
    setBuildName(name);
    toast.success("Build copied to your build page.");
    navigate("/build");
  };

  return (
    <>
      <div className={buildViewActionsStyle}>
        <button
          type="button"
          className={publishButtonStyle}
          disabled={!canUseBuild}
          aria-disabled={!canUseBuild}
          title={
            canUseBuild
              ? undefined
              : "This build is more than a week old and can no longer be copied."
          }
          onClick={handleUseBuild}
        >
          Use build
        </button>
      </div>

      <section className={buildTableContainerStyle}>
        <div className={buildTableStyle}>
          <h1 className={buildViewHeadingStyle}>{name}</h1>

          {isMoreThanTwoWeeksOld && (
            <p className={buildViewWarningStyle} role="note">
              This build is more than 2 weeks old. Some components may not be available.
            </p>
          )}

          {Categories.map((category) => {
            const items = build[category] ?? [];

            return (
              <ul key={category} className={buildListStyle}>
                {items.length ? (
                  items.map((item, index) => (
                    <BuildItemRow key={`${category}-${item.id}-${index}`} item={item} />
                  ))
                ) : (
                  <li className={buildViewEmptyStyle}>No item in this category.</li>
                )}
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
          <p className={compatibilityDisclaimerStyle}>
            Please read about compatibility of motherboards and CPUs before finalizing your build.
            First check the type of CPU socket that the motherboard supports for eg. AMD Socket AM5
            / Intel Socket 1851 and also check the "Supported CPUs" lists on the mobo manufacturers'
            website.{" "}
            <a
              href="https://www.gigabyte.com/Motherboard/B550M-C/support#Support-Cpu-Support"
              target="_blank"
              rel="noreferrer"
            >
              An example
              <span className={visuallyHidden}> (opens in a new tab)</span>
              <ArrowUpRight
                size={20}
                strokeWidth={1}
                style={{ marginTop: "0.1rem" }}
                aria-hidden="true"
              />
            </a>
          </p>
        </div>
      </section>
    </>
  );
}
