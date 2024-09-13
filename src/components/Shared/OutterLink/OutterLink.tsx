import { YouTubeIcon, InstagramIcon } from "../../../utils/icons";
import styles from "./outter-link.module.css";

interface OutterLinkProps {
  name: string;
  link: string;
  style?: object;
  text?: string;
}

const OutterLink = ({ link, name, style, text }: OutterLinkProps) => {
  return (
    <a
      href={link}
      target="_blank"
      className={styles.customLink}
      aria-label={`Link to ${name}`}
      style={style}
    >
      {name === "youtube" ? <YouTubeIcon /> : <InstagramIcon />}
      {text}
    </a>
  );
};

export default OutterLink;
