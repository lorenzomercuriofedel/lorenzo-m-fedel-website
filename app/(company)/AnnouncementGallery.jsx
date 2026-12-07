'use client';

import { useRef, useState } from 'react';
import styles from './CompanyHome.module.css';

export default function AnnouncementGallery({ title, enlargeLabel, closeLabel }) {
  const dialog = useRef(null);
  const [opened, setOpened] = useState(false);

  return (
    <>
      <button
        type="button"
        className={styles.announcement}
        aria-haspopup="dialog"
        onClick={() => {
          setOpened(true);
          dialog.current.showModal();
        }}
      >
        <img src="/company/annuncio-ex-bazar-fedel-preview.webp" alt="" width="560" height="794" loading="lazy" />
        <span>{enlargeLabel}</span>
      </button>
      <dialog ref={dialog} className={styles.announcementDialog} aria-label={title}>
        <form method="dialog" className={styles.galleryControls}>
          <button>{closeLabel}</button>
        </form>
        {opened && (
          <img src="/company/annuncio-ex-bazar-fedel.png" alt={title} width="1410" height="2000" />
        )}
      </dialog>
    </>
  );
}
