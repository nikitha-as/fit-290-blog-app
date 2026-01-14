import qs from "qs";
import { BlockRenderer, BlogPageBlock } from "@/app/components/blogDetails";

const getBlog = async (slug: string) => {
  const baseUrl = process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:1337";
  const path = "/api/blogs";

  const url = new URL(path, baseUrl);

  url.search = qs.stringify({
    populate: {
      image: {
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
    },
    filters: {
      slug: {
        $eq: slug,
      },
    },
  });

  const res = await fetch(url);
  // console.log("res: ", res, url);
  if (!res.ok) throw new Error("Failed to fetch blogs");

  const data = await res.json();
  const blog = data?.data[0];
  // console.log("data: ", data);
  return blog;
};

interface BlogType {
  id: number;
  documentId: string;
  title: string;
  timeToRead: string;
  slug: string;
  createdAt: string;
  updatedAt: string;
  publishedAt: string;
  author: {
    id: number;
    name: string;
  };
  image: {
    id: number;
    alternativeText: string;
    name: string;
    url: string;
  };
  blogDetails: BlogPageBlock[];
}

const BlogDetails = async ({
  params,
}: {
  params: Promise<{ slug: string }>;
}) => {
  const { slug } = await params;
  if (!slug) return <p>No blog found</p>;

  const blog = (await getBlog(slug)) as BlogType;
  // console.log("blog: ", blog);

  return (
    <div>
      <h1>Blog Details</h1>
      <div>
        <div>
          {blog.blogDetails.map((block: BlogPageBlock) => (
            <BlockRenderer key={block.id} block={block} />
          ))}
        </div>
      </div>
    </div>
  );
};

export default BlogDetails;
