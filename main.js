// import { initHeroAnimations } from "./animate.js";

// window.addEventListener("DOMContentLoaded", () => {
//   initHeroAnimations();
// });

 gsap.to(".hero-text h1", {
            clipPath: "inset(0% 0 0 0)", // Reveal fully
            duration: 2, // Animation duration
            ease: "power4.out", // Smooth easing
        });

const canvas = document.querySelector("canvas");
const ctx = canvas.getContext("2d");

// Use devicePixelRatio for crisp rendering on all devices
const dpr = window.devicePixelRatio || 1;

let mouseMoved = false;
let currentStrokeColor = "#000";

const pointer = {
  x: 0.5 * window.innerWidth,
  y: 0.5 * window.innerHeight,
};

const params = {
  pointsNumber: 40,
  widthFactor: 0.3,
  mouseThreshold: 0.6,
  spring: 0.4,
  friction: 0.5,
};

const trail = new Array(params.pointsNumber).fill().map(() => ({
  x: pointer.x,
  y: pointer.y,
  dx: 0,
  dy: 0,
}));

window.addEventListener("mousemove", (e) => {
  mouseMoved = true;
  updateMousePosition(e.clientX, e.clientY);
  updateStrokeColor(e.clientX, e.clientY);
});

window.addEventListener("click", (e) => {
  updateMousePosition(e.clientX, e.clientY);
});

window.addEventListener("touchmove", (e) => {
  mouseMoved = true;
  const touch = e.targetTouches[0];
  updateMousePosition(touch.clientX, touch.clientY);
  updateStrokeColor(touch.clientX, touch.clientY);
});

function updateMousePosition(x, y) {
  pointer.x = x;
  pointer.y = y;
}

function updateStrokeColor(x, y) {
  const elem = document.elementFromPoint(x, y);
  if (elem && elem.closest(".black-bg")) {
    currentStrokeColor = "#fff";
  } else {
    currentStrokeColor = "#000";
  }
}

setupCanvas();
update(0);
window.addEventListener("resize", setupCanvas);

function update(t) {
  if (!mouseMoved) {
    pointer.x =
      (0.5 + 0.3 * Math.cos(0.002 * t) * Math.sin(0.005 * t)) *
      window.innerWidth;
    pointer.y =
      (0.5 +
        0.2 * Math.cos(0.005 * t) +
        0.1 * Math.cos(0.01 * t)) *
      window.innerHeight;
  }

  ctx.clearRect(0, 0, canvas.width, canvas.height);

  trail.forEach((p, i) => {
    const prev = i === 0 ? pointer : trail[i - 1];
    const spring = i === 0 ? 0.4 * params.spring : params.spring;
    p.dx += (prev.x - p.x) * spring;
    p.dy += (prev.y - p.y) * spring;
    p.dx *= params.friction;
    p.dy *= params.friction;
    p.x += p.dx;
    p.y += p.dy;
  });

  ctx.lineCap = "round";
  ctx.strokeStyle = currentStrokeColor;

  ctx.beginPath();
  ctx.moveTo(trail[0].x, trail[0].y);

  for (let i = 1; i < trail.length - 1; i++) {
    const xc = 0.5 * (trail[i].x + trail[i + 1].x);
    const yc = 0.5 * (trail[i].y + trail[i + 1].y);
    ctx.quadraticCurveTo(trail[i].x, trail[i].y, xc, yc);
    ctx.lineWidth = params.widthFactor * (params.pointsNumber - i);
    ctx.stroke();
  }

  ctx.lineTo(trail[trail.length - 1].x, trail[trail.length - 1].y);
  ctx.stroke();

  window.requestAnimationFrame(update);
}

function setupCanvas() {
  // Adjust for devicePixelRatio for sharpness
  const width = window.innerWidth;
  const height = window.innerHeight;

  canvas.style.width = width + "px";
  canvas.style.height = height + "px";

  canvas.width = width * dpr;
  canvas.height = height * dpr;

  ctx.setTransform(1, 0, 0, 1, 0, 0); // reset any existing transform
  ctx.scale(dpr, dpr); // scale canvas drawing context
}


