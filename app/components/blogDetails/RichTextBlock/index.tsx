"use client";
import {
  BlocksRenderer,
  type BlocksContent,
} from "@strapi/blocks-react-renderer";
import type { ElementType } from "react";
import styles from "./RichTextBlock.module.css";

export interface RichTextBlock {
  __component: "blog-details.rich-text";
  id: number;
  content: BlocksContent;
}

export const RichTextBlock = ({ block }: { block: RichTextBlock }) => {
  // console.log("rich-text", block);

  if (!block.content) return <div>No content here!</div>;

  return (
    <BlocksRenderer
      content={block.content}
      blocks={{
        heading: ({ children, level }) => {
          const Tag: ElementType = `h${level}`;
          return <Tag className={styles.heading}>{children}</Tag>;
        },
        paragraph: ({ children }) => {
          return <p className="">{children}</p>;
        },
        code: ({ children }) => {
          return (
            <pre>
              <code className="">{children}</code>
            </pre>
          );
        },
        image: ({ image }) => {
          return <img width="120" src={image.url} alt="img" />;
        },
        list: ({ children, format }) => {
          const Tag: ElementType = format === "ordered" ? "ol" : "ul";
          return <Tag>{children}</Tag>;
        },
      }}
      // modifiers={{
      //   bold: ({ children }) => <strong>{children}</strong>,
      //   italic: ({ children }) => <span className="italic">{children}</span>,
      //   underline: ({ children }) => <span className="underline">{children}</span>,
      // }}
    />
  );
};
