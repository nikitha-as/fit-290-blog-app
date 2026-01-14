import Blogs from "./blogs/page";
import style from "./page.module.css";

const Home = () => {
  return (
    <div className={style.container}>
      <main>
        <div className={style.header}>
          <h1 className={style.headerHeading}>Blogs</h1>
          <p className={style.headerContent}>
            Explore a collection of stories about our people, our research, and
            the ever-changing face of Antstack. Our blog is a vital resource for
            developers, designers, and executives, delivering expert tutorials,
            crucial technology updates, and management insights from the front
            lines of innovation.
          </p>
        </div>
        <Blogs />
      </main>
    </div>
  );
};

export default Home;
