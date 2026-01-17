"use client";
import {
  BlocksRenderer,
  type BlocksContent,
} from "@strapi/blocks-react-renderer";
import { type ElementType } from "react";
import styles from "./RichTextBlock.module.css";
import { ImageBlock } from "../ImageBlock";
import CodeBlock from "../CodeBlock";
import QuoteBlock from "../QuoteBlock";
import { notFound } from "next/navigation";

export interface RichTextBlock {
  __component: "blog-details.rich-text";
  id: number;
  content: BlocksContent;
}

export const RichTextBlock = ({ block }: { block: RichTextBlock }) => {
  if (!block.content) return notFound();

  return (
    <BlocksRenderer
      content={block.content}
      blocks={{
        heading: ({ children, level }) => {
          const Tag: ElementType = `h${level}`;
          const headingId = (children as any)?.[0]?.props?.text || "";

          return (
            <Tag
              className={`${styles.heading} ${
                level === 2 ? styles.mainHeading : styles.heading
              }`}
              id={headingId}
            >
              {children}
            </Tag>
          );
        },
        paragraph: ({ children }) => {
          return <p className={styles.paragraph}>{children}</p>;
        },
        code: ({ children }) => {
          return <CodeBlock code={children as string} />;
        },
        image: ({ image }) => {
          return <ImageBlock image={image} />;
        },
        list: ({ children, format }) => {
          const Tag: ElementType = format === "ordered" ? "ol" : "ul";
          return <Tag className={styles.listcontainer}>{children}</Tag>;
        },
        quote: ({ children }) => {
          return <QuoteBlock quote={children as string} />;
        },
      }}
      modifiers={{
        bold: ({ children }) => <span className={styles.bold}>{children}</span>,
        italic: ({ children }) => (
          <span className={styles.italic}>{children}</span>
        ),
        underline: ({ children }) => (
          <span className={styles.underline}>{children}</span>
        ),
      }}
    />
  );
};
