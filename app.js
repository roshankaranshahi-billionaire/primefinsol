const CLIENT_WHATSAPP = "919822825558";

// Mobile Menu Toggle
const hamburger = document.getElementById("hamburger");
const navLinks = document.getElementById("navLinks");
if (hamburger && navLinks) {
  hamburger.addEventListener("click", () => navLinks.classList.toggle("open"));
}

// 5-Slide Auto-Moving Hero Slider
const sliderTrack = document.getElementById("heroSlider");
const dotsWrap = document.getElementById("sliderDots");
if (sliderTrack && dotsWrap) {
  const slides = sliderTrack.children;
  let index = 0;

  for (let i = 0; i < slides.length; i++) {
    const dot = document.createElement("div");
    dot.className = "dot" + (i === 0 ? " active" : "");
    dot.addEventListener("click", () => goToSlide(i));
    dotsWrap.appendChild(dot);
  }

  function goToSlide(i) {
    index = i;
    sliderTrack.style.transform = `translateX(-${index * 100}%)`;
    Array.from(dotsWrap.children).forEach((d, idx) =>
      d.classList.toggle("active", idx === index)
    );
  }

  setInterval(() => goToSlide((index + 1) % slides.length), 4500);
}

// Continuous Bank Partner Marquee (Indicative Starting ROI - update anytime)
const banks = [
  { name: "SBI", roi: "Indicative: 7.50% - 8.80%* p.a." },
  { name: "HDFC Bank", roi: "Indicative: 8.10% - 13.45%* p.a." },
  { name: "ICICI Bank", roi: "Indicative:8.50% - 11.95%* p.a." },
  { name: "Axis Bank", roi: "Indicative: 8.00% - 9.10%* p.a." },
  { name: "Kotak Mahindra", roi: "Indicative: 7.76% - 8.20%* p.a." },
  { name: "Bank of Baroda", roi: "Indicative: 7.90%* onwards p.a." },
  { name: "PNB", roi: "Indicative: 8.50%* p.a onwards." },
  { name: "IDFC FIRST", roi: "Indicative: 7.75%* p.a onwards." },
  { name: "Bajaj Finserv", roi: "Indicative: 8.20%* - 8.70%* p.a." }
];

const marquee = document.getElementById("bankMarquee");
if (marquee) {
  const items = [...banks, ...banks]; // duplicated for seamless infinite loop
  marquee.innerHTML = items
    .map(
      (b) => `
      <div class="bank-chip">
        <div class="b-name">${b.name}</div>
        <div class="b-roi">${b.roi}</div>
      </div>`
    )
    .join("");
}

// Quick Form -> Direct WhatsApp Integration
const waForm = document.getElementById("whatsappForm");
if (waForm) {
  waForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const name = document.getElementById("custName").value.trim();
    const phone = document.getElementById("custPhone").value.trim();
    const product = document.getElementById("custProduct").value;
    const amt = document.getElementById("custAmount").value || "Not specified";

    const msg = `Hello Mohd Umar Sayeed Ahmed (Prime Financial Solution),\n\nNew Loan Enquiry:\n• Name: ${name}\n• Mobile: ${phone}\n• Product: ${product}\n• Approx. Amount: ₹${amt}`;
    window.open(`https://wa.me/${CLIENT_WHATSAPP}?text=${encodeURIComponent(msg)}`, "_blank");
  });
}

// Helper for Product Cards to scroll & prefill Quick Form
function prefillProduct(productName) {
  const select = document.getElementById("custProduct");
  const form = document.getElementById("quick-form");
  if (select && form) {
    select.value = productName;
    form.scrollIntoView({ behavior: "smooth" });
  }
}

// Interactive EMI Calculator (services.html)
const emiAmt = document.getElementById("emiAmt");
const emiRate = document.getElementById("emiRate");
const emiYears = document.getElementById("emiYears");

function updateEMI() {
  if (!emiAmt || !emiRate || !emiYears) return;
  const P = parseFloat(emiAmt.value);
  const annualRate = parseFloat(emiRate.value);
  const years = parseInt(emiYears.value, 10);

  const r = annualRate / 12 / 100;
  const n = years * 12;
  const emi = (P * r * Math.pow(1 + r, n)) / (Math.pow(1 + r, n) - 1);
  const totalPayable = emi * n;
  const totalInterest = totalPayable - P;

  document.getElementById("emiAmtVal").textContent = "₹" + P.toLocaleString("en-IN");
  document.getElementById("emiRateVal").textContent = annualRate.toFixed(1) + "%";
  document.getElementById("emiYearsVal").textContent = years + " Years";
  document.getElementById("emiResult").textContent = "₹" + Math.round(emi).toLocaleString("en-IN");
  document.getElementById("emiInterest").textContent = "₹" + Math.round(totalInterest).toLocaleString("en-IN");
  document.getElementById("emiTotal").textContent = "₹" + Math.round(totalPayable).toLocaleString("en-IN");
}

if (emiAmt) {
  [emiAmt, emiRate, emiYears].forEach((el) => el.addEventListener("input", updateEMI));
  updateEMI();

  document.getElementById("shareEmiBtn").addEventListener("click", () => {
    const msg = `Hello Prime Financial Solution,\nMy EMI Estimate:\n• Loan Amount: ${document.getElementById("emiAmtVal").textContent}\n• Rate: ${document.getElementById("emiRateVal").textContent}\n• Tenure: ${document.getElementById("emiYearsVal").textContent}\n• Est. Monthly EMI: ${document.getElementById("emiResult").textContent}\n\nPlease share best bank offers.`;
    window.open(`https://wa.me/${CLIENT_WHATSAPP}?text=${encodeURIComponent(msg)}`, "_blank");
  });
}