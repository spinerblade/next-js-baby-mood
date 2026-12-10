import ChatDemo from './ChatDemo';
import styles from './SignUpHero.module.scss';

export default function SignUpHero() {
  return (
    <section className={styles.heroSection}>
      <h2 className={styles.headline}>Stay in sync with one tap.</h2>
      <p className={styles.subline}>
        Send your partner quick updates and baby moods, and the app's colours
        change with them.
      </p>
      <ChatDemo />
    </section>
  );
}
