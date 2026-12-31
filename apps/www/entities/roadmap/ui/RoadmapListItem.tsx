import { Link } from "~/components/ui";

import type { RoadmapSlim } from "../model/types";

interface RoadmapListItemProps {
  roadmap: RoadmapSlim;
}

function RoadmapListItem(props: RoadmapListItemProps) {
  const { roadmap } = props;

  return (
    <div className="flex flex-col gap-1 px-4 py-3" role="listitem">
      <Link className="font-medium hover:underline" href={`/roadmaps/${roadmap.path}`}>
        {roadmap.info.en?.title}
      </Link>
      <p className="text-muted-foreground text-sm">{roadmap.info.en?.description}</p>
    </div>
  );
}

export { RoadmapListItem };
