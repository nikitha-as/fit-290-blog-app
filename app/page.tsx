import Blogs from "./blogs/page";
import styles from "./page.module.css";

const Home = () => {
  return (
    <div className={styles.container}>
      <main>
        <div className={styles.header}>
          <div className={styles.blogHeaderContent}>
            <h1 className={styles.headerHeading}>Blogs</h1>
            <p className={styles.headerContent}>
              Explore a collection of stories about our people, our research,
              and the ever-changing face of Antstack. Our blog is a vital
              resource for developers, designers, and executives, delivering
              expert tutorials, crucial technology updates, and management
              insights from the front lines of innovation.
            </p>
          </div>
        </div>
        <Blogs />
      </main>
    </div>
  );
};

export default Home;
