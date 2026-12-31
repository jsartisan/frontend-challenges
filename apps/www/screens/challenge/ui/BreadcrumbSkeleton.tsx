import { Skeleton } from "~/components/ui/skeleton";

// Same box as the rendered Breadcrumb ("Home / Challenges" plus the prev/next buttons,
// which grow to 36px on touch screens), so the row below it does not move when it loads.
export function BreadcrumbSkeleton() {
  return <Skeleton className="pointer-coarse:h-9 pointer-coarse:w-[254px] h-8 w-[230px]" />;
}
