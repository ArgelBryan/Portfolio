/* =========================================
   ELEMENTS
========================================= */

const sections = document.querySelectorAll("section");
const navLinks = document.querySelectorAll(".nav-links a");

const menuToggle = document.querySelector(".menu-toggle");
const mobileNav = document.querySelector("#mobile-nav");
const menuOverlay = document.querySelector(".menu-overlay");

const logo = document.querySelector(".logo a");
const cvButton = document.querySelector(".sidebar-cv .cv");

const header = document.querySelector("header");

let currentActive = document.querySelector(".nav-links a.active");


/* =========================================
   MOBILE MENU
========================================= */

function openMenu() {

    mobileNav.classList.add("active");
    menuOverlay.classList.add("active");
    menuToggle.classList.add("active");

    menuToggle.setAttribute("aria-expanded", "true");
    menuToggle.setAttribute(
        "aria-label",
        "Close navigation menu"
    );

}


function closeMenu() {

    mobileNav.classList.remove("active");
    menuOverlay.classList.remove("active");
    menuToggle.classList.remove("active");

    menuToggle.setAttribute("aria-expanded", "false");
    menuToggle.setAttribute(
        "aria-label",
        "Open navigation menu"
    );

}


/* =========================================
   HAMBURGER BUTTON
========================================= */

menuToggle.addEventListener("click", (event) => {

    event.stopPropagation();

    if (mobileNav.classList.contains("active")) {
        closeMenu();
    } else {
        openMenu();
    }

});


/* =========================================
   CLOSE MENU — NAV LINKS
========================================= */

navLinks.forEach(link => {

    link.addEventListener("click", () => {
        closeMenu();
    });

});


/* =========================================
   CLOSE MENU — OVERLAY
========================================= */

menuOverlay.addEventListener("click", () => {
    closeMenu();
});


/* =========================================
   CLOSE MENU — LOGO
========================================= */

logo.addEventListener("click", () => {
    closeMenu();
});


/* =========================================
   CLOSE MENU — CV
========================================= */

cvButton.addEventListener("click", () => {
    closeMenu();
});


/* =========================================
   SCROLL
========================================= */

window.addEventListener("scroll", () => {

    /* Close mobile menu when scrolling */

    if (mobileNav.classList.contains("active")) {
        closeMenu();
    }


    /* -----------------------------------------
       ACTIVE NAVIGATION
    ----------------------------------------- */

    const trigger =
        window.scrollY + window.innerHeight / 2;

    sections.forEach(section => {

        const sectionTop = section.offsetTop;
        const sectionHeight = section.offsetHeight;

        if (
            trigger >= sectionTop &&
            trigger < sectionTop + sectionHeight
        ) {

            const newActive = document.querySelector(
                `.nav-links a[href="#${section.id}"]`
            );

            if (
                newActive &&
                newActive !== currentActive
            ) {

                currentActive?.classList.remove("active");

                newActive.classList.add("active");

                currentActive = newActive;

            }

        }

    });

});


/* =========================================
   HEADER SCROLL SHADOW
========================================= */

window.addEventListener("scroll", () => {

    header.classList.toggle(
        "scrolled",
        window.scrollY > 0
    );

});

/* =========================================
   MEDIA MODAL
========================================= */

const videoModal =
    document.querySelector("#video-modal");

const modalVideo =
    document.querySelector("#modal-video");

const modalImage =
    document.querySelector("#modal-image");

const modalClose =
    document.querySelector("#video-modal-close");


const previousButton =
    document.querySelector("#video-prev");

const nextButton =
    document.querySelector("#video-next");


const videoIndicators =
    document.querySelector("#video-indicators");


const projectMedia =
    document.querySelectorAll(".project-media");


let currentGroup = [];
let currentIndex = 0;


/* =========================================
   CONTROL TIMER
========================================= */

let controlsTimeout;

let touchShowTimeout;
let touchHideTimeout;

const touchControlsShowDelay = 250;
const touchControlsHideDelay = 400;
const touchControlsAutoHideDelay = 2550;

/* =========================================
   OPEN SELECTED MEDIA
========================================= */

