emailjs.init("Ey4gHgnE73PiZdgOK");

const zipForm = document.getElementById("zipForm");
const zipInput = document.getElementById("zip");
const infoForm = document.getElementById("infoForm");
const zipDisplay = document.getElementById("zipDisplay");
const changeZip = document.getElementById("changeZip");
const formMessage = document.getElementById("formMessage");
const infoMessage = document.getElementById("infoMessage");

if (zipForm && zipInput && infoForm && zipDisplay && changeZip && formMessage) {
  zipForm.addEventListener("submit", function (e) {
    e.preventDefault();

    const zipValue = zipInput.value.trim();

    if (!/^\d{5}$/.test(zipValue)) {
      formMessage.textContent = "Please enter a valid 5-digit ZIP code.";
      return;
    }

    formMessage.textContent = "";
    zipDisplay.textContent = zipValue;
    zipForm.style.display = "none";
    infoForm.style.display = "block";
  });

  changeZip.addEventListener("click", function (e) {
    e.preventDefault();

    zipForm.style.display = "block";
    infoForm.style.display = "none";

    if (infoMessage) {
      infoMessage.textContent = "";
    }
  });
}

if (infoForm) {
  infoForm.addEventListener("submit", function (e) {
    e.preventDefault();

    const fullName = document.getElementById("fullName").value.trim();
    const phone = document.getElementById("phone").value.trim();
    const email = document.getElementById("email").value.trim();
    const zip = zipDisplay.textContent.trim();

    if (!fullName || !phone || !email) {
      if (infoMessage) {
        infoMessage.textContent = "Please fill in all fields.";
      } else {
        alert("Please fill in all fields.");
      }
      return;
    }

    const templateParams = {
      full_name: fullName,
      phone: phone,
      email: email,
      zip: zip
    };

    emailjs.send("service_03cnjac", "template_91xr5u9", templateParams)
      .then(function (response) {
        console.log("SUCCESS:", response.status, response.text);
        window.location.href = "/thank-you.html";
      })
      .catch(function (err) {
        console.log("EMAILJS ERROR:", err);

        if (infoMessage) {
          infoMessage.textContent = "Something went wrong. Please call us or try again.";
        } else {
          alert("Failed to send. Please try again.");
        }
      });
  });
}

const promoBar = document.getElementById("promoBar");
const promoClose = document.querySelector(".promo-close");

if (promoBar && promoClose) {
  promoClose.addEventListener("click", function () {
    promoBar.style.display = "none";
  });
}

// Enables click-and-drag scrolling for the projects slider on mobile and tablet
const projectsSlider = document.querySelector(".projects-slider");

if (projectsSlider) {
  let isDown = false;
  let startX = 0;
  let scrollLeft = 0;

  projectsSlider.addEventListener("mousedown", function (e) {
    isDown = true;
    projectsSlider.classList.add("is-dragging");
    startX = e.pageX - projectsSlider.offsetLeft;
    scrollLeft = projectsSlider.scrollLeft;
  });

  projectsSlider.addEventListener("mouseleave", function () {
    isDown = false;
    projectsSlider.classList.remove("is-dragging");
  });

  projectsSlider.addEventListener("mouseup", function () {
    isDown = false;
    projectsSlider.classList.remove("is-dragging");
  });

  projectsSlider.addEventListener("mousemove", function (e) {
    if (!isDown) return;
    e.preventDefault();

    const x = e.pageX - projectsSlider.offsetLeft;
    const walk = (x - startX) * 1.35;
    projectsSlider.scrollLeft = scrollLeft - walk;
  });

  projectsSlider.addEventListener("touchstart", function (e) {
    startX = e.touches[0].pageX - projectsSlider.offsetLeft;
    scrollLeft = projectsSlider.scrollLeft;
  }, { passive: true });

  projectsSlider.addEventListener("touchmove", function (e) {
    const x = e.touches[0].pageX - projectsSlider.offsetLeft;
    const walk = (x - startX) * 1.1;
    projectsSlider.scrollLeft = scrollLeft - walk;
  }, { passive: true });
}




// Client reviews mobile slider dots and drag scrolling
const clientReviewsSlider = document.querySelector(".client-reviews-slider");
const clientReviewDots = document.querySelectorAll(".client-review-dots button");
const clientReviewCards = document.querySelectorAll(".client-review-card");

if (clientReviewsSlider && clientReviewDots.length && clientReviewCards.length) {
  clientReviewDots.forEach(function (dot, index) {
    dot.addEventListener("click", function () {
      const targetCard = clientReviewCards[index];

      if (!targetCard) return;

      clientReviewsSlider.scrollTo({
        left: targetCard.offsetLeft - clientReviewsSlider.offsetLeft,
        behavior: "smooth"
      });
    });
  });

  clientReviewsSlider.addEventListener("scroll", function () {
    let activeIndex = 0;

    clientReviewCards.forEach(function (card, index) {
      const cardLeft = card.offsetLeft - clientReviewsSlider.offsetLeft;

      if (clientReviewsSlider.scrollLeft >= cardLeft - card.offsetWidth / 2) {
        activeIndex = index;
      }
    });

    clientReviewDots.forEach(function (dot, index) {
      dot.classList.toggle("active", index === activeIndex);
    });
  });

  let isDown = false;
  let startX = 0;
  let scrollLeft = 0;

  clientReviewsSlider.addEventListener("mousedown", function (e) {
    isDown = true;
    clientReviewsSlider.classList.add("is-dragging");
    startX = e.pageX - clientReviewsSlider.offsetLeft;
    scrollLeft = clientReviewsSlider.scrollLeft;
  });

  clientReviewsSlider.addEventListener("mouseleave", function () {
    isDown = false;
    clientReviewsSlider.classList.remove("is-dragging");
  });

  clientReviewsSlider.addEventListener("mouseup", function () {
    isDown = false;
    clientReviewsSlider.classList.remove("is-dragging");
  });

  clientReviewsSlider.addEventListener("mousemove", function (e) {
    if (!isDown) return;
    e.preventDefault();

    const x = e.pageX - clientReviewsSlider.offsetLeft;
    const walk = (x - startX) * 1.25;
    clientReviewsSlider.scrollLeft = scrollLeft - walk;
  });
}



// Roof FAQ accordion
const faqItems = document.querySelectorAll(".roof-faq-item");

faqItems.forEach(function (item) {
  const question = item.querySelector(".roof-faq-question");

  question.addEventListener("click", function () {
    faqItems.forEach(function (otherItem) {
      if (otherItem !== item) {
        otherItem.classList.remove("active");
      }
    });

    item.classList.toggle("active");
  });
});