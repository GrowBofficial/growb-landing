/**
 * GrowB Landing — Hizmetler Bölümü Gezinti Kancası
 *
 * Mobil & Masaüstü UX Uyumu:
 * - Sayfa kaydırma akışı ASLA kilitlenmez (overflow: hidden uygulanmaz).
 * - Kullanıcılar serbestçe yukarı/aşağı kaydırabilir.
 * - Klavye ve dokunmatik cihazlarda kesintisiz doğal gezinme sağlanır.
 */

import { useCallback } from "react";

interface UseServicesWheelLockProps {
  totalServices: number;
  currentIndex: number;
  onNext: () => void;
  onPrev: () => void;
  sectionRef: React.RefObject<HTMLElement>;
}

export function useServicesWheelLock({ sectionRef: _sectionRef }: UseServicesWheelLockProps) {
  const unlockPage = useCallback(() => {
    if (typeof document !== "undefined") {
      document.documentElement.style.overflow = "";
      document.body.style.overflow = "";
    }
  }, []);

  const skipAllServices = useCallback(() => {
    unlockPage();
    if (typeof document === "undefined") return;
    const nextSection = document.getElementById("surec") || document.getElementById("fiyatlar");
    if (nextSection) {
      nextSection.scrollIntoView({ behavior: "smooth", block: "start" });
    } else {
      window.scrollBy({ top: window.innerHeight, behavior: "smooth" });
    }
  }, [unlockPage]);

  return { skipAllServices, unlockPage };
}
