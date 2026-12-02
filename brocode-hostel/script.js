// Sticky header shadow on scroll
const siteHeader = document.getElementById("siteHeader");
window.addEventListener("scroll", () => {
  if (window.scrollY > 12) {
    siteHeader.classList.add("scrolled");
  } else {
    siteHeader.classList.remove("scrolled");
  }
});

// Mobile navigation drawer
const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

if (menuToggle && navLinks) {
  menuToggle.addEventListener("click", () => {
    const isOpen = navLinks.classList.toggle("open");
    menuToggle.setAttribute("aria-expanded", String(isOpen));
  });

  navLinks.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      navLinks.classList.remove("open");
      menuToggle.setAttribute("aria-expanded", "false");
    });
  });
}

// Gallery category filters
const filterButtons = document.querySelectorAll(".filter-btn");
const galleryItems = document.querySelectorAll(".gallery-item");

filterButtons.forEach((button) => {
  button.addEventListener("click", () => {
    const filter = button.dataset.filter;
    filterButtons.forEach((btn) => btn.classList.remove("active"));
    button.classList.add("active");

    galleryItems.forEach((item) => {
      const category = item.dataset.category;
      const shouldShow = filter === "all" || category === filter;
      item.classList.toggle("hidden", !shouldShow);
    });
  });
});

// Lightbox modal for all interior photos
const lightbox = document.getElementById("lightbox");
const lightboxImg = document.getElementById("lightboxImg");
const lightboxCaption = document.getElementById("lightboxCaption");
const lightboxClose = document.getElementById("lightboxClose");

document.querySelectorAll("[data-lightbox]").forEach((img) => {
  img.addEventListener("click", () => {
    lightboxImg.src = img.src;
    lightboxImg.alt = img.alt;
    lightboxCaption.textContent = img.dataset.lightbox || img.alt;
    lightbox.classList.add("open");
    lightbox.setAttribute("aria-hidden", "false");
  });
});

function closeLightbox() {
  lightbox.classList.remove("open");
  lightbox.setAttribute("aria-hidden", "true");
}

if (lightboxClose) {
  lightboxClose.addEventListener("click", closeLightbox);
}

if (lightbox) {
  lightbox.addEventListener("click", (e) => {
    if (e.target === lightbox) {
      closeLightbox();
    }
  });
}

document.addEventListener("keydown", (e) => {
  if (e.key === "Escape" && lightbox.classList.contains("open")) {
    closeLightbox();
  }
});

