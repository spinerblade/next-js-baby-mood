'use client';

import ErrorMessage from '@/ErrorMessage';
import type { QuickMessage } from '@/migrations/00009-createTableQuickMessages';
import { useRouter } from 'next/navigation';
import { useState } from 'react';
import type {
  QuickMessageResponseBodyDelete,
  QuickMessageResponseBodyPut,
} from '../api/quickMessages/[quickMessageId]/route';
import styles from './profile.module.scss';

type Props = {
  quickMessage: QuickMessage;
};

export default function QuickMessageItem(props: Props) {
  const [messageContent, setMessageContent] = useState(
    props.quickMessage.messageContent,
  );

  const [isEditing, setIsEditing] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');
  const router = useRouter();

  async function handleSave() {
    const response = await fetch(
      `/api/quickMessages/${props.quickMessage.id}`,
      {
        method: 'PUT',
        body: JSON.stringify({
          quickMessage: { messageContent },
        }),
      },
    );
    const responseBody = (await response.json()) as QuickMessageResponseBodyPut;
    if ('error' in responseBody) {
      setErrorMessage(responseBody.error);
      return;
    }
    setErrorMessage('');
    setIsEditing(false);
    router.refresh();
  }

  async function handleDelete() {
    const response = await fetch(
      `/api/quickMessages/${props.quickMessage.id}`,
      {
        method: 'DELETE',
      },
    );
    const responseBody =
      (await response.json()) as QuickMessageResponseBodyDelete;
    if ('error' in responseBody) {
      setErrorMessage(responseBody.error);
      return;
    }
    router.refresh();
  }

  function handleCancel() {
    setMessageContent(props.quickMessage.messageContent);

    setErrorMessage('');
    setIsEditing(false);
  }

  if (!isEditing) {
    return (
      <li className={`${styles.item} flex-wrap`}>
        <span className={styles.itemText}>
          {props.quickMessage.messageContent}
        </span>

        <button
          type="button"
          className={styles.smallButton}
          onClick={() => setIsEditing(true)}
        >
          Edit
        </button>
        <button
          type="button"
          className={`${styles.smallButton} ${styles.deleteButton}`}
          onClick={handleDelete}
        >
          Delete
        </button>
        {!!errorMessage && (
          <div className="w-full">
            <ErrorMessage>{errorMessage}</ErrorMessage>
          </div>
        )}
      </li>
    );
  }

  return (
    <li className={styles.form}>
      <label>
        Message
        <input
          required
          maxLength={100}
          value={messageContent}
          onChange={(event) => setMessageContent(event.currentTarget.value)}
        />
      </label>
      <button type="button" onClick={handleSave}>
        Save
      </button>
      <button type="button" onClick={handleCancel}>
        Cancel
      </button>
      <ErrorMessage>{errorMessage}</ErrorMessage>
    </li>
  );
}
