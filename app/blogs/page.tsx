import qs from "qs";
import BlogCard from "../BlogCard";
import styles from "./blogs.module.css";
import { notFound } from "next/navigation";
import { BlogProps } from "../utils/types";

const getBlogs = async () => {
  const baseUrl = process.env.NEXT_PUBLIC_API_URL;
  const path = "/api/blogs";
  const url = new URL(path, baseUrl);
  url.search = qs.stringify({
    sort: ["publishedAt:desc"],
    populate: {
      image: {
        fields: ["alternativeText", "name", "url"],
      },
      author: {
        fields: "*",
        populate: {
          avatar: {
            fields: ["alternativeText", "name", "url"],
          },
        },
      },
    },
  });

  const res = await fetch(url, { cache: "force-cache" });
  if (!res.ok) throw new Error("Failed to fetch blogs");
  const data = await res.json();
  return data;
};

const Blogs = async () => {
  const blogs = await getBlogs();
  if (!blogs) return notFound();

  return (
    <div className={styles.container}>
      <h1 className={styles.blogHeading}>Explore all Blogs</h1>
      <h1 className={styles.blogSmHeading}>All Blogs</h1>
      <div className={styles.blogGrid}>
        {blogs.data.map((blog: BlogProps) => (
          <BlogCard key={blog.documentId} {...blog} />
        ))}
      </div>
    </div>
  );
};

export default Blogs;
