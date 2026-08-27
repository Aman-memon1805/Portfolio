document.addEventListener("DOMContentLoaded", () => {

    const alerts = document.querySelectorAll(".contact-alert");

    alerts.forEach((alert) => {

        setTimeout(() => {

            alert.classList.add("hide-alert");

            // Remove it after fade animation finishes
            setTimeout(() => {
                alert.remove();
            }, 500);

        }, 4000);

    });

});