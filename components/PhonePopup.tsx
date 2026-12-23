'use client';

import { useEffect, useState } from 'react';
import { Check, Copy, Phone, X } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import type { DesktopPhoneModalState } from '@/lib/order-action';

interface PhonePopupProps {
  modal: DesktopPhoneModalState | null;
  onClose: () => void;
}

export function PhonePopup({ modal, onClose }: PhonePopupProps) {
  const [copied, setCopied] = useState(false);

  const handleClose = () => {
    setCopied(false);
    onClose();
  };

  useEffect(() => {
    if (!modal?.isOpen) return;

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setCopied(false);
        onClose();
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [modal?.isOpen, onClose]);

  const handleCopy = async () => {
    if (!modal) return;
    try {
      await navigator.clipboard.writeText(modal.phoneDisplay);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      const textarea = document.createElement('textarea');
      textarea.value = modal.phoneDisplay;
      textarea.setAttribute('readonly', '');
      textarea.style.position = 'fixed';
      textarea.style.opacity = '0';
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand('copy');
      document.body.removeChild(textarea);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    }
  };

  return (
    <AnimatePresence>
      {modal?.isOpen ? (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.16 }}
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#1b2826]/20 px-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="phone-popup-title"
          onClick={handleClose}
        >
          <motion.div
            initial={{ opacity: 0, y: 10, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 8, scale: 0.98 }}
            transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
            className="w-full max-w-[340px] rounded-2xl border border-[#dde8e4] bg-white p-6 shadow-xl"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4">
              <div className="min-w-0">
                <h2
                  id="phone-popup-title"
                  className="font-display text-xl text-[#1f4e4a]"
                >
                  {modal.title}
                </h2>
                <p className="mt-1 text-sm text-[#526360]">{modal.subtitle}</p>
              </div>
              <button
                type="button"
                onClick={handleClose}
                aria-label="Close phone dialog"
                className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-[#526360] transition-colors hover:bg-[#eef5f2] hover:text-[#1f4e4a]"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>

            <div className="mt-5 flex items-center justify-between gap-3 rounded-xl bg-[#eef5f2] px-4 py-3">
              <div className="flex min-w-0 items-center gap-2.5">
                <Phone className="h-4 w-4 shrink-0 text-[#1f4e4a]" aria-hidden="true" />
                <a
                  href={modal.telHref}
                  className="truncate text-base font-semibold tabular-nums text-[#1f4e4a] hover:underline"
                >
                  {modal.phoneDisplay}
                </a>
              </div>
              <button
                type="button"
                onClick={handleCopy}
                className="inline-flex shrink-0 items-center gap-1.5 rounded-lg bg-[#1f4e4a] px-3 py-1.5 text-xs font-medium text-white transition-colors hover:bg-[#173d3a] whitespace-nowrap"
              >
                {copied ? (
                  <>
                    <Check className="h-3.5 w-3.5" aria-hidden="true" />
                    Copied
                  </>
                ) : (
                  <>
                    <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                    Copy
                  </>
                )}
              </button>
            </div>

            <div className="mt-4 flex items-center justify-between text-xs text-[#526360]">
              <span>Available daily during cafe hours</span>
              <a
                href={modal.telHref}
                className="font-medium text-[#1f4e4a] hover:text-[#d98e32] transition-colors whitespace-nowrap"
              >
                Open dialer
              </a>
            </div>
          </motion.div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}
