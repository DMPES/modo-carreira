"use client";

import { type ReactNode } from "react";
import { Button } from "@/components/ui/button";

interface ModalProps {
  open: boolean;
  title: string;
  description?: string;
  onClose: () => void;
  onConfirm?: () => void;
  confirmLabel?: string;
  children?: ReactNode;
}

export function Modal({
  open,
  title,
  description,
  onClose,
  onConfirm,
  confirmLabel = "Confirmar",
  children
}: ModalProps) {
  if (!open) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-ink-900/70 p-6">
      <div className="w-full max-w-lg rounded-3xl border border-ink-200 bg-white p-6 shadow-lift dark:border-ink-800 dark:bg-ink-900">
        <div className="flex flex-col gap-2">
          <h2 className="text-xl font-bold text-ink-900 dark:text-white">{title}</h2>
          {description && <p className="text-sm text-ink-600 dark:text-ink-300">{description}</p>}
          {children}
        </div>
        <div className="mt-6 flex justify-end gap-3">
          <Button variant="secondary" onClick={onClose}>
            Cancelar
          </Button>
          {onConfirm && (
            <Button variant="primary" onClick={onConfirm}>
              {confirmLabel}
            </Button>
          )}
        </div>
      </div>
    </div>
  );
}
