import Link from "next/link";
import styles from "./Header.module.css";
import Image from "next/image";
import { links } from "@/app/utils/links";
import logo from "../../../public/images/logo.svg";
import { IoCall } from "react-icons/io5";
import { GiHamburgerMenu } from "react-icons/gi";

const Header = () => {
  return (
    <header className={styles.header}>
      <nav className={styles.navbar}>
        <div className={styles.navLeft}>
          <Link href="/" className={styles.logo}>
            <Image src={logo} alt="logo" width={120} height={40} />
          </Link>
          <ul className={styles.navList}>
            {links.map((link) => (
              <li key={link.href} className={styles.navItem}>
                <Link href={link.href}>{link.label}</Link>
              </li>
            ))}
          </ul>
        </div>
        <button type="button" className={`btn ${styles.navBtn}`}>
          <IoCall />
          <p>Talk to us</p>
        </button>
        <button type="button" className={styles.hamburgerMenuBtn}>
          <GiHamburgerMenu size={22} color="#052682" />
        </button>
      </nav>
    </header>
  );
};

export default Header;
