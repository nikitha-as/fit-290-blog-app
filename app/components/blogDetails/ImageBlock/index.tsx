import styles from "./ImageBlock.module.css";

export interface StrapiImage {
  url: string;
  alternativeText?: string | null;
  width?: number | null;
  height?: number | null;
}

export interface ImageBlockProps {
  image: StrapiImage;
}

export const ImageBlock = ({ image }: ImageBlockProps) => {
  return (
    <div className={styles.container}>
      <div className={styles.blogImageContainer}>
        <img src={image.url} alt="Blog Image" className={styles.blogImage} />
      </div>
    </div>
  );
};
