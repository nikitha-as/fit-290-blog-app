import styles from "./Sidebar.module.css";

export interface HeadingProps {
  text: string;
  level: number;
}

export interface SidebarProps {
  headings: HeadingProps[];
  title: string;
}

const Sidebar = ({ headings, title }: SidebarProps) => {
  return (
    <div className={styles.container}>
      <div className={styles.sidebarContainer}>
        <h4 className={styles.sidebarHeading1}>On This Page</h4>
        <h5 className={styles.blogTitle}>- {title}</h5>
        <ul className={styles.headings}>
          {headings.map((heading) => {
            return (
              <li key={heading.text} className={styles.heading}>
                <a href={`#${heading.text}`} className={styles.headingLink}>
                  {heading.text}
                </a>
              </li>
            );
          })}
        </ul>
      </div>
      <div className={styles.socialContainer}>
        <h4 className={styles.sidebarHeading2}>Share this blog</h4>
        <div className={styles.socialIconsContainer}>
          <img src="/images/twitter-icon.svg" alt="Twitter" />
          <img src="/images/linkedin-icon.svg" alt="LinkedIn" />
          <img src="/images/facebook-icon.svg" alt="Facebook" />
        </div>
      </div>
    </div>
  );
};

export default Sidebar;
