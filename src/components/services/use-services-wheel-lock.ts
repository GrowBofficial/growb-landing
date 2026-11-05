/**
 * GrowB Landing — Hizmetler Bölümü 13 Petek Kovan Kilidi & Tekerlek Adımlayıcısı
 *
 * Masaüstünde (#hizmetler bölümüne gelindiğinde) 13 hizmetin tamamı
 * (01/13 -> 13/13) dolana kadar sayfayı bölümde tutar; 13/13 tamamlandığında
 * kilidi otomatik açarak alt bölüme (#surec) geçişe izin verir.
 */

import { useCallback, useEffect, useRef } from "react";

interface UseServicesWheelLockProps {
  totalServices: number;
  currentIndex: number;
  onNext: () => void;
  onPrev: () => void;
  sectionRef: React.RefObject<HTMLElement>;
}

export function useServicesWheelLock({
  totalServices,
  currentIndex,
  onNext,
  onPrev,
  sectionRef,
}: UseServicesWheelLockProps) {
  const isLockedRef = useRef(false);
  const lastStepTimeRef = useRef(0);
  const isCompletedServicesRef = useRef(false);
  const currentIndexRef = useRef(currentIndex);

  const unlockPage = useCallback(() => {
    if (typeof document !== "undefined") {
      document.documentElement.style.overflow = "";
      document.body.style.overflow = "";
    }
    isLockedRef.current = false;
  }, []);

  const lockPage = useCallback(() => {
    if (typeof document !== "undefined") {
      document.documentElement.style.overflow = "hidden";
      document.body.style.overflow = "hidden";
    }
    isLockedRef.current = true;
  }, []);

  useEffect(() => {
    currentIndexRef.current = currentIndex;
    if (currentIndex >= totalServices - 1) {
      const timer = setTimeout(() => {
        isCompletedServicesRef.current = true;
        unlockPage();
      }, 320);
      return () => clearTimeout(timer);
    }
  }, [currentIndex, totalServices, unlockPage]);

  const skipAllServices = useCallback(() => {
    isCompletedServicesRef.current = true;
    unlockPage();
    if (typeof document === "undefined") return;
    const nextSection = document.getElementById("surec") || document.getElementById("fiyatlar");
    if (nextSection) {
      nextSection.scrollIntoView({ behavior: "smooth", block: "start" });
    } else {
      window.scrollBy({ top: window.innerHeight, behavior: "smooth" });
    }
  }, [unlockPage]);

  useEffect(() => {
    const sectionEl = sectionRef.current;
    if (!sectionEl || typeof window === "undefined") return;

    if (window.innerWidth < 768) {
      unlockPage();
      return;
    }

    const handleScrollCheck = () => {
      if (window.innerWidth < 768) return;
      if (isCompletedServicesRef.current || currentIndexRef.current >= totalServices - 1) {
        return;
      }
      const rect = sectionEl.getBoundingClientRect();
      if (rect.top <= 90 && rect.bottom >= window.innerHeight * 0.5) {
        if (!isLockedRef.current) {
          sectionEl.scrollIntoView({ behavior: "auto", block: "start" });
          lockPage();
        }
      }
    };

    const handleWheel = (e: WheelEvent) => {
      if (window.innerWidth < 768) {
        unlockPage();
        return;
      }

      const current = currentIndexRef.current;
      const isAtEnd = current >= totalServices - 1;

      if (isCompletedServicesRef.current || (isAtEnd && e.deltaY > 0)) {
        isCompletedServicesRef.current = true;
        unlockPage();
        return;
      }

      if (current === 0 && e.deltaY < 0) {
        unlockPage();
        return;
      }

      const rect = sectionEl.getBoundingClientRect();
      const isInSection = rect.top <= 140 && rect.bottom >= window.innerHeight * 0.45;
      if (!isInSection && !isLockedRef.current) return;

      if (!isLockedRef.current) {
        sectionEl.scrollIntoView({ behavior: "auto", block: "start" });
        lockPage();
      }

      e.preventDefault();
      e.stopPropagation();

      const now = Date.now();
      if (now - lastStepTimeRef.current < 160) return;
      lastStepTimeRef.current = now;

      if (e.deltaY > 0) {
        onNext();
      } else if (e.deltaY < 0) {
        onPrev();
      }
    };

    const handleKeyDown = (e: KeyboardEvent) => {
      if (["PageDown", "Tab", "End"].includes(e.key)) {
        isCompletedServicesRef.current = true;
        unlockPage();
      }
    };

    const handleExternalUnlock = () => {
      isCompletedServicesRef.current = true;
      unlockPage();
    };

    window.addEventListener("scroll", handleScrollCheck, { passive: true });
    window.addEventListener("wheel", handleWheel, { passive: false });
    window.addEventListener("keydown", handleKeyDown);
    window.addEventListener("unlock-all-scroll-locks", handleExternalUnlock);

    return () => {
      unlockPage();
      window.removeEventListener("scroll", handleScrollCheck);
      window.removeEventListener("wheel", handleWheel);
      window.removeEventListener("keydown", handleKeyDown);
      window.removeEventListener("unlock-all-scroll-locks", handleExternalUnlock);
    };
  }, [totalServices, lockPage, unlockPage, onNext, onPrev, sectionRef]);

  return { skipAllServices, unlockPage };
}
