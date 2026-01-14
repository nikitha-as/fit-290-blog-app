import Image from "next/image";
import Link from "next/link";
import styles from "./BlogCard.module.css";

export interface BlogProps {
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
    documentId: string;
    alternativeText: string;
    name: string;
    url: string;
  };
}

const BlogCard = ({ title, image, slug, author }: Readonly<BlogProps>) => {
  const imageUrl = `${
    process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:1337"
  }${image?.url}`;

  const isLocal = imageUrl.includes("localhost");
  // console.log("imageUrl: ", imageUrl);

  return (
    <Link href={`/blogs/${slug}`} className={styles.cardLink}>
      <div className={styles.imageWrapper}>
        {imageUrl && isLocal ? (
          <img
            src={imageUrl}
            alt={image?.alternativeText || title}
            className={styles.image}
          />
        ) : (
          <Image
            src={imageUrl}
            alt={image?.alternativeText || title}
            width={500}
            height={500}
            className={styles.image}
          />
        )}
      </div>
      <div>
        <div>
          {/* <img src="" alt="author" /> */}
          <div>{author?.name}</div>
        </div>
      </div>
      <div className={styles.content}>
        <h3 className={styles.title}>{title}</h3>
      </div>
    </Link>
  );
};

export default BlogCard;
