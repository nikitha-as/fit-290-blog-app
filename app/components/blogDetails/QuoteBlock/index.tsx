import styles from "./QuoteBlock.module.css";

interface QuoteBlockProps {
  quote: string;
}

const QuoteBlock = ({ quote }: QuoteBlockProps) => {
  return (
    <div className={styles.container}>
      <div className={styles.quotationMarkContainer}>
        <img
          src="/images/quotation-mark.svg"
          alt="quotation-mark"
          className={styles.quotationMark}
        />
      </div>
      <div className={styles.quoteContainer}>
        <div className={styles.quote}>{quote}</div>
      </div>
    </div>
  );
};

export default QuoteBlock;