// artist section

 const artistNames = ["Artist 1", "Artist 2", "Artist 3"];
    const artistNameEl = document.getElementById("artistName");

    const leftSwiper = new Swiper(".left-slider", {
      pagination: {
        el: ".swiper-pagination",
        clickable: true,
      },
    });

    const rightSwiper = new Swiper(".right-slider", {
      navigation: {
        nextEl: ".swiper-button-next",
        prevEl: ".swiper-button-prev",
      },
      on: {
        slideChange: function () {
          const index = rightSwiper.activeIndex;
          artistNameEl.style.opacity = 0;
          setTimeout(() => {
            artistNameEl.textContent = artistNames[index];
            artistNameEl.style.opacity = 1;
          }, 300);

          // Reset left slider to first slide (simulate new artist's work)
          leftSwiper.slideTo(0);
        },
      },
    });


    // menu js

    document.addEventListener("DOMContentLoaded", () => {
  const container = document.querySelector(".container");
  const menuToggle = document.querySelector(".menu-toggle");
  const menuOverlay = document.querySelector(".menu-overlay");
  const menuContent = document.querySelector(".menu-content");
  const menuPreviewImg = document.querySelector(".menu-preview-img");
  const menuLinks = document.querySelectorAll(".link a");

  let isOpen = false;
  let isAnimating = false;

  menuToggle.addEventListener("click", () => {
    if (!isOpen) openMenu();
    else closeMenu();
  });

  function cleanupPreviewpreviewImages() {
    const previewImages = menuPreviewImg.querySelectorAll("img");
    if (previewImages.length > 3) {
      for (let i = 0; i < previewImages.length - 3; i++) {
        menuPreviewImg.removeChild(previewImages[i]);
      }
    }
  }

  function resetPreviewImage() {
    menuPreviewImg.innerHTML = "";
    const defaultPreviewImg = document.createElement("img");
    defaultPreviewImg.src = "./menu/img-1.jpg";
    menuPreviewImg.appendChild(defaultPreviewImg);
  }

  function animateMenuToggle(isOpening) {
    const open = document.querySelector("p#menu-open");
    const close = document.querySelector("p#menu-close");

    gsap.to(isOpening ? open : close, {
      x: isOpening ? -5 : -5,
      y: isOpening ? -10 : 10,
      rotation: isOpening ? -5 : 5,
      opacity: 0,
      delay: 0.25,
      duration: 0.5,
      ease: "power2.out",
    });

    gsap.to(isOpening ? close : open, {
      x: 0,
      y: 0,
      rotation: 0,
      opacity: 1,
      delay: isOpening ? 0.5 : 0.5,
      duration: 0.5,
      ease: "power2.out",
    });
  }

  function openMenu() {
    if (isAnimating || isOpen) return;
    isAnimating = true;
 const trailImg = document.querySelector(".trail-img");
  if (trailImg) {
    trailImg.style.zIndex = "-1";
  }

    gsap.to(container, {
      rotation: 10,
      x: 300,
      y: 450,
      scale: 1.5,
      duration: 1.25,
      ease: "power4.inOut",
    });

    animateMenuToggle(true);

    gsap.to(menuContent, {
      rotation: 0,
      x: 0,
      y: 0,
      scale: 1,
      opacity: 1,
      duration: 1.25,
      ease: "power4.inOut",
    });

    gsap.to([".link a", ".social a"], {
      y: "0%",
      delay: 0.75,
      opacity: 1,
      duration: 1,
      stagger: 0.1,
      ease: "power3.out",
    });

    gsap.to(menuOverlay, {
      clipPath: "polygon(0% 0%, 100% 0%, 100% 175%, 0% 100%)",
      duration: 1.25,
      ease: "power4.inOut",
      onComplete: () => {
        isOpen = true;
        isAnimating = false;
      },
    });
  }

  function closeMenu() {
    if (isAnimating || !isOpen) return;
    isAnimating = true;
 const trailImg = document.querySelector(".trail-img");
  if (trailImg) {
    trailImg.style.zIndex = "0";
  }

    gsap.to(container, {
      rotation: 0,
      x: 0,
      y: 0,
      scale: 1,
      duration: 1.25,
      ease: "power4.inOut",
    });

    animateMenuToggle(false);

    gsap.to(menuContent, {
      rotation: -15,
      x: -100,
      y: -100,
      scale: 1.5,
      opacity: 0.25,
      duration: 1.25,
      ease: "power4.inOut",
    });

    gsap.to(menuOverlay, {
      clipPath: "polygon(0% 0%, 100% 0%, 100% 0%, 0% 0%)",
      duration: 1.25,
      ease: "power4.inOut",
      onComplete: () => {
        isOpen = false;
        isAnimating = false;
        gsap.set([".link a", ".social a"], { y: "120%" });
        resetPreviewImage();
      },
    });
  }

  menuLinks.forEach((link) => {
    link.addEventListener("mouseover", () => {
      if (!isOpen || isAnimating) return;

      const imgSrc = link.getAttribute("data-img");
      if (!imgSrc) return;

      const previewImages = menuPreviewImg.querySelectorAll("img");
      if (
        previewImages.length > 0 &&
        previewImages[previewImages.length - 1].src.endsWith(imgSrc)
      )
        return;

      const newPreviewImg = document.createElement("img");
      newPreviewImg.src = imgSrc;
      newPreviewImg.style.opacity = "0";
      newPreviewImg.style.transform = "scale(1.25) rotate(10deg)";

      menuPreviewImg.appendChild(newPreviewImg);
      cleanupPreviewpreviewImages();

      gsap.to(newPreviewImg, {
        opacity: 1,
        scale: 1,
        rotation: 0,
        duration: 0.75,
        ease: "power2.out",
      });
    });
  });
});

