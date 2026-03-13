import { useSyncExternalStore, useCallback } from "react";

type ToastType = "success" | "error" | "info";

type Toast = {
  id: string;
  message: string;
  type: ToastType;
};

let toasts: Toast[] = [];
let listeners: (() => void)[] = [];

function emitChange() {
  listeners.forEach((listener) => listener());
}

function subscribe(listener: () => void) {
  listeners.push(listener);
  return () => {
    listeners = listeners.filter((l) => l !== listener);
  };
}

function getSnapshot() {
  return toasts;
}

function addToast(message: string, type: ToastType = "info", duration = 3000) {
  const id = crypto.randomUUID();
  toasts = [...toasts, { id, message, type }];
  emitChange();

  setTimeout(() => {
    removeToast(id);
  }, duration);
}

function removeToast(id: string) {
  toasts = toasts.filter((t) => t.id !== id);
  emitChange();
}

export function toast(message: string, type: ToastType = "info", duration = 3000) {
  addToast(message, type, duration);
}

toast.success = (message: string, duration?: number) => addToast(message, "success", duration);
toast.error = (message: string, duration?: number) => addToast(message, "error", duration);
toast.info = (message: string, duration?: number) => addToast(message, "info", duration);

export function useToasts() {
  const currentToasts = useSyncExternalStore(subscribe, getSnapshot, getSnapshot);

  const dismiss = useCallback((id: string) => {
    removeToast(id);
  }, []);

  return { toasts: currentToasts, dismiss };
}