projectMedia.forEach(media => {

    const playButton =
        media.querySelector(".play-button");


    function openSelectedMedia() {

        const group =
            media.closest(".project-group");


        if (!group) return;


        /*
         * Get ALL media in this project group.
         *
         * This includes:
         * - Videos
         * - Images
         */

        currentGroup =
            Array.from(
                group.querySelectorAll(
                    ".project-media"
                )
            );


        currentIndex =
            currentGroup.indexOf(media);


        openMedia(currentIndex);

    }


    media.addEventListener(
        "click",
        openSelectedMedia
    );


    /*
     * Play button
     *
     * Prevent the click from firing twice.
     */

    if (playButton) {

        playButton.addEventListener(
            "click",
            event => {

                event.stopPropagation();

                openSelectedMedia();

            }
        );

    }

});


/* =========================================
   OPEN MEDIA
========================================= */

function openMedia(index) {

    currentIndex = index;


    const selectedMedia =
        currentGroup[currentIndex];


    if (!selectedMedia) return;


    const selectedVideo =
        selectedMedia.querySelector("video");


    const selectedImage =
        selectedMedia.querySelector("img");


    /*
     * Stop the previous video
     */

    modalVideo.pause();


    /*
     * Determine whether the selected
     * media is a video or image.
     */

    if (selectedVideo) {

        /* ==============================
           VIDEO
        ============================== */

        modalImage.style.display = "none";


        modalImage.removeAttribute("src");


        modalVideo.style.display = "block";


        modalVideo.src =
            selectedVideo.currentSrc ||
            selectedVideo.src;


        /*
         * Keep your working video setup.
         */

        modalVideo.play();


    } else if (selectedImage) {

        /* ==============================
           IMAGE
        ============================== */

        modalVideo.pause();


        modalVideo.removeAttribute("src");


        modalVideo.load();


        modalVideo.style.display = "none";


        modalImage.style.display = "block";


        modalImage.src =
            selectedImage.currentSrc ||
            selectedImage.src;


        modalImage.alt =
            selectedImage.alt || "";

    }


    /*
     * Open modal
     */

    videoModal.classList.add("active");


    document.body.style.overflow = "hidden";


    /*
     * Create dots
     */

    createIndicators();


    /*
     * Update navigation
     */

    updateNavigation();

}


/* =========================================
   VIDEO CONTROLS VISIBILITY
========================================= */

const videoScreen =
    document.querySelector(".video-screen");


/* =========================================
   SHOW CONTROLS
========================================= */

function showVideoControls() {

    videoModal.classList.add(
        "show-controls"
    );


    clearTimeout(
        controlsTimeout
    );


    controlsTimeout =
        setTimeout(() => {

            videoModal.classList.remove(
                "show-controls"
            );

        }, 2500);

}


/* =========================================
   MOUSE ENTER MEDIA
========================================= */

videoScreen.addEventListener(
    "mouseenter",
    () => {

        if (
            !videoModal.classList.contains(
                "active"
            )
        ) {
            return;
        }


        showVideoControls();

    }
);


/* =========================================
   MOUSE MOVE MEDIA
========================================= */

videoScreen.addEventListener(
    "mousemove",
    () => {

        if (
            !videoModal.classList.contains(
                "active"
            )
        ) {
            return;
        }


        showVideoControls();

    }
);


/* =========================================
   MOUSE LEAVE MEDIA
========================================= */

videoScreen.addEventListener(
    "mouseleave",
    () => {

        clearTimeout(
            controlsTimeout
        );


        videoModal.classList.remove(
            "show-controls"
        );

    }
);


/* =========================================
   CREATE DOT INDICATORS
========================================= */

function createIndicators() {

    videoIndicators.innerHTML = "";


    currentGroup.forEach(
        (media, index) => {

            const dot =
                document.createElement(
                    "button"
                );


            dot.classList.add(
                "video-dot"
            );


            dot.type = "button";


            dot.setAttribute(
                "aria-label",
                `Go to media ${index + 1}`
            );


            dot.addEventListener(
                "click",
                () => {

                    openMedia(index);

                }
            );


            videoIndicators.appendChild(
                dot
            );

        }
    );


    updateIndicators();

}