// parallex

// image trail 

document.addEventListener("DOMContentLoaded", () => {
  

  const container = document.querySelector(".trail-container");
  const isMobile = window.innerWidth < 768;
  const config = {
    imageCount: isMobile ? 15 : 35,
    imageLifespan: 350,
    removalDelay: 50,
    mouseThreshold: 100,
    scrollThreshold: 50,
    idleCursorInterval: 300,
    inDuration: 750,
    outDuration: 1000,
    inEasing: "cubic-bezier(.07,.5,.5,1)",
    outEasing: "cubic-bezier(.87, 0, .13, 1)",
  };
  

  const images = Array.from(
    { length: config.imageCount },
    (_, i) => `trail/img${i + 1}.jpeg`
  );
  const trail = [];

  let mouseX = 0,
    mouseY = 0,
    lastMouseX = 0,
    lastMouseY = 0;
  let isMoving = false,
    isCursorInContainer = false;
  let lastRemovalTime = 0,
    lastSteadyImageTime = 0,
    lastScrollTime = 0;
  let isScrolling = false,
    scrollTicking = false;

  const isInContainer = (x, y) => {
    const rect = container.getBoundingClientRect();
    return (
      x >= rect.left && x <= rect.right && y >= rect.top && y <= rect.bottom
    );
  };

  const setInitialMousePos = (event) => {
    mouseX = event.clientX;
    mouseY = event.clientY;
    lastMouseX = mouseX;
    lastMouseY = mouseY;
    isCursorInContainer = isInContainer(mouseX, mouseY);
    document.removeEventListener("mouseover", setInitialMousePos, false);
  };
  document.addEventListener("mouseover", setInitialMousePos, false);

  const hasMovedEnough = () => {
    const distance = Math.sqrt(
      Math.pow(mouseX - lastMouseX, 2) + Math.pow(mouseY - lastMouseY, 2)
    );
    return distance > config.mouseThreshold;
  };

  const createTrailImage = () => {
    if (!isCursorInContainer) return;

    const now = Date.now();

    if (isMoving && hasMovedEnough()) {
      lastMouseX = mouseX;
      lastMouseY = mouseY;
      createImage();
      return;
    }

    if (!isMoving && now - lastSteadyImageTime >= config.idleCursorInterval) {
      lastSteadyImageTime = now;
      createImage();
    }
  };

  const createImage = () => {
    const img = document.createElement("img");
    img.classList.add("trail-img");

    const randomIndex = Math.floor(Math.random() * images.length);
    const rotation = (Math.random() - 0.5) * 50;
    img.src = images[randomIndex];

    const rect = container.getBoundingClientRect();
    const relativeX = mouseX - rect.left;
    const relativeY = mouseY - rect.top;

    img.style.left = `${relativeX}px`;
    img.style.top = `${relativeY}px`;
    img.style.transform = `translate(-50%, -50%) rotate(${rotation}deg) scale(0)`;
    img.style.transition = `transform ${config.inDuration}ms ${config.inEasing}`;

    container.appendChild(img);

    setTimeout(() => {
      img.style.transform = `translate(-50%, -50%) rotate(${rotation}deg) scale(1)`;
    }, 10);

    trail.push({
      element: img,
      rotation: rotation,
      removeTime: Date.now() + config.imageLifespan,
    });
  };

  const createScrollTrailImage = () => {
    if (!isCursorInContainer) return;

    lastMouseX += (config.mouseThreshold + 10) * (Math.random() > 0.5 ? 1 : -1);
    lastMouseY += (config.mouseThreshold + 10) * (Math.random() > 0.5 ? 1 : -1);

    createImage();

    lastMouseX = mouseX;
    lastMouseY = mouseY;
  };

  const removeOldImages = () => {
    const now = Date.now();

    if (now - lastRemovalTime < config.removalDelay || trail.length === 0)
      return;

    const oldestImage = trail[0];
    if (now >= oldestImage.removeTime) {
      const imgToRemove = trail.shift();

      imgToRemove.element.style.transition = `transform ${config.outDuration}ms ${config.outEasing}`;
      imgToRemove.element.style.transform = `translate(-50%, -50%) rotate(${imgToRemove.rotation}deg) scale(0)`;

      lastRemovalTime = now;

      setTimeout(() => {
        if (imgToRemove.element.parentNode) {
          imgToRemove.element.parentNode.removeChild(imgToRemove.element);
        }
      }, config.outDuration);
    }
  };

  document.addEventListener("mousemove", (e) => {
    mouseX = e.clientX;
    mouseY = e.clientY;
    isCursorInContainer = isInContainer(mouseX, mouseY);

    if (isCursorInContainer) {
      isMoving = true;
      clearTimeout(window.moveTimeout);
      window.moveTimeout = setTimeout(() => {
        isMoving = false;
      }, 100);
    }
  });

  window.addEventListener(
    "scroll",
    () => {
      isCursorInContainer = isInContainer(mouseX, mouseY);

      if (isCursorInContainer) {
        isMoving = true;
        lastMouseX += (Math.random() - 0.5) * 10;

        clearTimeout(window.scrollTimeout);
        window.scrollTimeout = setTimeout(() => {
          isMoving = false;
        }, 100);
      }
    },
    { passive: true }
  );

  window.addEventListener(
    "scroll",
    () => {
      const now = Date.now();
      isScrolling = true;

      if (now - lastScrollTime < config.scrollThreshold) return;

      lastScrollTime = now;

      if (!scrollTicking) {
        requestAnimationFrame(() => {
          if (isScrolling) {
            createScrollTrailImage();
            isScrolling = false;
          }
          scrollTicking = false;
        });
        scrollTicking = true;
      }
    },
    { passive: true }
  );

  const animate = () => {
    createTrailImage();
    removeOldImages();
    requestAnimationFrame(animate);
  };
  animate();
});

