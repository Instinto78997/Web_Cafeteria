const revealSections = document.querySelectorAll(".section-reveal");
const reservationForm = document.querySelector(".reservation-form");
const reservationMessage = document.querySelector(".reservation-message");

if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver(
        (entries) => {
            entries.forEach((entry) => {
                if (!entry.isIntersecting) {
                    return;
                }

                entry.target.classList.add("is-visible");
                observer.unobserve(entry.target);
            });
        },
        {
            threshold: 0.18,
        }
    );

    revealSections.forEach((section) => observer.observe(section));
} else {
    revealSections.forEach((section) => section.classList.add("is-visible"));
}

if (reservationForm && reservationMessage) {
    reservationForm.addEventListener("submit", (event) => {
        event.preventDefault();

        const formData = new FormData(reservationForm);
        const name = formData.get("nombre");
        const date = formData.get("fecha");
        const time = formData.get("hora");

        reservationMessage.textContent = `Gracias, ${name}. Tu solicitud para el ${date} a las ${time} fue recibida.`;
        reservationForm.reset();
    });
}
