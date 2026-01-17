import styles from "./VideoBlock.module.css";

interface StrapiVideo {
  url: string;
  width?: number;
  height?: number;
  alternativeText?: string;
}

export interface VideoBlock {
  __component: "blog-details.video-block";
  id: number;
  video: StrapiVideo[];
}

export const VideoBlock = ({ block }: { block: VideoBlock }) => {
  let { url } = block.video[0];
  const videoUrl = process.env.NEXT_PUBLIC_API_URL + url;

  return (
    <div className={styles.videoContainer}>
      <video className={styles.video} controls loop muted>
        <source src={videoUrl} type="video/mp4" />
        Your browser does not support the video tag.
      </video>
    </div>
  );
};
