import { RichTextBlock } from "./RichTextBlock";
import { VideoBlock } from "./VideoBlock";

type BlogPageBlock = RichTextBlock | VideoBlock;

const BlogDetails: Record<
  BlogPageBlock["__component"],
  React.ComponentType<{ block: BlogPageBlock }>
> = {
  "blog-details.rich-text": ({ block }: { block: BlogPageBlock }) => (
    <RichTextBlock block={block as RichTextBlock} />
  ),
  "blog-details.video-block": ({ block }: { block: BlogPageBlock }) => (
    <VideoBlock block={block as VideoBlock} />
  ),
};

function BlockRenderer({ block }: { block: BlogPageBlock }) {
  const BlockComponent = BlogDetails[block.__component];
  return BlockComponent ? <BlockComponent block={block} /> : null;
}

export { BlockRenderer };
export type { BlogPageBlock };
