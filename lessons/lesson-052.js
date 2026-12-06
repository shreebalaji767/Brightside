(() => {
"use strict";
const $ = id => document.getElementById(id);
const checks = [...document.querySelectorAll("[data-homework]")];
const count = $("homeworkCount"), bar = $("homeworkBar"), key = "jsu_l052_homework";
let saved = [];
try { saved = JSON.parse(localStorage.getItem(key) || "[]"); if (!Array.isArray(saved)) saved = []; } catch {}
checks.forEach((input, i) => { input.checked = saved[i] === true; });
function paint() {
  const done = checks.filter(x => x.checked).length;
  if (count) count.textContent = done + " / " + checks.length + " completed";
  if (bar) bar.style.width = (checks.length ? done / checks.length * 100 : 0) + "%";
  try { localStorage.setItem(key, JSON.stringify(checks.map(x => x.checked))); } catch {}
}
checks.forEach(x => x.addEventListener("change", paint));
$("resetHomework")?.addEventListener("click", () => { checks.forEach(x => x.checked = false); paint(); });
paint();

let lockA = false, lockB = false;
const lockStatus = $("lockStatus");
function showLocks() {
  if (!lockStatus) return;
  lockStatus.textContent = lockA ? (lockB ? "A holds the row lock · B is waiting" : "A holds the row lock · B has not requested it") : (lockB ? "A released the lock · B acquired it" : "No lock held · both transactions idle");
}
$("lockA")?.addEventListener("click", () => { if (!lockA && !lockB) lockA = true; showLocks(); });
$("lockB")?.addEventListener("click", () => { if (lockA) lockB = true; else lockB = true; showLocks(); });
$("commitA")?.addEventListener("click", () => { lockA = false; if (lockB) { lockB = false; lockStatus.textContent = "A committed · B acquired and then released its simulated lock"; } else showLocks(); });
$("resetLock")?.addEventListener("click", () => { lockA = false; lockB = false; showLocks(); });

let slots = 1, bookings = 0, attempts = 0;
function paintBooking(message) {
  if ($("slotsLeft")) $("slotsLeft").textContent = slots;
  if ($("bookingsMade")) $("bookingsMade").textContent = bookings;
  if ($("bookingAttempts")) $("bookingAttempts").textContent = attempts;
  if ($("bookingMessage")) $("bookingMessage").textContent = message;
}
$("tryBooking")?.addEventListener("click", () => {
  attempts++;
  if (slots > 0) { slots--; bookings++; paintBooking("Booking accepted. The remaining capacity is now reserved."); }
  else paintBooking("Slot unavailable. No additional booking was created.");
});
$("resetBooking")?.addEventListener("click", () => { slots = 1; bookings = 0; attempts = 0; paintBooking("One slot is available. Send a request."); });
paintBooking("One slot is available. Send a request.");

const form = $("examForm");
if (form) {
  const questions = [...form.querySelectorAll(".question")], result = $("examResult"), intro = $("examIntro"), passMark = 6;
  const updateCount = () => {
    const answered = questions.filter(q => q.querySelector("input:checked")).length;
    if (intro) intro.textContent = answered + "/" + questions.length + " answered · Pass mark: " + passMark + "/" + questions.length;
  };
  form.addEventListener("change", updateCount);
  form.addEventListener("submit", event => {
    event.preventDefault();
    let score = 0;
    const answered = questions.filter(q => q.querySelector("input:checked")).length;
    questions.forEach(q => {
      const selected = q.querySelector("input:checked");
      q.classList.remove("correct", "incorrect");
      if (!selected) return;
      const correct = selected.value === q.dataset.answer;
      if (correct) score++;
      q.classList.add(correct ? "correct" : "incorrect");
    });
    const passed = score >= passMark;
    result.textContent = answered + "/" + questions.length + " answered · Score: " + score + "/" + questions.length + (passed ? " · Passed!" : " · Pass mark: " + passMark + "/" + questions.length + ". Review and retry.");
    if (passed && window.AcademyProgress) window.AcademyProgress.markLesson(52, {score, total: questions.length});
  });
  $("retryExam")?.addEventListener("click", () => {
    form.reset();
    questions.forEach(q => q.classList.remove("correct", "incorrect"));
    result.textContent = "Your result will appear here.";
    updateCount();
  });
}
})();