/* =========================================
   UPDATE ACTIVE DOT
========================================= */
function updateIndicators() {

    const dots =
        videoIndicators.querySelectorAll(
            ".video-dot"
        );

    dots.forEach(
        (dot, index) => {

            dot.classList.toggle(
                "active",
                index === currentIndex
            );

        }
    );
dots.forEach(
    (dot, index) => {

        const distance =
            Math.abs(index - currentIndex);

        dot.classList.remove(
            "active",
            "distance-1",
            "distance-2",
            "distance-3"
        );

        if (distance === 0) {

            dot.classList.add("active");

        }

        else if (distance === 1) {

            dot.classList.add("distance-1");

        }

        else if (distance === 2) {

            dot.classList.add("distance-2");

        }

        else {

            dot.classList.add("distance-3");

        }

    }
);

    /* =========================================
       CENTER ACTIVE DOT
    ========================================= */

    const activeDot =
        dots[currentIndex];

    if (!activeDot) return;


    const wrapper =
        document.querySelector(
            ".video-indicators-wrapper"
        );


    const wrapperCenter =
        wrapper.offsetWidth / 2;


    const dotCenter =
        activeDot.offsetLeft +
        activeDot.offsetWidth / 2;


    const offset =
        wrapperCenter - dotCenter;


    videoIndicators.style.transform =
        `translateX(${offset}px)`;

}

/* =========================================
   UPDATE NAVIGATION
========================================= */

function updateNavigation() {

    /*
     * Disable Previous on first media
     */

    previousButton.disabled =
        currentIndex === 0;


    /*
     * Disable Next on last media
     */

    nextButton.disabled =
        currentIndex ===
        currentGroup.length - 1;


    updateIndicators();

}


/* =========================================
   NEXT MEDIA
========================================= */

nextButton.addEventListener(
    "click",
    () => {

        if (
            currentIndex <
            currentGroup.length - 1
        ) {

            openMedia(
                currentIndex + 1
            );

        }

    }
);


/* =========================================
   PREVIOUS MEDIA
========================================= */

previousButton.addEventListener(
    "click",
    () => {

        if (
            currentIndex > 0
        ) {

            openMedia(
                currentIndex - 1
            );

        }

    }
);


/* =========================================
   CLOSE MEDIA MODAL
========================================= */

function closeVideoModal() {

    /*
     * Stop video
     */

    modalVideo.pause();


    modalVideo.currentTime = 0;


    /*
     * Remove video source
     */

    modalVideo.removeAttribute(
        "src"
    );


    modalVideo.load();


    /*
     * Remove image
     */

    modalImage.removeAttribute(
        "src"
    );


    modalImage.style.display =
        "none";


    modalVideo.style.display =
        "block";


    /*
     * Close modal
     */

    videoModal.classList.remove(
        "active"
    );


    /*
     * Hide X button
     */

    videoModal.classList.remove(
        "show-controls"
    );


    /*
     * Clear controls timer
     */

    clearTimeout(
        controlsTimeout
    );


    /*
     * Restore page scrolling
     */

    document.body.style.overflow =
        "";


    /*
     * Reset gallery
     */

    currentGroup = [];

    currentIndex = 0;

}


/* =========================================
   CLOSE BUTTON
========================================= */

modalClose.addEventListener(
    "click",
    closeVideoModal
);


/* =========================================
   CLICK OUTSIDE MODAL
========================================= */

videoModal.addEventListener(
    "click",
    event => {

        if (
            event.target ===
            videoModal
        ) {

            closeVideoModal();

        }

    }
);


/* =========================================
   KEYBOARD NAVIGATION
========================================= */

document.addEventListener(
    "keydown",
    event => {

        if (
            !videoModal.classList.contains(
                "active"
            )
        ) {
            return;
        }


        /*
         * Escape = close
         */

        if (
            event.key === "Escape"
        ) {

            closeVideoModal();

            return;

        }


        /*
         * Previous
         */

        if (
            event.key === "ArrowLeft" ||
            event.key === "ArrowDown"
        ) {

            if (
                currentIndex > 0
            ) {

                openMedia(
                    currentIndex - 1
                );

            }

        }


        /*
         * Next
         */

        if (
            event.key === "ArrowRight" ||
            event.key === "ArrowUp"
        ) {

            if (
                currentIndex <
                currentGroup.length - 1
            ) {

                openMedia(
                    currentIndex + 1
                );

            }

        }

    }
);
/* =========================================
   TOUCH SWIPE NAVIGATION
========================================= */

