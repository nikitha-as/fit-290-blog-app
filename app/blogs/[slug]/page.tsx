import qs from "qs";
import { BlockRenderer, BlogPageBlock } from "@/app/components/blogDetails";
import Link from "next/link";
import styles from "./Blog.module.css";
import { MdKeyboardArrowRight } from "react-icons/md";
import { formatDate } from "@/app/utils/helpers";
import Sidebar from "@/app/components/blogDetails/Sidebar";
import { notFound } from "next/navigation";
import { BlogType, HeadingProps } from "@/app/utils/types";

const getBlog = async (slug: string) => {
  const baseUrl = process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:1337";
  const path = "/api/blogs";
  const url = new URL(path, baseUrl);
  url.search = qs.stringify({
    populate: {
      image: {
        fields: ["alternativeText", "name", "url"],
      },
      bannerImage: {
        fields: ["alternativeText", "name", "url"],
      },
      blogDetails: {
        on: {
          "blog-details.rich-text": {
            populate: true,
          },
          "blog-details.video-block": {
            populate: {
              video: {
                fields: "*",
              },
            },
          },
        },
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
    filters: {
      slug: {
        $eq: slug,
      },
    },
  });

  const res = await fetch(url, { cache: "force-cache" });
  if (!res.ok) throw new Error("Failed to fetch blogs");
  const data = await res.json();
  const blog = data?.data[0];

  return blog;
};

export async function generateStaticParams() {
  const baseUrl = process.env.NEXT_PUBLIC_API_URL;
  const res = await fetch(`${baseUrl}/api/blogs?fields[0]=slug`, {
    cache: "force-cache",
  });
  const data = await res.json();
  return data.data.map((blog: BlogType) => ({
    slug: blog.slug,
  }));
}

const BlogDetails = async ({
  params,
}: {
  params: Promise<{ slug: string }>;
}) => {
  const headings: HeadingProps[] = [];

  const { slug } = await params;
  if (!slug) return notFound();

  const blog = (await getBlog(slug)) as BlogType;
  if (!blog) return notFound();

  const bannerImageUrl = `${process.env.NEXT_PUBLIC_API_URL}${blog?.bannerImage?.url}`;

  const authorImageUrl = blog?.author?.avatar?.url
    ? `${process.env.NEXT_PUBLIC_API_URL}${blog?.author?.avatar?.url}`
    : null;

  blog?.blogDetails.forEach((item) => {
    if (item.__component !== "blog-details.rich-text") return;
    item.content?.forEach((block: any) => {
      if (block.type === "heading") {
        const text = block.children?.map((c: any) => c.text).join("") ?? "";
        headings.push({
          text,
          level: block.level,
        });
      }
    });
  });

  return (
    <div className={styles.container}>
      <div className={styles.headerContainer}></div>
      <div className={styles.blogContainer}>
        <div className={styles.breadCrumbs}>
          <Link href="/" className={styles.breadCrumbsBlogLink}>
            Blog
          </Link>
          <div>
            <MdKeyboardArrowRight />
          </div>
          <div>{blog?.title}</div>
        </div>
        <div className={styles.bannerImageContainer}>
          <img
            src={bannerImageUrl}
            alt={blog?.title}
            className={styles.bannerImage}
          />
        </div>
        <div className={styles.blogDetailsContainer}>
          <div className={styles.blogContentContainer}>
            <div className={styles.blogHeaderContainer}>
              <div className={styles.authorDetailsContainer}>
                <div className={styles.authorDetailsImgContainer}>
                  <img
                    src={authorImageUrl ?? "/images/author-avatar.png"}
                    alt="author"
                    className={styles.authorDetailsImg}
                  />
                </div>
                <div className={styles.authorDetailsName}>
                  {blog?.author?.name}
                </div>
              </div>
              <div className={styles.timeToRead}>{blog?.timeToRead}</div>
              <div className={styles.publishedAt}>
                {formatDate(blog?.publishedAt)}
              </div>
            </div>
            <div className={styles.socialIcons}>
              <img src="/images/twitter-icon.svg" alt="Twitter" />
              <img src="/images/linkedin-icon.svg" alt="LinkedIn" />
            </div>
            <div className={styles.title}>{blog?.title}</div>
            <div>
              {blog.blogDetails.map((block: BlogPageBlock) => (
                <BlockRenderer key={block.id} block={block} />
              ))}
            </div>
            <div className={styles.authorContainer}>
              <h4 className={styles.authorHeading}>Author(s)</h4>
              <div className={styles.authorContentContainer}>
                <div className={styles.authorImageContainer}>
                  <img
                    src={authorImageUrl ?? "/images/author-avatar.png"}
                    alt="author"
                    className={styles.authorImage}
                  />
                </div>
                <div className={styles.authorContent}>
                  <div className={styles.authorName}>
                    {blog?.author?.name ?? "Author"}
                  </div>
                  <div className={styles.authorBio}>
                    {blog?.author?.bio ?? "Bio"}
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div className={styles.blogTOCContainer}>
            <img src="/images/toc-icon.svg" alt="toc" />
          </div>
          <div className={styles.blogNavigationContainer}>
            <Sidebar headings={headings} title={blog?.title} />
          </div>
        </div>
      </div>
    </div>
  );
};

export default BlogDetails;
