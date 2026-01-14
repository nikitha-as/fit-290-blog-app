import qs from "qs";
import BlogCard, { BlogProps } from "../BlogCard";
import styles from "./blogs.module.css";

async function getBlogs() {
  const baseUrl = process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:1337";
  const path = "/api/blogs";

  const url = new URL(path, baseUrl);

  url.search = qs.stringify({
    populate: {
      image: {
        fields: ["alternativeText", "name", "url"],
      },
      author: {
        fields: "*",
      },
    },
  });

  const res = await fetch(url);
  if (!res.ok) throw new Error("Failed to fetch blogs");
  const data = await res.json();
  // console.log("blogs", data);
  return data;
}

const Blogs = async () => {
  const blogs = await getBlogs();
  // console.log(blogs);
  return (
    <div className={styles.container}>
      <h1 className={styles.blogHeading}>Explore all Blogs</h1>
      {blogs.data.length === 0 ? (
        <p>No blogs available</p>
      ) : (
        <div className={styles.blogGrid}>
          {blogs.data.map((blog: BlogProps) => (
            <BlogCard key={blog.documentId} {...blog} />
          ))}
        </div>
      )}
    </div>
  );
};

export default Blogs;