// Pure Veg Weekly Mess Menu switcher
const weeklyVegMenu = {
  mon: [
    { meal: "Breakfast", time: "7:30 – 9:30 AM", items: "Aloo Paratha with Curd, Pickle & Hot Chai / Milk" },
    { meal: "Lunch", time: "12:30 – 2:30 PM", items: "Rajma Masala, Jeera Rice, Tawa Roti, Boondi Raita & Green Salad" },
    { meal: "Evening Snacks", time: "5:00 – 6:00 PM", items: "Veg Poha / Samosa with Mint Chutney & Masala Tea" },
    { meal: "Dinner", time: "8:00 – 10:00 PM", items: "Matar Paneer, Dal Tadka, Steamed Rice, Roti & Gulab Jamun" }
  ],
  tue: [
    { meal: "Breakfast", time: "7:30 – 9:30 AM", items: "Idli Sambhar, Coconut Chutney, Bread Butter & Tea / Coffee" },
    { meal: "Lunch", time: "12:30 – 2:30 PM", items: "Kadi Pakora, Aloo Gobhi, Rice, Phulka Roti & Papad" },
    { meal: "Evening Snacks", time: "5:00 – 6:00 PM", items: "Macaroni / Bread Pakora & Ginger Chai" },
    { meal: "Dinner", time: "8:00 – 10:00 PM", items: "Dal Makhani, Mix Veg, Jeera Rice, Roti & Fresh Salad" }
  ],
  wed: [
    { meal: "Breakfast", time: "7:30 – 9:30 AM", items: "Puri Bhaji / Stuffed Methi Paratha, Pickle & Tea" },
    { meal: "Lunch", time: "12:30 – 2:30 PM", items: "Chole Masala, Plain Rice, Roti, Onion Salad & Lassi" },
    { meal: "Evening Snacks", time: "5:00 – 6:00 PM", items: "Veg Sandwich & Hot Chai / Nimbu Pani" },
    { meal: "Dinner", time: "8:00 – 10:00 PM", items: "Kadhai Paneer, Yellow Dal, Pulao, Tawa Roti & Custard" }
  ],
  thu: [
    { meal: "Breakfast", time: "7:30 – 9:30 AM", items: "Masala Dosa / Uttapam, Sambhar, Chutney & Milk" },
    { meal: "Lunch", time: "12:30 – 2:30 PM", items: "Dal Fry, Bhindi Masala, Steamed Rice, Roti & Curd" },
    { meal: "Evening Snacks", time: "5:00 – 6:00 PM", items: "Kachori / Bhel Puri & Masala Tea" },
    { meal: "Dinner", time: "8:00 – 10:00 PM", items: "Aloo Matar, Arhar Dal, Rice, Roti & Fruit Salad" }
  ],
  fri: [
    { meal: "Breakfast", time: "7:30 – 9:30 AM", items: "Paneer Paratha, Curd, Tomato Ketchup & Tea / Coffee" },
    { meal: "Lunch", time: "12:30 – 2:30 PM", items: "Veg Biryani, Mirchi Salan / Raita & Moong Dal" },
    { meal: "Evening Snacks", time: "5:00 – 6:00 PM", items: "Veg Cutlet & Ginger Chai" },
    { meal: "Dinner", time: "8:00 – 10:00 PM", items: "Palak Paneer, Tadka Dal, Rice, Butter Roti & Kheer" }
  ],
  sat: [
    { meal: "Breakfast", time: "7:30 – 9:30 AM", items: "Chole Bhature (Light) / Poha Jalebi & Masala Chai" },
    { meal: "Lunch", time: "12:30 – 2:30 PM", items: "Khichdi / Dal Tadka, Aloo Jeera, Roti, Curd & Pickle" },
    { meal: "Evening Snacks", time: "5:00 – 6:00 PM", items: "Samosa / Biscuits & Hot Tea" },
    { meal: "Dinner", time: "8:00 – 10:00 PM", items: "Malai Kofta, Dal Fry, Jeera Rice & Tawa Roti" }
  ],
  sun: [
    { meal: "Breakfast", time: "8:00 – 10:00 AM", items: "Special Sunday Stuffed Paratha, Butter, Curd & Chai" },
    { meal: "Lunch", time: "12:30 – 2:30 PM", items: "Shahi Paneer, Dal Makhani, Veg Pulao, Naan/Roti & Raita" },
    { meal: "Evening Snacks", time: "5:00 – 6:00 PM", items: "Veg Chowmein / Pakora & Tea" },
    { meal: "Dinner", time: "8:00 – 10:00 PM", items: "Light Home-Style Dal, Seasonal Sabzi, Rice, Roti & Sweet" }
  ]
};

const menuDisplay = document.getElementById("menuDisplay");
const menuTabs = document.querySelectorAll(".menu-tab");

function renderMenu(dayKey) {
  if (!menuDisplay) return;
  const slots = weeklyVegMenu[dayKey] || weeklyVegMenu.mon;
  menuDisplay.innerHTML = slots
    .map(
      (slot) => `
      <div class="menu-slot">
        <div class="menu-slot-top">
          <strong>${slot.meal}</strong>
          <span>${slot.time}</span>
        </div>
        <p>${slot.items}</p>
      </div>
    `
    )
    .join("");
}

menuTabs.forEach((tab) => {
  tab.addEventListener("click", () => {
    menuTabs.forEach((t) => t.classList.remove("active"));
    tab.classList.add("active");
    renderMenu(tab.dataset.day);
  });
});

renderMenu("mon");

// Enquiry / Room Visit Form handling
const enquiryForm = document.getElementById("enquiryForm");
const formStatus = document.getElementById("formStatus");

if (enquiryForm && formStatus) {
  enquiryForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const name = document.getElementById("studentName").value.trim();
    const phone = document.getElementById("phone").value.trim();
    const roomPref = document.getElementById("roomPreference").value;

    formStatus.className = "form-status";

    if (!name || phone.replace(/\D/g, "").length < 10) {
      formStatus.classList.add("error");
      formStatus.textContent = "Please enter your name and a valid 10-digit phone number.";
      return;
    }

    formStatus.classList.add("success");
    formStatus.textContent = `Thank you, ${name}! Your tour request for ${roomPref} at Brocode Hostel (Near GL Bajaj, Greater Noida) is noted. Our team will reach out to ${phone} shortly — or call us anytime at +91 98765 43210.`;
    enquiryForm.reset();
  });
}

// Dynamic copyright year
const yearEl = document.getElementById("currentYear");
if (yearEl) {
  yearEl.textContent = new Date().getFullYear();
}
