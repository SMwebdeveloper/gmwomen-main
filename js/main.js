document.addEventListener("DOMContentLoaded", function () {
  const openBtn = document.getElementById("open-video-modal");
  const modal = document.getElementById("video-modal");
  const closeBtn = document.getElementById("close-video-modal");
  const iframe = document.getElementById("youtube-frame");

  openBtn.addEventListener("click", function () {
    modal.style.display = "flex";
    iframe.src = "https://www.youtube.com/embed/dQw4w9WgXcQ?autoplay=1";
  });

  function closeModal() {
    modal.style.display = "none";
    iframe.src = "https://www.youtube.com/embed/dQw4w9WgXcQ";
  }
  closeBtn.addEventListener("click", closeModal);

  modal.addEventListener("click", function (e) {
    if (e.target === modal) closeModal();
  });

  const burger = document.getElementById("burger-btn");
  const navMenu = document.getElementById("nav-menu-mob");
  const closeBtnMenu = document.getElementById("close");

  closeBtnMenu.addEventListener("click", () => {
    navMenu.classList.remove("open");
    burger.classList.remove("active");
    document.body.classList.remove("menu-open");
  });
  if (burger && navMenu) {
    burger.addEventListener("click", function () {
      navMenu.classList.toggle("open");
      burger.classList.toggle("active");
      document.body.classList.toggle("menu-open");
    });

    document.addEventListener("click", function (e) {
      if (
        navMenu.classList.contains("open") &&
        !navMenu.contains(e.target) &&
        !burger.contains(e.target)
      ) {
        navMenu.classList.remove("open");
        burger.classList.remove("active");
        document.body.classList.remove("menu-open");
      }
    });
  }
  document.querySelectorAll(".problem-item").forEach(function (item) {
    const img = item.querySelector("img");
    const originalSrc = img.getAttribute("src");
    const hoverSrc = "./images/check-gray.png";

    item.addEventListener("mouseenter", function () {
      img.setAttribute("src", hoverSrc);
    });
    item.addEventListener("mouseleave", function () {
      img.setAttribute("src", originalSrc);
    });
  });
  document
    .querySelectorAll(".custom-swiper-nav button img")
    .forEach(function (img) {
      const originalSrc = img.getAttribute("src");
      const hoverSrc = "./images/gray-right-arrow.png"; // Sizda gray icon nomi shunday bo‘lsa

      img.parentElement.addEventListener("mouseenter", function () {
        img.setAttribute("src", hoverSrc);
      });
      img.parentElement.addEventListener("mouseleave", function () {
        img.setAttribute("src", originalSrc);
      });
    });
  document.querySelectorAll(".btn").forEach(function (btn) {
    const img = btn.querySelector("img");
    if (!img) return;
    const originalSrc = img.getAttribute("src");
    const hoverSrc = "./images/slider-right.png";

    btn.addEventListener("mouseenter", function () {
      img.setAttribute("src", hoverSrc);
    });
    btn.addEventListener("mouseleave", function () {
      img.setAttribute("src", originalSrc);
    });
  });

  document.querySelectorAll(".btn-white").forEach(function (btn) {
    const img = btn.querySelector("img");
    if (!img) return;

    const originalSrc = img.getAttribute("src");
    const hoverSrc = "./images/slider-arrow-white.svg";

    btn.addEventListener("mouseenter", function () {
      img.setAttribute("src", hoverSrc);
    });

    btn.addEventListener("mouseleave", function () {
      img.setAttribute("src", originalSrc);
      img.style.transform = "scale(1)";
    });
  });

  //modal
  const registerModal = document.getElementById("register-modal");
  const registerModalClose = document.getElementById("modal-close");

  document.querySelectorAll(".register-modal-open").forEach(function (btn) {
    btn.addEventListener("click", function (e) {
      e.preventDefault();
      if (registerModal) registerModal.style.display = "flex";
    });
  });

  if (registerModal && registerModalClose) {
    registerModalClose.addEventListener("click", function () {
      registerModal.style.display = "none";
    });
    registerModal.addEventListener("click", function (e) {
      if (e.target === registerModal) registerModal.style.display = "none";
    });
  }

  //submit func
  if (registerModal) {
    async function sendBitrix(dataUrl) {
      console.log(111);
      const bitrixUrl = "https://crm.grandmed.ru/rest/89/giddp3s40zxukil0/";
      const urlContact = `${bitrixUrl}crm.contact.add.json?`;
      const response = await fetch(`${urlContact}${dataUrl}`);
      const result = await response.json();

      if (result && result.result) {
        const urlDeal = `${bitrixUrl}crm.lead.add.json?FIELDS[ASSIGNED_BY_ID]=39&FIELDS[CREATED_BY_ID]=39&FIELDS[TITLE]=${"Заявка с сайта Embrylife ЛАБОРАТОРИЯ"}&FIELDS[STAGE_ID]=UC_2XMF4N&FIELDS[SOURCE_ID]=25&FIELDS[UF_REFERRER]=${window?.location?.href || ""}&${dataUrl}&FIELDS[CONTACT_ID]=${result.result}`;

        const response1 = await fetch(urlDeal);
        await response1.json();
      }
    }
    const form = registerModal.querySelector(".modal-form");
    if (form) {
      const nameInput = form.querySelector('input[type="text"]');
      const phoneInput = form.querySelector('input[type="number"]');
      const nameError = nameInput.nextElementSibling;
      const phoneError = phoneInput.nextElementSibling;

      form.addEventListener("submit", async function (e) {
        e.preventDefault();

        // Tozalash
        nameError.textContent = "";
        phoneError.textContent = "";
        nameError.classList.remove("active");
        phoneError.classList.remove("active");

        let hasError = false;
        const name = nameInput.value.trim();
        const phone = phoneInput.value.trim();
        const comment = form.querySelector("textarea")?.value.trim();

        if (!name) {
          nameError.textContent = "Это поле обязательно";
          nameError.classList.add("active");
          hasError = true;
        }

        if (!phone) {
          phoneError.textContent = "Это поле обязательно";
          phoneError.classList.add("active");
          hasError = true;
        }

        if (hasError) return;

        const formData = new FormData(form);

        formData.append("form_text_1", name);
        formData.append("form_checkbox_SIMPLE_QUESTION_757[]", "8");
        formData.append("form_text_115", window.location.href);

        let bitrixUrl = "";

        if (name) {
          const names = name.split(" ");
          bitrixUrl += `FIELDS[NAME]=${encodeURIComponent(names[1] || "")}`;
          bitrixUrl += `&FIELDS[SECOND_NAME]=${encodeURIComponent(names[2] || "")}`;
          bitrixUrl += `&FIELDS[LAST_NAME]=${encodeURIComponent(names[0] || "")}`;
        }
        if (phone) {
          bitrixUrl += `&FIELDS[PHONE][0][VALUE]=${encodeURIComponent(phone)}&FIELDS[PHONE][0][VALUE_TYPE]=WORK`;
        }
        if (comment) {
          bitrixUrl += `&FIELDS[COMMENTS]=${encodeURIComponent(comment)}`;
        }

        try {
          const response = await fetch(
            "https://embrylife.ru/ajax/send-form.php",
            {
              method: "post",
              body: formData,
            }
          );
          await response.json();

          ym(103424570,'reachGoal','SEND_FORM')
          form.reset();

          registerModal.style.display = "none";
          document.getElementById("message-modal").style.display = "flex";

          await sendBitrix(bitrixUrl);
        } catch (e) {
          console.error(e);
        }
      });
    }
  }
  document
    .getElementById("message-modal-close")
    .addEventListener("click", () => {
      document.getElementById("message-modal").style.display = "none";
    });
});
