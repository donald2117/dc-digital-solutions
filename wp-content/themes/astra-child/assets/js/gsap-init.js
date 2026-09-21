function initGSAP() {

  if (!window.gsap) return;

  //  prevent scroll restore jump
  ScrollTrigger.clearScrollMemory();
  window.history.scrollRestoration = "manual";

  gsap.registerPlugin(ScrollTrigger, ScrollSmoother, SplitText);

  const isDesktop = window.matchMedia("(min-width: 1025px)").matches;
  let smoother = null;


  // ScrollSmoother
  if (isDesktop && document.querySelector("#smooth-wrapper")) {
    smoother = ScrollSmoother.create({
      wrapper: "#smooth-wrapper",
      content: "#smooth-content",
      smooth: 1.2,
      effects: true,
      normalizeScroll: true,
      ignoreMobileResize: true
    });

    ScrollTrigger.defaults({
      scroller: smoother.wrapper()
    });

    // ⭐ allow smoother to settle
    setTimeout(() => {
      ScrollTrigger.refresh();
    }, 100);
  }


  // TITLE SPLIT

  gsap.utils.toArray(".title-split").forEach((wrapper) => {

    const el =
      wrapper.querySelector(".elementor-heading-title") ||
      wrapper.querySelector(".jet-listing-dynamic-field__content") ||
      wrapper;

    if (!el) return;

    // prevent double split
    if (el._split) {
      el._split.revert();
    }

    const split = new SplitText(el, {
      type: "lines,words",
      linesClass: "ts-line"
    });

    el._split = split;

    // prevent FOUC
    gsap.set(wrapper, { visibility: "visible" });

    gsap.set(split.words, {
      yPercent: 120,
      opacity: 0
    });

    gsap.to(split.words, {
      yPercent: 0,
      opacity: 1,
      duration: 0.9,
      ease: "power3.out",
      stagger: 0.08,
      scrollTrigger: {
        trigger: wrapper,
        start: "top 88%",
        toggleActions: "play none none none",
        invalidateOnRefresh: true
      }
    });

  });


  // BUTTON FADE

  gsap.utils.toArray(".btn-fade").forEach((btn) => {

    gsap.set(btn, { opacity: 0 });

    gsap.to(btn, {
      opacity: 1,
      duration: 0.8,
      ease: "power2.out",
      scrollTrigger: {
        trigger: btn,
        start: "top 86%",
        toggleActions: "play none none none",
        invalidateOnRefresh: true
      }
    });

  });


  // CARD STAGGER
  // gsap.utils.toArray(".cards-stagger").forEach((section) => {

  //   const cards = section.querySelectorAll(
  //     ".elementor-widget-image-box, .elementor-widget-container, .card"
  //   );

  //   if (!cards.length) return;

  //   gsap.set(cards, {
  //     opacity: 0,
  //     y: 12, // very small lift
  //     willChange: "transform, opacity"
  //   });

  //   gsap.to(cards, {
  //     opacity: 1,
  //     y: 0,
  //     duration: 1,
  //     ease: "power1.out",
  //     stagger: 0.18,
  //     scrollTrigger: {
  //       trigger: section,
  //       start: "top 90%",
  //       toggleActions: "play none none none"
  //     }
  //   });

  // });


  // CARD STAGGER - SOFT CASCADE
  gsap.utils.toArray(".cards-stagger").forEach((section) => {

    const cards = section.querySelectorAll(
      ".elementor-widget-image-box, .elementor-widget-container, .card"
    );

    if (!cards.length) return;

    gsap.set(cards, {
      opacity: 0
    });

    gsap.to(cards, {
      opacity: 1,
      duration: 0.9,
      ease: "power1.out",
      stagger: {
        each: 0.18
      },
      scrollTrigger: {
        trigger: section,
        start: "top 90%",
        toggleActions: "play none none none"
      }
    });

  });


  ScrollTrigger.refresh();
}


window.addEventListener("load", () => {
  requestAnimationFrame(() => {
    initGSAP();
    ScrollTrigger.refresh();
  });
});