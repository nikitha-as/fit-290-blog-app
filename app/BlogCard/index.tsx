import Image from "next/image";
import Link from "next/link";
import styles from "./BlogCard.module.css";
import { formatDate } from "@/app/utils/helpers";
import { BlogProps } from "../utils/types";

const BlogCard = ({
  title,
  image,
  slug,
  author,
  timeToRead,
  publishedAt,
}: BlogProps) => {
  const imageUrl = `${process.env.NEXT_PUBLIC_API_URL}${image?.url}`;

  const authorImageUrl = author?.avatar?.url
    ? `${process.env.NEXT_PUBLIC_API_URL}${author?.avatar?.url}`
    : null;

  const isLocal = imageUrl.includes("localhost");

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
      <div className={styles.blogCardContainer}>
        <div className={styles.authorContainer}>
          <div className={styles.authorImgContainer}>
            <img
              src={authorImageUrl ?? "/images/author-avatar.png"}
              alt="author"
              className={styles.authorImg}
            />
          </div>
          <div className={styles.authorName}>{author?.name ?? "Author"}</div>
        </div>
        <div className={styles.timeToRead}>{timeToRead}</div>
        <div className={styles.publishedAt}>{formatDate(publishedAt)}</div>
      </div>
      <div className={styles.content}>
        <h3 className={styles.title}>{title}</h3>
      </div>
    </Link>
  );
};

export default BlogCard;
