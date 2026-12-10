import type { CSSProperties } from 'react';
import styles from './ChatDemo.module.scss';

export type DemoMessage = {
  id: number;
  from: 'own' | 'partner';
  sender: string;
  text: string;
  mood: string | null;
  moodType: 'negative' | 'neutral' | null;
  sentAt: string;
};
const messages: DemoMessage[] = [
  {
    id: 1,
    from: 'own',
    sender: 'Mom',
    text: 'Hello, how is the baby doing?',
    mood: null,
    moodType: null,
    sentAt: '16:25',
  },
  {
    id: 2,
    from: 'partner',
    sender: 'Dad',
    text: 'The little one is playing',
    mood: 'happy 😊',
    moodType: null,
    sentAt: '16:30',
  },
  {
    id: 3,
    from: 'partner',
    sender: 'Dad',
    text: 'Baby is not feeling well',
    mood: 'fussy 😢',
    moodType: 'negative',
    sentAt: '17:00',
  },
  {
    id: 4,
    from: 'own',
    sender: 'Mom',
    text: 'On my way! 🏃💨',
    mood: null,
    moodType: null,
    sentAt: '17:01',
  },
];

export default function ChatDemo() {
  return (
    <ul className={styles.messageList}>
      {messages.map((message, index) => {
        return (
          <li
            key={message.id}
            className={`${styles.message} ${styles[message.from]}`}
            style={{ '--i': index } as CSSProperties}
            data-mood={message.moodType ?? undefined}
          >
            <span className={styles.sender}>{message.sender}</span>
            <div className={styles.bubble}>
              <span>{message.text}</span>
              {message.mood && (
                <span className={styles.mood}>{message.mood}</span>
              )}
            </div>
            <time dateTime={message.sentAt} className={styles.time}>
              {message.sentAt}
            </time>
          </li>
        );
      })}
    </ul>
  );
}
