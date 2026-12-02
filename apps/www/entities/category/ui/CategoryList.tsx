import { Card, Icon, Link } from "~/components/ui";
import { Category } from "~/entities/category/model/types";
import { mapCategoriesWithCount } from "~/entities/category/lib/mapCategoriesWithCount";

type CategoryListProps = {
  categories: ReturnType<typeof mapCategoriesWithCount>;
};

const SYNTAX_COLOR: Record<Category, string> = {
  javascript: "border-t-syntax-js",
  react: "border-t-syntax-react",
  css: "border-t-syntax-css",
};

export function CategoryList(props: CategoryListProps) {
  const { categories } = props;

  return (
    <div className="mb-12 grid gap-4 sm:grid-cols-3">
      {categories.map((category) => (
        <Link
          prefetch={false}
          href={`/categories/${category.name}`}
          className="rounded"
          key={`category-${category.name}`}
        >
          <Card
            className={`hover:bg-accent flex items-center gap-3 border-t-2 p-4 transition-colors ${SYNTAX_COLOR[category.name]}`}
          >
            <Icon name={`${category.name}-color`} size="lg" />
            <div>
              <h3 className="font-mono text-base font-bold">{category.name}/</h3>
              <p className="text-muted-foreground font-mono text-xs">{category.challengesCount} challenges</p>
            </div>
          </Card>
        </Link>
      ))}
    </div>
  );
}
