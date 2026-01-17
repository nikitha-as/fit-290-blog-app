import styles from "./CodeBlock.module.css";

interface CodeBlockProps {
  code: string;
}

const CodeBlock = ({ code }: CodeBlockProps) => {
  return (
    <div className={styles.container}>
      <div className={styles.highlightsContainer}>
        <div className={styles.highlight1}></div>
        <div className={styles.highlight2}></div>
        <div className={styles.highlight3}></div>
      </div>
      <pre className={styles.codeContainer}>
        <code>{code}</code>
      </pre>
    </div>
  );
};

export default CodeBlock;
