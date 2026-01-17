import Image from "next/image";
import styles from "./Footer.module.css";
import { IoCall } from "react-icons/io5";

const Footer = () => {
  return (
    <footer className={styles.footer}>
      <div className={styles.container}>
        <div className={styles.top}>
          <div className={styles.logoSection}>
            <Image src="/images/logo.svg" alt="logo" width={120} height={40} />
            <Image src="/images/iso-img.svg" alt="iso" width={70} height={70} />
          </div>
          <div className={styles.addressSection}>
            <div>
              <h3>Headquarters</h3>
              <div>
                <p>3500 S DuPont Hwy, Dover, Kent </p>
                <p>19901, Delaware, USA</p>
                <p>
                  <IoCall /> <span>+1 (650) 305-6238</span>
                </p>
              </div>
            </div>
            <div>
              <h3>Delivery Centre</h3>
              <p>
                #620, 3rd Floor, Dr Rajkumar Rd, 2nd Block, 1st Main,
                Rajajinagar, Bengaluru, Karnataka 560010
                <br />
                <IoCall /> <span>080-41330449 / +91-9353139419</span>
              </p>
            </div>
          </div>
          <div className={styles.rightSection}>
            <div className={styles.socialWrapper}>
              <div className={styles.follow}>
                <h3>Follow</h3>
                <div className={styles.socialIcons}>
                  <img src="/images/github-icon.svg" alt="GitHub" />
                  <img src="/images/youtube-icon.svg" alt="YouTube" />
                  <img src="/images/twitter-icon.svg" alt="Twitter" />
                  <img src="/images/behance-icon.svg" alt="Behance" />
                  <img src="/images/insta-icon.svg" alt="Instagram" />
                  <img src="/images/discord-icon.svg" alt="Discord" />
                  <img src="/images/linkedin-icon.svg" alt="LinkedIn" />
                  <img src="/images/facebook-icon.svg" alt="Facebook" />
                </div>
              </div>
              <img
                src="/images/serverless-limitless.svg"
                alt="serverless limitless"
              />
            </div>
            <div className={styles.newsletter}>
              <h3>Subscribe to our newsletter</h3>
              <p>
                Our bi-weekly newsletter delivers serverless, AI, tech trends,
                podcasts, and blogs straight to your inbox.
              </p>
              <div className={styles.subscribeBox}>
                <input type="text" placeholder="Enter email address" />
                <button>Subscribe</button>
              </div>
            </div>
          </div>
        </div>
        <div className={styles.bottom}>
          &copy; 2019 - {new Date().getFullYear()} AntStack. All Rights
          Reserved.
        </div>
      </div>
    </footer>
  );
};

export default Footer;
