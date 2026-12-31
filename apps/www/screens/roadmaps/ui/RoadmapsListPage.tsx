import { RoadmapList } from "~/entities/roadmap/ui";
import { getRoadmaps } from "~/entities/roadmap/api";

async function RoadmapsListPage() {
  const roadmaps = await getRoadmaps();

  return (
    <>
      <h1 className="text-3xl font-bold">Roadmaps</h1>
      <p className="text-muted-foreground pb-6 pt-3">Challenges grouped by topic, in the order to solve them.</p>
      <RoadmapList roadmaps={roadmaps} />
    </>
  );
}

export { RoadmapsListPage };
