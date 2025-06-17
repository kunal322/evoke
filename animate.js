import { gsap } from "gsap";

export function initHeroAnimations() {
  gsap.from(".hero-title", {
    y: 50,
    opacity: 0,
    duration: 1,
    ease: "power2.out",
  });
}
