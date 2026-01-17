import Link from "next/link";
import styles from "./not-found.module.css";

const NotFound = () => {
  return (
    <div className={styles.container}>
      <div className={styles.headerContainer}></div>
      <div className={styles.errorContainer}>
        <div className={styles.errorContent}>
          <h1 className={styles.errorHeading}>
            Uh Oh! This page doesn't exist
          </h1>
          <p className={styles.errorText}>
            You might have typed the wrong address. Please try again or visit
            home page
          </p>
          <Link href="/" className={styles.navigateToHomeContainer}>
            <button type="button" className={styles.navigateToHome}>
              Take Me Home
            </button>
          </Link>
        </div>
        <div className={styles.errorImageContainer}>
          <img
            src="/images/not-found.svg"
            alt="not found"
            className={styles.errorImage}
          />
        </div>
      </div>
    </div>
  );
};

export default NotFound;
