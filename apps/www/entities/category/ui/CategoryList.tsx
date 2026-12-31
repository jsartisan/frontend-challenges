import { Card, Icon, Link } from "~/components/ui";
import { mapCategoriesWithCount } from "~/entities/category/lib/mapCategoriesWithCount";

const CATEGORY_LABEL: Record<string, string> = { javascript: "JavaScript", css: "CSS", react: "React" };

type CategoryListProps = {
  categories: ReturnType<typeof mapCategoriesWithCount>;
};

export function CategoryList(props: CategoryListProps) {
  const { categories } = props;

  return (
    <div className="my-8 grid grid-cols-[repeat(auto-fill,minmax(300px,1fr))] gap-4">
      {categories.map((category) => (
        <Link
          prefetch={false}
          href={`/categories/${category.name}`}
          className="rounded"
          key={`category-${category.name}`}
        >
          <Card className="hover:bg-accent flex items-center gap-3 p-3">
            <Icon name={`${category.name}-color`} size="lg" />
            <div>
              <h3 className="text-lg font-bold">{CATEGORY_LABEL[category.name] ?? category.name}</h3>
              <p className="text-muted-foreground">{category.challengesCount} challenges</p>
            </div>
          </Card>
        </Link>
      ))}
    </div>
  );
}
