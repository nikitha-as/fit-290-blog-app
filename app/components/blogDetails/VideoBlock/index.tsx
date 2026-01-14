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
  // console.log("video block: ", block);
  let { url } = block.video[0];
  const videoUrl = process.env.NEXT_PUBLIC_API_URL + url;
  // console.log("video url: ", videoUrl);

  return (
    <video width="640" height="360" controls loop muted>
      <source src={videoUrl} type="video/mp4" />
      Your browser does not support the video tag.
    </video>
  );
};