// about us section..

  gsap.registerPlugin(ScrollTrigger);

  gsap.utils.toArray('.team-box').forEach((box, i) => {
    const img = box.querySelector("img");
    const name = box.querySelector("h2");
    const desc = box.querySelector("p");

    // Image animation: clip reveal + scale down
    gsap.to(img, {
      clipPath: "inset(0 0 0% 0)",
      scale: 1,
      duration: 1.2,
      ease: "power3.out",
      delay: i * 0.2,
      scrollTrigger: {
        trigger: box,
        start: "top 80%",
        toggleActions: "play none none none"
      }
    });

    // Text fade up
    gsap.to([name, desc], {
      opacity: 1,
      y: 0,
      duration: 0.8,
      ease: "power2.out",
      delay: i * 0.25 + 0.1,
      scrollTrigger: {
        trigger: box,
        start: "top 80%",
        toggleActions: "play none none none"
      }
    });
  });

  // action section

   gsap.utils.toArray(".section-bg").forEach((section, i) => {
            const bg = section.querySelector(".bg");

            gsap.to(bg, {
                yPercent: 50, // Move background 20% slower
                ease: "none",
                scrollTrigger: {
                    trigger: section,
                    start: "top bottom", // Start when section top hits viewport bottom
                    end: "bottom top", // End when section bottom hits viewport top
                    scrub: true, // Smoothly tie animation to scroll
                }
            });
        });
  // image show case..

   document.addEventListener("DOMContentLoaded", () => {
  const lenis = new Lenis();

  lenis.on("scroll", ScrollTrigger.update);
  gsap.ticker.add((time) => {
    lenis.raf(time * 1000);
  });
  gsap.ticker.lagSmoothing(0);

  document.querySelectorAll(".img:not([data-origin])").forEach((img, index) => {
    img.setAttribute("data-origin", index % 2 === 0 ? "left" : "right");
  });

  gsap.set(".img", { scale: 0, force3D: true });

  const rows = document.querySelectorAll(".row");

  rows.forEach((row, index) => {
    const rowImages = row.querySelectorAll(".img");

    if (rowImages.length > 0) {
      row.id = `row-${index}`;

      ScrollTrigger.create({
        id: `scaleIn-${index}`,
        trigger: row,
        start: "top bottom",
        end: "bottom bottom-=10%",
        scrub: 1,
        invalidateOnRefresh: true,
        onUpdate: function (self) {
          if (self.isActive) {
            const progress = self.progress;
            const easedProgress = Math.min(1, progress * 1.2);
            const scaleValue = gsap.utils.interpolate(0, 1, easedProgress);

            rowImages.forEach((img) => {
              gsap.set(img, {
                scale: scaleValue,
                force3D: true,
              });
            });

            if (progress > 0.95) {
              gsap.set(rowImages, { scale: 1, force3D: true });
            }
          }
        },
        onLeave: function () {
          gsap.set(rowImages, { scale: 1, force3D: true });
        },
      });

      ScrollTrigger.create({
        id: `scaleOut-${index}`,
        trigger: row,
        start: "top top",
        end: "bottom top",
        pin: true,
        pinSpacing: false,
        scrub: 1,
        invalidateOnRefresh: true,
        onEnter: function () {
          gsap.set(rowImages, { scale: 1, force3D: true });
        },
        onUpdate: function (self) {
          if (self.isActive) {
            const scale = gsap.utils.interpolate(1, 0, self.progress);

            rowImages.forEach((img) => {
              gsap.set(img, {
                scale: scale,
                force3D: true,
                clearProps: self.progress === 1 ? "scale" : "",
              });
            });
          } else {
            const isAbove = self.scroll() < self.start;
            if (isAbove) {
              gsap.set(rowImages, {
                scale: 1,
                force3D: true,
              });
            }
          }
        },
      });

      ScrollTrigger.create({
        id: `marker-${index}`,
        trigger: row,
        start: "bottom bottom",
        end: "top top",
        onEnter: function () {
          const scaleOut = ScrollTrigger.getById(`scaleOut-${index}`);
          if (scaleOut && scaleOut.progress === 0) {
            gsap.set(rowImages, { scale: 1, force3D: true });
          }
        },
        onLeave: function () {
          const scaleOut = ScrollTrigger.getById(`scaleOut-${index}`);
          if (scaleOut && scaleOut.progress === 0) {
            gsap.set(rowImages, { scale: 1, force3D: true });
          }
        },
        onEnterBack: function () {
          const scaleOut = ScrollTrigger.getById(`scaleOut-${index}`);
          if (scaleOut && scaleOut.progress === 0) {
            gsap.set(rowImages, { scale: 1, force3D: true });
          }
        },
      });
    }
  });

  window.addEventListener("resize", () => {
    ScrollTrigger.refresh(true);
  });
});


