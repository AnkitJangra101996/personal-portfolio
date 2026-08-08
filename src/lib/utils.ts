import { clsx } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs) {
  return twMerge(clsx(inputs));
}

export function smoothScrollTo(targetId: string, duration = 1000) {
  const target = document.querySelector(targetId);
  if (!target) return;

  const targetPosition = target.getBoundingClientRect().top + window.scrollY;
  const startPosition = window.scrollY;
  const distance = targetPosition - startPosition;
  let start: number | null = null;

  // easeInOutQuart for a very smooth and impressive cinematic feel
  const easeInOutQuart = (time: number, begin: number, change: number, duration: number) => {
    if ((time /= duration / 2) < 1) return (change / 2) * time * time * time * time + begin;
    return (-change / 2) * ((time -= 2) * time * time * time - 2) + begin;
  };

  const animation = (currentTime: number) => {
    if (start === null) start = currentTime;
    const timeElapsed = currentTime - start;
    const run = easeInOutQuart(timeElapsed, startPosition, distance, duration);
    
    window.scrollTo(0, run);
    
    if (timeElapsed < duration) {
      requestAnimationFrame(animation);
    } else {
      // Ensure we end up exactly at the target
      window.scrollTo(0, targetPosition);
    }
  };

  requestAnimationFrame(animation);
}
