import Link from "next/link";
import styles from "./Header.module.css";
import Image from "next/image";
import logo from "../../../public/images/logo.svg";

const links = [
  { href: "/", label: "Blogs" },
  { href: "/solutions", label: "Solutions" },
  { href: "/industry-segments", label: "Industry Segments" },
  { href: "/case-studies", label: "Case Studies" },
  { href: "/about-us", label: "About Us" },
];

const Header = () => {
  return (
    <header className={styles.header}>
      <nav className={styles.navbar}>
        <Link href="/" className={styles.logo}>
          <Image src={logo} alt="logo" width={150} height={40} />
        </Link>
        <ul className={styles.navList}>
          {links.map((link) => (
            <li key={link.href} className={styles.navItem}>
              <Link href={link.href}>{link.label}</Link>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  );
};

export default Header;
