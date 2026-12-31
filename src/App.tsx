/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useCallback, useEffect, useRef, useState } from 'react';
import { CelebrationCanvas } from './components/CelebrationCanvas';
import { Footer } from './components/Footer';
import { GallerySection } from './components/GallerySection';
import { HeroSection } from './components/HeroSection';
import { MemoriesSection } from './components/MemoriesSection';
import { Navbar } from './components/Navbar';
import { RevealModal } from './components/RevealModal';
import { SavedWishesSection } from './components/SavedWishesSection';
import { StudioSection } from './components/StudioSection';
import { Toast } from './components/Toast';
import { WISH_TEMPLATES } from './data/wishes';
import { CustomWish, SharedWishPayload, WishTemplate } from './types/wishes';
import {
  buildShareUrl,
  decodeSharedWish,
  downloadWishCardPng,
  loadSavedWishes,
  persistSavedWishes,
} from './utils/shareAndExport';

const DEFAULT_DRAFT: SharedWishPayload = {
  to: 'Saran',
  from: 'Divya',
  category: WISH_TEMPLATES[0].category,
  headline: WISH_TEMPLATES[0].headline,
  message: WISH_TEMPLATES[0].message,
  signOff: WISH_TEMPLATES[0].signOff,
  editionId: WISH_TEMPLATES[0].editionId,
};

function scrollToId(id: string) {
  const el = document.getElementById(id);
  if (el) {
    el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }
}

