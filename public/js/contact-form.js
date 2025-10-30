document.addEventListener("DOMContentLoaded", () => {
    const form = document.getElementById("contact-form");
    const messages = document.getElementById("form-messages");

    if (!form) return;

    form.addEventListener("submit", async (e) => {
      e.preventDefault();

      const formData = new FormData(form);

      try {
        const response = await fetch("/", {
          method: "POST",
          body: formData,
        });

        if (response.ok) {
          form.classList.add("hidden");
          messages.classList.remove("hidden");
          messages.classList.add("text-green-600");
          messages.textContent = "Thanks! Your message has been sent successfully.";
        } else {
          throw new Error("Form submission failed");
        }
      } catch (error) {
        form.classList.add("hidden");
        messages.classList.remove("hidden");
        messages.classList.add("text-red-600");
        messages.textContent = "Oops! Something went wrong. Please try again.";
      }
    });
  });