let touchStartX = 0;
let touchStartY = 0;

let touchEndX = 0;
let touchEndY = 0;

const edgeSwipeThreshold = 30;


/* =========================================
   TOUCH START
========================================= */

videoScreen.addEventListener(
    "touchstart",
    event => {

        if (
            !videoModal.classList.contains(
                "active"
            )
        ) {
            return;
        }


        touchStartX =
            event.changedTouches[0].screenX;

        touchStartY =
            event.changedTouches[0].screenY;

    },
    {
        passive: true
    }
);


/* =========================================
   TOUCH END
========================================= */

videoScreen.addEventListener(
    "touchend",
    event => {

        if (
            !videoModal.classList.contains(
                "active"
            )
        ) {
            return;
        }

        touchEndX =
            event.changedTouches[0].screenX;

        touchEndY =
            event.changedTouches[0].screenY;


        const distanceX =
            Math.abs(
                touchEndX - touchStartX
            );

        const distanceY =
            Math.abs(
                touchEndY - touchStartY
            );


        /*
         * TAP
         *
         * Only show/hide the X if the
         * finger barely moved.
         */

        if (
            distanceX < 10 &&
            distanceY < 10
        ) {

            clearTimeout(
                touchShowTimeout
            );

            clearTimeout(
                touchHideTimeout
            );


            if (
                videoModal.classList.contains(
                    "show-controls"
                )
            ) {

                touchHideTimeout =
                    setTimeout(() => {

                        videoModal.classList.remove(
                            "show-controls"
                        );

                    }, touchControlsHideDelay);

            } else {

                touchShowTimeout =
                    setTimeout(() => {

                        videoModal.classList.add(
                            "show-controls"
                        );


                        touchHideTimeout =
                            setTimeout(() => {

                                videoModal.classList.remove(
                                    "show-controls"
                                );

                            }, touchControlsAutoHideDelay);

                    }, touchControlsShowDelay);

            }

        }


        /*
         * SWIPE
         *
         * Let your existing swipe
         * navigation handle it.
         */

        handleSwipe();

    },
    {
        passive: true
    }
);

/* =========================================
   HANDLE SWIPE
========================================= */

function handleSwipe() {

    const swipeDistanceX =
        touchEndX - touchStartX;


    const swipeDistanceY =
        touchEndY - touchStartY;


    /*
     * Minimum horizontal distance
     * required to count as a swipe.
     */

    const minimumSwipeDistance = 50;


    /*
     * Ignore the gesture if the
     * vertical movement is larger.
     *
     * This prevents normal vertical
     * gestures from changing media.
     */

    if (
        Math.abs(swipeDistanceX) <
        minimumSwipeDistance
    ) {
        return;
    }


    if (
        Math.abs(swipeDistanceY) >
        Math.abs(swipeDistanceX)
    ) {
        return;
    }
    /*
    * EDGE SWIPE = CLOSE MODAL
    */

    if (
        touchStartX <= edgeSwipeThreshold &&
        swipeDistanceX > minimumSwipeDistance
    ) {

        closeVideoModal();

        return;
    }


    if (
        touchStartX >=
        window.innerWidth - edgeSwipeThreshold &&
        swipeDistanceX < -minimumSwipeDistance
    ) {

        closeVideoModal();

        return;
    }

    /*
     * Swipe LEFT
     *
     * Move to next media.
     */

    if (
        swipeDistanceX < 0
    ) {

        if (
            currentIndex <
            currentGroup.length - 1
        ) {

            openMedia(
                currentIndex + 1
            );

        }

    }


    /*
     * Swipe RIGHT
     *
     * Move to previous media.
     */

    else {

        if (
            currentIndex > 0
        ) {

            openMedia(
                currentIndex - 1
            );

        }

    }

}
/* =========================================
   EDGE SWIPE TO CLOSE MODAL
========================================= */

videoModal.addEventListener(
    "touchstart",
    event => {

        if (
            !videoModal.classList.contains(
                "active"
            )
        ) {
            return;
        }

        const touch =
            event.changedTouches[0];

        const startX =
            touch.screenX;

        const edgeSwipeThreshold = 30;


        if (
            startX <= edgeSwipeThreshold ||
            startX >=
            window.innerWidth - edgeSwipeThreshold
        ) {

            videoModal.dataset.edgeSwipe =
                "true";

            videoModal.dataset.edgeSwipeStartX =
                startX;

        } else {

            videoModal.dataset.edgeSwipe =
                "false";

        }

    },
    {
        passive: true
    }
);


