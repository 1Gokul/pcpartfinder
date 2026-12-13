import { useSearchParams } from "wouter";
import { Suspense, lazy, useEffect, useState } from "react";
import { useGetActiveStores } from "../../hooks/useGetActiveStores";
import { SortButtonStyle, resultFilterContainerStyle } from "./ResultFilter.css";
import { ChevronDown, ChevronUp, ChevronsUpDown } from "lucide-react";
import {
  DropdownFieldStyle,
  SelectTriggerStyle,
  SelectValueStyle,
} from "../../../../components/Select/Select.css";

// Base UI's Select pulls in @base-ui + floating-ui (~110 KB). The search
// landing page never renders it, so keep it out of the initial bundle.
const Select = lazy(() =>
  import("../../../../components/Select/Select").then((module) => ({ default: module.Select })),
) as unknown as typeof import("../../../../components/Select/Select").Select;

function SelectFallback() {
  return (
    <div className={DropdownFieldStyle} aria-hidden="true">
      <div className={SelectTriggerStyle}>
        <span className={SelectValueStyle} data-placeholder>
          Filter by store
        </span>
        <ChevronsUpDown strokeWidth={1.5} size={15} />
      </div>
    </div>
  );
}

export function ResultFilter({ totalResults }: { totalResults: number }) {
  const [searchParams, setSearchParams] = useSearchParams();

  const [newStoresList, setNewStoresList] = useState<string[]>([]);

  const storesList = searchParams.getAll("store");
  const storesListKey = storesList.join(",");
  const ascendingSort = (searchParams.get("sort") ?? "asc") === "asc";

  const { data, isLoading } = useGetActiveStores();

  useEffect(() => {
    setNewStoresList((currentStores) =>
      currentStores.length === storesList.length &&
      currentStores.every((store, index) => store === storesList[index])
        ? currentStores
        : storesList,
    );
  }, [storesListKey]);

  const handleSetStoresList = (open: boolean) => {
    if (!open && newStoresList.length) {
      setSearchParams((prev) => {
        prev.set("page", "1");
        prev.delete("store");
        newStoresList.forEach((newStore) => prev.append("store", newStore));
        return prev;
      });

      setNewStoresList([]);
    }
  };
  return (
    <div className={resultFilterContainerStyle}>
      <Suspense fallback={<SelectFallback />}>
        <Select
          label="Filter by store"
          multiple
          value={newStoresList}
          onOpenChange={handleSetStoresList}
          onValueChange={setNewStoresList}
          items={!data || isLoading ? {} : data}
          disabled={!data || isLoading}
        />
      </Suspense>
      {!!totalResults && (
        <button
          type="button"
          className={SortButtonStyle}
          aria-label={`Sort by price, ${ascendingSort ? "descending" : "ascending"}`}
          onClick={() =>
            setSearchParams((prev) => {
              prev.set("sort", ascendingSort ? "dsc" : "asc");
              return prev;
            })
          }
        >
          Price
          {ascendingSort ? (
            <ChevronUp strokeWidth={1.5} size={20} aria-hidden="true" />
          ) : (
            <ChevronDown strokeWidth={1.5} size={20} aria-hidden="true" />
          )}
        </button>
      )}
    </div>
  );
}