// google reviews..


gsap.registerPlugin(ScrollTrigger);
 // Function to create marquee animation tied to scroll
    function createMarqueeAnimation(element, direction, distance) {
      gsap.to(element, {
        x: direction * distance,
        ease: "power1.out", // Smooth easing for natural movement
        scrollTrigger: {
          trigger: element,
          start: "top bottom", // Start when element enters viewport
          end: "bottom top", // End when element leaves viewport
          scrub: 0.5, // Smoothly syncs with scroll, slight delay for silkiness
          invalidateOnRefresh: true // Recalculates on resize
        }
      });
    }

    // Top text: left to right
    createMarqueeAnimation("#top-text", 1, window.innerWidth * 0.2);

    // Row 1 images: right to left
    createMarqueeAnimation("#row1", -1, window.innerWidth * 0.3);

    // Row 2 images: left to right
    createMarqueeAnimation("#row2", 1, window.innerWidth * 0.2);

    // // Row 3 images: left to right
    // createMarqueeAnimation("#row3", -1, window.innerWidth * 1);

    // // Row 4 images: left to right
    // createMarqueeAnimation("#row4", 1, window.innerWidth * 0.5);

    // // Row 5 images: left to right
    // createMarqueeAnimation("#row5", -1, window.innerWidth * 1);

    // // Row 6 images: left to right
    // createMarqueeAnimation("#row6", 1, window.innerWidth * 0.5);

    // Bottom text: right to left
    createMarqueeAnimation("#bottom-text", -1, window.innerWidth * 0.5);


    // artist gallery section

    const artists = [
      {
        name: "Sagar Chaudhary",
        image: "./artist/artist-one.jpg",
        artworks: [
          "./artist/artist-one.jpg",
          "./artist/artist-two.jpg",
          "./artist/artist-three.jpg"
        ]
      },
      {
        name: "Imran Bhagat",
        image: "./artist/artist-two.jpg",
        artworks: [
          "./artist/artist-two.jpg",
          "./artist/artist-one.jpg",
          "./artist/artist-three.jpg",
          "./artist/artist-two.jpg"
        ]
      },
      {
        name: "Chetan Chaudhary",
        image: "./artist/artist-three.jpg",
        artworks: [
          "./artist/artist-three.jpg",
          "./artist/artist-one.jpg",
          "./artist/artist-two.jpg",
          "./artist/artist-one.jpg",
          "./artist/artist-three.jpg"
        ]
      },
      {
        name: "Bront M'Kae",
        image: "./artist/artist-two.jpg",
        artworks: [
           "./artist/artist-three.jpg",
          "./artist/artist-one.jpg",
        ]
      }
    ];

    const artworkSlider = document.getElementById("artworkSlider");
    const dotNav = document.getElementById("dotNav");
    const artistName = document.getElementById("artistName");
    const artistSlides = document.getElementById("artistSlides");
    const leftArrow = document.getElementById("leftArrow");
    const rightArrow = document.getElementById("rightArrow");

    let currentArtistIndex = 0;
    let currentArtworkIndex = 0;
    let isAnimating = false;
    const visibleSlides = 4; // Show 4 artists at a time
    const slideWidth = 100 / visibleSlides; // 25%

    // Initialize artist slider with clones for seamless looping
    function initializeArtistSlider() {
      artistSlides.innerHTML = "";
      const totalArtists = artists.length;

      // Add last two artists as clones at the start
      for (let i = totalArtists - 2; i < totalArtists; i++) {
        const artist = artists[i];
        const clone = document.createElement("div");
        clone.className = "artist-slide";
        clone.innerHTML = `<img src="${artist.image}" alt="${artist.name}">`;
        artistSlides.appendChild(clone);
      }

      // Add actual artists
      artists.forEach((artist, index) => {
        const slide = document.createElement("div");
        slide.className = "artist-slide";
        slide.dataset.index = index; // Store index for animation
        slide.innerHTML = `<img src="${artist.image}" alt="${artist.name}">`;
        artistSlides.appendChild(slide);
      });

      // Add first two artists as clones at the end
      for (let i = 0; i < 2; i++) {
        const artist = artists[i];
        const clone = document.createElement("div");
        clone.className = "artist-slide";
        clone.innerHTML = `<img src="${artist.image}" alt="${artist.name}">`;
        artistSlides.appendChild(clone);
      }

      // Set initial position (after the first two clones)
      artistSlides.style.transition = "none";
      artistSlides.style.transform = `translateX(-${2 * slideWidth}%)`;
      setTimeout(() => {
        artistSlides.style.transition = "transform 0.5s ease";
      }, 0);

      // Initialize artwork slider and name for the first artist
      currentArtistIndex = 0;
      updateArtworkSlider(currentArtistIndex);
      updateArtistName();

      // GSAP Animations on Scroll
      setupScrollAnimations();
    }

    // Setup GSAP scroll animations
   function setupScrollAnimations() {
  // Right Column: Stack artist slides and animate to original positions
  const artistSlidesElements = document.querySelectorAll(".artist-slide");
  artistSlidesElements.forEach((slide, i) => {
    // Initial state: stack all slides at the first position
    gsap.set(slide, {
      x: -i * 100 * slideWidth / 100 // Stack at the first slide position
    });

    // Animate to original position
    gsap.to(slide, {
      x: 0,
      duration: 1,
      ease: "power3.out",
      delay: i * 0.1,
      scrollTrigger: {
        trigger: ".right-column",
        start: "top 80%",
        toggleActions: "play none none none"
      }
    });
  });
}

    let isFirstLoad = true;

    // Initialize artwork slider
    function updateArtworkSlider(artistIndex) {
  const artworks = artists[artistIndex].artworks;
  artworkSlider.innerHTML = "";
  dotNav.innerHTML = "";

  // Create artwork slides
  artworks.forEach((artwork, index) => {
    const slide = document.createElement("div");
    slide.className = `artwork-slide ${index === 0 ? "active" : ""}`;
    slide.innerHTML = `<img src="${artwork}" alt="Artwork ${index + 1}">`;
    artworkSlider.appendChild(slide);

    // Create dot for each artwork
    const dot = document.createElement("div");
    dot.className = `dot ${index === 0 ? "active" : ""}`;
    dot.addEventListener("click", () => {
      currentArtworkIndex = index;
      updateArtworkDisplay(artistIndex);
    });
    dotNav.appendChild(dot);
  });

  currentArtworkIndex = 0; // Reset to first artwork
  updateArtworkDisplay(artistIndex);

  // Apply clip-path animation only on first load for the first image
  if (isFirstLoad) {
    const firstImage = document.querySelector(".artwork-slide.active img");
    if (firstImage) {
      gsap.set(firstImage, { clipPath: "inset(0 0 100% 0)" });
      gsap.to(firstImage, {
        clipPath: "inset(0 0 0% 0)",
        scale: 1,
        duration: 1.2,
        ease: "power3.out",
        scrollTrigger: {
          trigger: ".left-column",
          start: "top 80%",
          toggleActions: "play none none none"
        }
      });
    }
    isFirstLoad = false; // Disable clip-path for subsequent changes
  }
}

    // Update artwork display
    function updateArtworkDisplay(artistIndex) {
      const slides = document.querySelectorAll(".artwork-slide");
      const dots = document.querySelectorAll(".dot");
      slides.forEach((slide, index) => {
        slide.classList.toggle("active", index === currentArtworkIndex);
      });
      dots.forEach((dot, index) => {
        dot.classList.toggle("active", index === currentArtworkIndex);
      });
    }

    // Update artist name with fade effect
    function updateArtistName() {
      artistName.classList.add("fade");
      setTimeout(() => {
        artistName.textContent = artists[currentArtistIndex].name;
        artistName.classList.remove("fade");
      }, 300); // Match CSS transition duration
    }

    // Update artist slider position
    function updateArtistSlider(direction) {
      if (isAnimating) return;
      isAnimating = true;

      // Calculate new position
      let translateX = -((currentArtistIndex + 2) * slideWidth); // +2 for the two clones at the start
      artistSlides.style.transform = `translateX(${translateX}%)`;

      // Handle looping
      artistSlides.addEventListener("transitionend", function handler() {
        if (direction === "right" && currentArtistIndex >= artists.length - 2) {
          currentArtistIndex = (currentArtistIndex + 2) % artists.length - 2;
          if (currentArtistIndex < 0) currentArtistIndex += artists.length;
          artistSlides.style.transition = "none";
          artistSlides.style.transform = `translateX(-${(currentArtistIndex + 2) * slideWidth}%)`;
          setTimeout(() => {
            artistSlides.style.transition = "transform 0.5s ease";
          }, 0);
        } else if (direction === "left" && currentArtistIndex <= 1) {
          currentArtistIndex = (currentArtistIndex - 2 + artists.length) % artists.length + 2;
          if (currentArtistIndex >= artists.length) currentArtistIndex -= artists.length;
          artistSlides.style.transition = "none";
          artistSlides.style.transform = `translateX(-${(currentArtistIndex + 2) * slideWidth}%)`;
          setTimeout(() => {
            artistSlides.style.transition = "transform 0.5s ease";
          }, 0);
        }
        updateArtworkSlider(currentArtistIndex);
        updateArtistName();
        isAnimating = false;
        artistSlides.removeEventListener("transitionend", handler);
      }, { once: true });
    }

    // Handle right arrow click
    rightArrow.addEventListener("click", () => {
      if (isAnimating) return;
      currentArtistIndex = (currentArtistIndex + 1) % artists.length;
      updateArtistSlider("right");
    });

    // Handle left arrow click
    leftArrow.addEventListener("click", () => {
      if (isAnimating) return;
      currentArtistIndex = (currentArtistIndex - 1 + artists.length) % artists.length;
      updateArtistSlider("left");
    });

    // Initialize
    initializeArtistSlider();
    