videoModal.addEventListener(
    "touchend",
    event => {

        if (
            !videoModal.classList.contains(
                "active"
            )
        ) {
            return;
        }

        if (
            videoModal.dataset.edgeSwipe !==
            "true"
        ) {
            return;
        }

        const startX =
            Number(
                videoModal.dataset.edgeSwipeStartX
            );

        const endX =
            event.changedTouches[0].screenX;

        const swipeDistance =
            endX - startX;

        const minimumSwipeDistance = 50;


        /*
         * LEFT EDGE → SWIPE RIGHT
         */

        if (
            startX <= 30 &&
            swipeDistance >
            minimumSwipeDistance
        ) {

            closeVideoModal();

            return;
        }


        /*
         * RIGHT EDGE → SWIPE LEFT
         */

        if (
            startX >=
            window.innerWidth - 30 &&
            swipeDistance <
            -minimumSwipeDistance
        ) {

            closeVideoModal();

        }

    },
    {
        passive: true
    }
);

/* =========================================
   EXPERIENCE SLIDER
========================================= */

const experienceGrid =
    document.querySelector(".experience-grid");

const experienceCards =
    document.querySelectorAll(".experience-card");

const experiencePrev =
    document.querySelector(".experience-prev");

const experienceNext =
    document.querySelector(".experience-next");

const experienceIndicators =
    document.querySelector(".experience-indicators");

let experienceIndex = 0;


/* =========================================
   CREATE EXPERIENCE DOTS
========================================= */

function createExperienceIndicators() {

    experienceIndicators.innerHTML = "";

    experienceCards.forEach(
        (card, index) => {

            const dot =
                document.createElement("button");

            dot.classList.add(
                "experience-dot"
            );

            dot.type = "button";

            dot.setAttribute(
                "aria-label",
                `Go to experience ${index + 1}`
            );

            dot.addEventListener(
                "click",
                () => {

                    openExperience(index);

                }
            );

            experienceIndicators.appendChild(
                dot
            );

        }
    );

    updateExperienceIndicators();

}


/* =========================================
   OPEN / GO TO EXPERIENCE
========================================= */
function openExperience(index) {

    if (window.innerWidth > 800) {
        return;
    }

    if (index < 0) {
        index = 0;
    }

    if (index >= experienceCards.length) {
        index = experienceCards.length - 1;
    }

    experienceIndex = index;

    const card =
        experienceCards[experienceIndex];

    const scrollPosition =
        card.offsetLeft -
        (experienceGrid.clientWidth -
            card.offsetWidth) / 2;

    experienceGrid.scrollTo({
        left: scrollPosition,
        behavior: "smooth"
    });

    updateExperienceIndicators();
    updateExperienceButtons();
}


/* =========================================
   UPDATE EXPERIENCE INDICATORS
========================================= */

function updateExperienceIndicators() {

    if (!experienceIndicators) return;

    const dots =
        experienceIndicators.querySelectorAll(
            ".experience-dot"
        );


    dots.forEach(
        (dot, index) => {

            const distance =
                Math.abs(
                    index -
                    experienceIndex
                );


            dot.classList.remove(
                "active",
                "distance-1",
                "distance-2",
                "distance-3"
            );


            if (distance === 0) {

                dot.classList.add("active");

            }

            else if (distance === 1) {

                dot.classList.add("distance-1");

            }

            else if (distance === 2) {

                dot.classList.add("distance-2");

            }

            else {

                dot.classList.add("distance-3");

            }


            /* =========================================
               POSITION DOT RELATIVE TO ACTIVE DOT
            ========================================= */

            const dotSpacing = 16;

            const direction =
                index - experienceIndex;

            dot.style.transform =
                `translate(-50%, -50%)
                 translateX(${direction * dotSpacing}px)`;

        }
    );

}


/* =========================================
   UPDATE EXPERIENCE BUTTONS
========================================= */

