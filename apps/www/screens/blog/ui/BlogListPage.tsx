import { getAllBlogs } from "~/entities/blog/api";
import { BlogList } from "~/entities/blog/ui/BlogList";

function BlogListPage() {
  const blogs = getAllBlogs();

  return (
    <>
      <h1 className="text-3xl font-bold">Blog</h1>
      <div className="mt-6">
        <BlogList blogs={blogs} />
      </div>
    </>
  );
}

export { BlogListPage };
