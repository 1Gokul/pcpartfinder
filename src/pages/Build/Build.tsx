import { useAtomValue, useSetAtom } from "jotai";
import {
  CheckIcon,
  ClipboardCheck,
  ClipboardCopy,
  LayoutGrid,
  Loader2,
  Send,
  Trash2,
  XIcon,
} from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { toast } from "sonner";
import { Link, useLocation } from "wouter";
import { buildAtom, buildNameAtom, newBuildItemIdAtom } from "../../atoms/build";
import { Categories } from "../../constants/categories";
import type { BuildAtomType } from "../../types/build";
import { BuildTable } from "./BuildTable/BuildTable";
import {
  browseBuildsButtonStyle,
  buildActionsStyle,
  cancelClearBuildButtonStyle,
  clearBuildButtonStyle,
  confirmClearBuildButtonStyle,
  copyMarkdownButtonStyle,
  publishButtonStyle,
  spinnerStyle,
} from "./Build.css";
import { useCreateBuild } from "./hooks/useCreateBuild";
import { createMarkdownTable } from "./utils/markdown";
import { useProfanityChecker } from "../../hooks/useProfanityChecker";
import { visuallyHidden } from "../../styles/common.css";
import { useSEO } from "../../hooks/useSEO";
import { buildViewActionsStyle } from "./BuildView.css";

/** Categories that are not required before publishing a build. */
const optionalCategories = new Set<(typeof Categories)[number]>(["GPU"]);

const requiredCategories = Categories.filter((category) => !optionalCategories.has(category));

/**
 * Build publish button will be disabled if the build does not have at least
 * 1 item in every required category. The GPU is optional.
 */
const isBuildComplete = (build: BuildAtomType) =>
  requiredCategories.every((category) => build[category].length > 0);

export function Build() {
  const build = useAtomValue(buildAtom);
  const setBuild = useSetAtom(buildAtom);
  const buildName = useAtomValue(buildNameAtom);
  const setBuildName = useSetAtom(buildNameAtom);
  const setNewBuildItemId = useSetAtom(newBuildItemIdAtom);
  const [, navigate] = useLocation();
  const createBuild = useCreateBuild();
  const profanityChecker = useProfanityChecker();

  const [copied, setCopied] = useState(false);
  const [isConfirmingClear, setIsConfirmingClear] = useState(false);
  const copiedResetTimeout = useRef<number | undefined>(undefined);

  useEffect(() => () => window.clearTimeout(copiedResetTimeout.current), []);

  const buildIsComplete = isBuildComplete(build);
  const hasName = buildName.trim().length > 0;
  const hasBuildContent = Categories.some((category) => build[category].length > 0) || hasName;

  useEffect(() => {
    if (!hasBuildContent) {
      setIsConfirmingClear(false);
    }
  }, [hasBuildContent]);

  const getPublishDisabledReason = (): string | undefined => {
    if (!hasName) {
      return "Give your build a name before publishing.";
    }

    if (!profanityChecker) {
      return "Loading.";
    }

    if (profanityChecker(buildName)) {
      return "Remove profanity from the build name before publishing.";
    }

    if (!buildIsComplete) {
      return "Add an item to every required category before publishing (GPU is optional).";
    }

    return undefined;
  };

  const publishDisabledReason = getPublishDisabledReason();

  const publishDisabled = Boolean(publishDisabledReason) || createBuild.isPending;

  useSEO({
    title: "Build your PC",
    description:
      "Create a custom PC build by selecting components from each category. Publish and share your build with others.",
  });

  const handlePublish = () => {
    if (publishDisabled) {
      return;
    }

    createBuild.mutate(
      { name: buildName.trim(), build },
      {
        onSuccess: (publishedBuild) => {
          toast.success("Build published!");
          navigate(`/build/${publishedBuild.id}`, { state: publishedBuild });
          window.scrollTo(0, 0);
        },
      },
    );
  };

  const handleClearBuild = () => {
    const emptyBuild = Categories.reduce<BuildAtomType>((acc, category) => {
      acc[category] = [];
      return acc;
    }, {} as BuildAtomType);

    setBuild(emptyBuild);
    setBuildName("");
    setNewBuildItemId(null);
    setIsConfirmingClear(false);
  };

  const handleCopyAsMarkdown = async () => {
    const markdown = createMarkdownTable(build, buildName);

    try {
      await navigator.clipboard.writeText(markdown);
      setCopied(true);
      window.clearTimeout(copiedResetTimeout.current);
      copiedResetTimeout.current = window.setTimeout(() => setCopied(false), 3000);
    } catch {
      toast.error("Could not copy the build to your clipboard.");
    }
  };

  return (
    <>
      <h1 className={visuallyHidden}>Your build</h1>
      <div className={buildViewActionsStyle}>
        <Link href="/builds" className={browseBuildsButtonStyle}>
          Browse shared builds
          <LayoutGrid size={20} strokeWidth={1.5} aria-hidden="true" />
        </Link>
      </div>
      <BuildTable />

      <div className={buildActionsStyle}>
        {publishDisabledReason && (
          <span id="publish-disabled-reason" className={visuallyHidden}>
            {publishDisabledReason}
          </span>
        )}
        <button
          type="button"
          className={publishButtonStyle}
          onClick={handlePublish}
          aria-disabled={publishDisabled}
          aria-describedby={publishDisabledReason ? "publish-disabled-reason" : undefined}
          title={publishDisabledReason}
          aria-busy={createBuild.isPending}
        >
          {createBuild.isPending ? "Publishing..." : "Publish build"}
          {createBuild.isPending ? (
            <Loader2 className={spinnerStyle} size={20} strokeWidth={1.5} aria-hidden="true" />
          ) : (
            <Send size={20} strokeWidth={1.5} aria-hidden="true" />
          )}
        </button>

        <button
          type="button"
          className={copyMarkdownButtonStyle}
          onClick={() => void handleCopyAsMarkdown()}
        >
          {copied ? "Copied!" : "Copy as markdown"}
          {copied ? (
            <ClipboardCheck size={20} strokeWidth={1.5} aria-hidden="true" />
          ) : (
            <ClipboardCopy size={20} strokeWidth={1.5} aria-hidden="true" />
          )}
        </button>
        {isConfirmingClear ? (
          <>
            <button
              type="button"
              className={confirmClearBuildButtonStyle}
              aria-label="Confirm clearing the build"
              onClick={handleClearBuild}
            >
              Confirm
              <CheckIcon size={20} strokeWidth={1.5} aria-hidden="true" />
            </button>
            <button
              type="button"
              className={cancelClearBuildButtonStyle}
              aria-label="Cancel clearing the build"
              onClick={() => setIsConfirmingClear(false)}
            >
              Cancel
              <XIcon size={20} strokeWidth={1.5} aria-hidden="true" />
            </button>
          </>
        ) : (
          <button
            type="button"
            className={clearBuildButtonStyle}
            disabled={!hasBuildContent}
            aria-disabled={!hasBuildContent}
            title={hasBuildContent ? undefined : "Your build is already empty."}
            onClick={() => setIsConfirmingClear(true)}
          >
            Clear build
            <Trash2 size={20} strokeWidth={1.5} aria-hidden="true" />
          </button>
        )}
        <span role="status" className={visuallyHidden}>
          {copied ? "Copied to clipboard" : ""}
        </span>
      </div>
    </>
  );
}
