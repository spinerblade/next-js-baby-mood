'use client';
import ErrorMessage from '@/ErrorMessage';
import { useRouter } from 'next/navigation';
import { useState } from 'react';
import type { CreateQuickMessageResponseBodyPost } from '../api/quickMessages/route';
import styles from './profile.module.scss';

export default function QuickMessageForm() {
  const [messageContent, setMessageContent] = useState('');
  const [errorMessage, setErrorMessage] = useState('');
  const [successMessage, setSuccessMessage] = useState('');
  const router = useRouter();

  return (
    <form
      className={styles.form}
      onSubmit={async (event) => {
        event.preventDefault();
        const response = await fetch('/api/quickMessages', {
          method: 'POST',
          body: JSON.stringify({
            quickMessage: {
              messageContent: messageContent,
            },
          }),
        });
        const responseBody =
          (await response.json()) as CreateQuickMessageResponseBodyPost;
        if ('error' in responseBody) {
          setSuccessMessage('');
          setErrorMessage(responseBody.error);
          return;
        }
        setErrorMessage('');
        setSuccessMessage('Quick message added!');
        setMessageContent('');
        router.refresh();
      }}
    >
      <label>
        Message
        <input
          required
          maxLength={100}
          value={messageContent}
          onChange={(event) => setMessageContent(event.currentTarget.value)}
        />
      </label>
      <button>Create Quick Message</button>
      <ErrorMessage>{errorMessage}</ErrorMessage>
      {!!successMessage && <p>{successMessage}</p>}
    </form>
  );
}
