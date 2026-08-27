const typewriter = document.getElementById("typewriter");

const texts = [
    "Full Stack Web Developer",
    "MERN Stack Developer",
    "Problem Solver",
    "MCA Student"
];

let textIndex = 0;
let charIndex = 0;
let isDeleting = false;

function typeEffect() {

    // Get current text from array
    const currentText = texts[textIndex];

    if (!isDeleting) {

        // Typing
        typewriter.textContent =
            currentText.substring(0, charIndex + 1);

        charIndex++;

        // Finished typing
        if (charIndex === currentText.length) {

            isDeleting = true;

            // Wait before deleting
            setTimeout(typeEffect, 1500);

            return;
        }

    } else {

        // Deleting
        typewriter.textContent =
            currentText.substring(0, charIndex - 1);

        charIndex--;

        // Finished deleting
        if (charIndex === 0) {

            isDeleting = false;

            // Move to next text
            textIndex++;

            // Go back to first text after last
            if (textIndex === texts.length) {
                textIndex = 0;
            }
        }
    }

    // Typing and deleting speed
    const speed = isDeleting ? 50 : 100;

    setTimeout(typeEffect, speed);
}

typeEffect();