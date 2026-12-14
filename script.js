
"use strict";

/* =================================
   SKILLUP - MAIN JAVASCRIPT
================================= */

document.addEventListener("DOMContentLoaded", function () {

    // MOBILE NAVIGATION
    const menuToggle = document.getElementById("menuToggle");
    const navMenu = document.getElementById("navMenu");

    if (menuToggle && navMenu) {

        menuToggle.addEventListener("click", function () {

            const isOpen = navMenu.classList.toggle("show");

            menuToggle.setAttribute("aria-expanded", String(isOpen));
            menuToggle.setAttribute(
                "aria-label",
                isOpen ? "Tutup menu" : "Buka menu"
            );

            menuToggle.textContent = isOpen ? "✕" : "☰";

        });

        // Close menu after clicking a link
        const navLinks = navMenu.querySelectorAll("a");

        navLinks.forEach(function (link) {

            link.addEventListener("click", function () {

                navMenu.classList.remove("show");
                menuToggle.setAttribute("aria-expanded", "false");
                menuToggle.textContent = "☰";

            });

        });

    }


    // LEARNING PROGRESS
    const progressNumber = document.getElementById("progressNumber");
    const progressCircle = document.getElementById("progressCircle");
    const progressBar = document.getElementById("progressBar");
    const progressDescription = document.getElementById(
        "progressDescription"
    );

    function getProgressData() {

        const defaultData = {
            completedLessons: 0,
            completedQuizzes: 0
        };

        try {

            const savedData = localStorage.getItem("skillupProgress");

            if (!savedData) {
                return defaultData;
            }

            const parsedData = JSON.parse(savedData);

            return {
                completedLessons: Math.max(
                    0,
                    Number(parsedData.completedLessons) || 0
                ),

                completedQuizzes: Math.max(
                    0,
                    Number(parsedData.completedQuizzes) || 0
                )
            };

        } catch (error) {

            console.error("Progress data could not be read:", error);
            return defaultData;

        }

    }


    function updateProgress() {

        const data = getProgressData();

        const totalActivities = 14;

        const completedActivities =
            data.completedLessons + data.completedQuizzes;

        const percentage = Math.min(
            100,
            Math.round(
                (completedActivities / totalActivities) * 100
            )
        );

        if (progressNumber) {
            progressNumber.textContent = percentage + "%";
        }

        if (progressCircle) {
            progressCircle.style.setProperty(
                "--progress",
                percentage + "%"
            );
        }

        if (progressBar) {
            progressBar.style.width = percentage + "%";
        }

        if (progressDescription) {

            if (percentage === 0) {
                progressDescription.textContent =
                    "Your journey is just beginning!";

            } else if (percentage < 50) {
                progressDescription.textContent =
                    "Great start! Keep learning and growing.";

            } else if (percentage < 100) {
                progressDescription.textContent =
                    "You're making wonderful progress!";

            } else {
                progressDescription.textContent =
                    "Congratulations! You've completed your journey!";
            }

        }

    }


    // INITIALIZE
    updateProgress();

});
