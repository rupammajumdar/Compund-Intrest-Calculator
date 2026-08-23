const p = document.querySelector("#principal");
const r = document.querySelector("#rate");
const t = document.querySelector("#time");
const n = document.querySelector("#frequency");
const c = document.querySelector("#calculate-btn");
const tp = document.querySelector("#total-value");
const ie = document.querySelector("#interest-value");
const form = document.querySelector(".form");

form.addEventListener("submit", (e) => {
    e.preventDefault();
});

c.addEventListener("click", () => {
    const P = parseFloat(p.value) || 0;
    const R = parseFloat(r.value) || 0;
    const T = parseFloat(t.value) || 0;
    const N = parseFloat(n.value) || 1;

    const TP = P * Math.pow((1 + R / (N * 100)), (N * T));
    const IE = TP - P;

    tp.innerText = `₹${TP.toFixed(2)}`;
    ie.innerText = `₹${IE.toFixed(2)}`;
});