function updateExperienceButtons() {

    /*
        Hide Previous on first card.
    */

    experiencePrev.classList.toggle(
        "is-hidden",
        experienceIndex === 0
    );


    /*
        Hide Next on last card.
    */

    experienceNext.classList.toggle(
        "is-hidden",
        experienceIndex ===
        experienceCards.length - 1
    );

}


/* =========================================
   NEXT EXPERIENCE
========================================= */

experienceNext.addEventListener(
    "click",
    () => {

        if (
            experienceIndex <
            experienceCards.length - 1
        ) {

            openExperience(
                experienceIndex + 1
            );

        }

    }
);


/* =========================================
   PREVIOUS EXPERIENCE
========================================= */

experiencePrev.addEventListener(
    "click",
    () => {

        if (experienceIndex > 0) {

            openExperience(
                experienceIndex - 1
            );

        }

    }
);

/* =========================================
   UPDATE INDEX WHEN SWIPING
========================================= */

experienceGrid.addEventListener(
    "scroll",
    () => {

        if (window.innerWidth > 800) {
            return;
        }


        const scrollPosition =
            experienceGrid.scrollLeft;


        let closestIndex = 0;
        let closestDistance = Infinity;


        experienceCards.forEach(
            (card, index) => {

                const cardCenter =
                    card.offsetLeft +
                    card.offsetWidth / 2;

                const gridCenter =
                    scrollPosition +
                    experienceGrid.clientWidth / 2;

                const distance =
                    Math.abs(
                        cardCenter -
                        gridCenter
                    );


                if (
                    distance <
                    closestDistance
                ) {

                    closestDistance =
                        distance;

                    closestIndex =
                        index;

                }

            }
        );


        if (
            closestIndex !==
            experienceIndex
        ) {

            experienceIndex =
                closestIndex;

            updateExperienceIndicators();
            updateExperienceButtons();

        }

    }
);

/* =========================================
   HANDLE WINDOW RESIZE
========================================= */

window.addEventListener(
    "resize",
    () => {

        if (window.innerWidth > 800) {

            experienceIndex = 0;

            experienceGrid.scrollLeft = 0;

        }

        else {

            const card =
                experienceCards[experienceIndex];

            if (card) {

                const scrollPosition =
                    card.offsetLeft -
                    (experienceGrid.clientWidth -
                        card.offsetWidth) / 2;

                experienceGrid.scrollLeft =
                    scrollPosition;

            }

        }


        updateExperienceIndicators();
        updateExperienceButtons();

    }
);


/* =========================================
   INITIALIZE
========================================= */

createExperienceIndicators();

updateExperienceButtons();




/* =========================================
   PROJECT SLIDERS
========================================= */

const projectSliders =
    document.querySelectorAll(".project-slider");


