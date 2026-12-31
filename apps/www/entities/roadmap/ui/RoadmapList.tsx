import type { RoadmapList as RoadmapListType } from "../model/types";

import { RoadmapListItem } from "./RoadmapListItem";

interface RoadmapListProps {
  roadmaps: RoadmapListType;
}

function RoadmapList(props: RoadmapListProps) {
  const { roadmaps } = props;

  return (
    <div role="list" className="border-border divide-border bg-card flex flex-col divide-y rounded border">
      {roadmaps.map((roadmap) => (
        <RoadmapListItem roadmap={roadmap} key={`roadmap-${roadmap.title}`} />
      ))}
    </div>
  );
}

export { RoadmapList };