export default function App() {
  const [draft, setDraft] = useState<SharedWishPayload>(DEFAULT_DRAFT);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [savedWishes, setSavedWishes] = useState<CustomWish[]>(() => loadSavedWishes());

  const [revealWish, setRevealWish] = useState<SharedWishPayload | null>(null);
  const [revealSealed, setRevealSealed] = useState(true);
  const [burstKey, setBurstKey] = useState(0);

  const [toastMsg, setToastMsg] = useState<string | null>(null);
  const toastTimerRef = useRef<number | null>(null);

  const showToast = useCallback((message: string) => {
    setToastMsg(message);
    if (toastTimerRef.current) {
      window.clearTimeout(toastTimerRef.current);
    }
    toastTimerRef.current = window.setTimeout(() => {
      setToastMsg(null);
    }, 2800);
  }, []);

  useEffect(() => {
    return () => {
      if (toastTimerRef.current) {
        window.clearTimeout(toastTimerRef.current);
      }
    };
  }, []);

  // Automatically open personalized wish if opened via share link (?wish=...)
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const token = params.get('wish');
    if (!token) return;
    const decoded = decodeSharedWish(token);
    if (decoded) {
      setRevealWish(decoded);
      setRevealSealed(true);
    }
  }, []);

  const triggerBurst = useCallback(() => {
    setBurstKey((prev) => prev + 1);
  }, []);

  const handleCopyLink = useCallback(
    async (payload: SharedWishPayload) => {
      const shareUrl = buildShareUrl(payload);
      try {
        await navigator.clipboard.writeText(shareUrl);
        showToast('Shareable wish link copied');
      } catch {
        // Fallback copy using temporary textarea
        const textarea = document.createElement('textarea');
        textarea.value = shareUrl;
        textarea.style.position = 'fixed';
        textarea.style.opacity = '0';
        document.body.appendChild(textarea);
        textarea.select();
        document.execCommand('copy');
        document.body.removeChild(textarea);
        showToast('Shareable wish link copied');
      }
    },
    [showToast]
  );

  const handleDownloadPng = useCallback(
    async (payload: SharedWishPayload) => {
      const ok = await downloadWishCardPng(payload);
      if (ok) {
        showToast('Greeting card saved as PNG');
      } else {
        showToast('Could not export card image');
      }
    },
    [showToast]
  );

  const handleSaveWish = useCallback(() => {
    if (!draft.headline.trim() && !draft.message.trim()) {
      showToast('Add a headline or message before saving');
      return;
    }

    const nowIso = new Date().toISOString();
    let updated: CustomWish[];

    if (editingId) {
      updated = savedWishes.map((w) =>
        w.id === editingId
          ? {
              ...w,
              ...draft,
              to: draft.to.trim() || 'Friend',
              from: draft.from.trim() || 'Your Friend',
              createdAt: nowIso,
            }
          : w
      );
      showToast('Saved wish updated');
    } else {
      const newWish: CustomWish = {
        id: `wish-${Date.now()}`,
        ...draft,
        to: draft.to.trim() || 'Friend',
        from: draft.from.trim() || 'Your Friend',
        createdAt: nowIso,
      };
      updated = [newWish, ...savedWishes];
      setEditingId(newWish.id);
      showToast(`Wish for ${newWish.to} saved to your library`);
    }

    setSavedWishes(updated);
    persistSavedWishes(updated);
  }, [draft, editingId, savedWishes, showToast]);

  const handleDeleteSaved = useCallback(
    (id: string) => {
      const updated = savedWishes.filter((w) => w.id !== id);
      setSavedWishes(updated);
      persistSavedWishes(updated);
      if (editingId === id) {
        setEditingId(null);
      }
      showToast('Wish removed from library');
    },
    [editingId, savedWishes, showToast]
  );

  const handleCustomizeTemplate = useCallback((template: WishTemplate) => {
    setEditingId(null);
    setDraft((prev) => ({
      ...prev,
      category: template.category,
      headline: template.headline,
      message: template.message,
      signOff: template.signOff,
      editionId: template.editionId,
    }));
    scrollToId('studio');
  }, []);

  const handlePreviewTemplate = useCallback((template: WishTemplate) => {
    setRevealWish({
      to: draft.to.trim() || 'Friend',
      from: draft.from.trim() || 'Your Friend',
      category: template.category,
      headline: template.headline,
      message: template.message,
      signOff: template.signOff,
      editionId: template.editionId,
    });
    setRevealSealed(true);
  }, [draft.from, draft.to]);

  const handleEditSaved = useCallback((wish: CustomWish) => {
    setEditingId(wish.id);
    setDraft({
      to: wish.to,
      from: wish.from,
      category: wish.category,
      headline: wish.headline,
      message: wish.message,
      signOff: wish.signOff,
      editionId: wish.editionId,
    });
    scrollToId('studio');
  }, []);

  const handleReplyFromReveal = useCallback((incoming: SharedWishPayload) => {
    setRevealWish(null);
    setEditingId(null);
    setDraft({
      to: incoming.from || 'Friend',
      from: incoming.to || '',
      category: incoming.category,
      headline: WISH_TEMPLATES[1].headline,
      message: '',
      signOff: 'With all my love',
      editionId: incoming.editionId,
    });
    scrollToId('studio');
  }, []);

  const handleStartFresh = useCallback(() => {
    setEditingId(null);
    setDraft({
      to: '',
      from: draft.from,
      category: WISH_TEMPLATES[0].category,
      headline: WISH_TEMPLATES[0].headline,
      message: WISH_TEMPLATES[0].message,
      signOff: WISH_TEMPLATES[0].signOff,
      editionId: WISH_TEMPLATES[0].editionId,
    });
    scrollToId('studio');
  }, [draft.from]);

  return (
    <div className="min-h-screen bg-[#0B0D12] text-[#F4F0E8]">
      <Navbar
        onStartWish={() => scrollToId('studio')}
        savedCount={savedWishes.length}
      />

      <main>
        <HeroSection
          onCreateClick={() => scrollToId('studio')}
          onBrowseClick={() => scrollToId('gallery')}
        />

        <GallerySection
          onCustomize={handleCustomizeTemplate}
          onPreview={handlePreviewTemplate}
        />

        <StudioSection
          draft={draft}
          onChange={setDraft}
          onOpenReveal={() => {
            setRevealWish({ ...draft });
            setRevealSealed(true);
          }}
          onCopyShareLink={() => handleCopyLink(draft)}
          onDownloadPng={() => handleDownloadPng(draft)}
          onSaveWish={handleSaveWish}
          editingId={editingId}
          onCancelEdit={handleStartFresh}
        />

        <MemoriesSection />

        <SavedWishesSection
          wishes={savedWishes}
          onOpen={(wish) => {
            setRevealWish({
              to: wish.to,
              from: wish.from,
              category: wish.category,
              headline: wish.headline,
              message: wish.message,
              signOff: wish.signOff,
              editionId: wish.editionId,
            });
            setRevealSealed(true);
          }}
          onCopyLink={handleCopyLink}
          onEdit={handleEditSaved}
          onDelete={handleDeleteSaved}
          onStartNew={() => scrollToId('studio')}
        />
      </main>

      <Footer />

      <RevealModal
        wish={revealWish}
        startSealed={revealSealed}
        onClose={() => setRevealWish(null)}
        onTriggerBurst={triggerBurst}
        onCopyLink={handleCopyLink}
        onDownloadPng={handleDownloadPng}
        onReply={handleReplyFromReveal}
      />

      <CelebrationCanvas burstKey={burstKey} />
      <Toast message={toastMsg} />
    </div>
  );
}