projectSliders.forEach(
    (slider) => {

        const projectGrid =
            slider.querySelector(".project-grid");

        const projectCards =
            slider.querySelectorAll(".project-card");

        const projectPrev =
            slider.querySelector(".project-prev");

        const projectNext =
            slider.querySelector(".project-next");

        const indicatorsWrapper =
            slider.nextElementSibling;

        const projectIndicators =
            indicatorsWrapper?.querySelector(
                ".project-indicators"
            );


        let projectIndex = 0;


        /* =========================================
           CREATE PROJECT DOTS
        ========================================= */

        function createProjectIndicators() {

            if (!projectIndicators) return;

            projectIndicators.innerHTML = "";

            projectCards.forEach(
                (card, index) => {

                    const dot =
                        document.createElement("button");

                    dot.classList.add(
                        "project-dot"
                    );

                    dot.type = "button";

                    dot.setAttribute(
                        "aria-label",
                        `Go to project ${index + 1}`
                    );

                    dot.addEventListener(
                        "click",
                        () => {

                            openProject(index);

                        }
                    );

                    projectIndicators.appendChild(
                        dot
                    );

                }
            );

            updateProjectIndicators();

        }


        /* =========================================
           OPEN / GO TO PROJECT
        ========================================= */

        function openProject(index) {

            /*
                Slider is only active on phone.
            */

            if (window.innerWidth > 800) {
                return;
            }


            /*
                Keep index within
                available cards.
            */

            index =
                Math.max(
                    0,
                    Math.min(
                        index,
                        projectCards.length - 1
                    )
                );


            projectIndex = index;


            const card =
                projectCards[projectIndex];


            /*
                Smoothly move to the
                selected project.
            */

            const scrollPosition =
                card.offsetLeft -
                (projectGrid.clientWidth -
                    card.offsetWidth) / 2;

            projectGrid.scrollTo({

                left: scrollPosition,

                behavior: "smooth"

            });


            updateProjectIndicators();
            updateProjectButtons();

        }


        /* =========================================
           UPDATE PROJECT INDICATORS
        ========================================= */

        function updateProjectIndicators() {

            if (!projectIndicators) return;

            const dots =
                projectIndicators.querySelectorAll(
                    ".project-dot"
                );


            dots.forEach(
                (dot, index) => {

                    const distance =
                        Math.abs(
                            index -
                            projectIndex
                        );


                    dot.classList.remove(
                        "active",
                        "distance-1",
                        "distance-2",
                        "distance-3"
                    );


                    
                    if (distance === 0) {

                    dot.classList.add("active");

                }

                else if (distance === 1) {

                    dot.classList.add("distance-1");

                }

                else if (distance === 2) {

                    dot.classList.add("distance-2");

                }

                else {

                    dot.classList.add("distance-3");

                }


                /* =========================================
                POSITION DOT RELATIVE TO ACTIVE DOT
                ========================================= */

                const dotSpacing = 16;

                const direction =
                    index - projectIndex;

                dot.style.transform =
                    `translate(-50%, -50%)
                    translateX(${direction * dotSpacing}px)`;

                                }
                            );

                        }

        /* =========================================
           UPDATE PROJECT BUTTONS
        ========================================= */

        function updateProjectButtons() {

            if (!projectPrev || !projectNext) {
                return;
            }


            /*
                Hide Previous on first project.
            */

            projectPrev.classList.toggle(
                "is-hidden",
                projectIndex === 0
            );


            /*
                Hide Next on last project.
            */

            projectNext.classList.toggle(
                "is-hidden",
                projectIndex ===
                projectCards.length - 1
            );

        }


        /* =========================================
           NEXT PROJECT
        ========================================= */

        projectNext?.addEventListener(
            "click",
            () => {

                if (
                    projectIndex <
                    projectCards.length - 1
                ) {

                    openProject(
                        projectIndex + 1
                    );

                }

            }
        );


        /* =========================================
           PREVIOUS PROJECT
        ========================================= */

        projectPrev?.addEventListener(
            "click",
            () => {

                if (projectIndex > 0) {

                    openProject(
                        projectIndex - 1
                    );

                }

            }
        );

/* =========================================
   UPDATE INDEX WHEN SWIPING
========================================= */

projectGrid.addEventListener(
    "scroll",
    () => {

        if (window.innerWidth > 800) {
            return;
        }


        const scrollPosition =
            projectGrid.scrollLeft;


        let closestIndex = 0;
        let closestDistance =
            Infinity;


        projectCards.forEach(
            (card, index) => {

                const cardCenter =
                    card.offsetLeft +
                    card.offsetWidth / 2;

                const gridCenter =
                    scrollPosition +
                    projectGrid.clientWidth / 2;

                const distance =
                    Math.abs(
                        cardCenter -
                        gridCenter
                    );


                if (
                    distance <
                    closestDistance
                ) {

                    closestDistance =
                        distance;

                    closestIndex =
                        index;

                }

            }
        );


        if (
            closestIndex !==
            projectIndex
        ) {

            projectIndex =
                closestIndex;

            updateProjectIndicators();
            updateProjectButtons();

        }

    }
);
        /* =========================================
           HANDLE WINDOW RESIZE
        ========================================= */

        window.addEventListener(
            "resize",
            () => {

                if (window.innerWidth > 800) {

                    projectIndex = 0;

                    projectGrid.scrollLeft = 0;

                }

                else {
                    const card =
                        projectCards[projectIndex];

                    if (card) {

                        const scrollPosition =
                            card.offsetLeft -
                            (projectGrid.clientWidth -
                                card.offsetWidth) / 2;

                        projectGrid.scrollLeft =
                            scrollPosition;

                    }

                }


                updateProjectIndicators();
                updateProjectButtons();

            }
        );


        /* =========================================
           INITIALIZE
        ========================================= */

        createProjectIndicators();

        updateProjectButtons();

    }
);
