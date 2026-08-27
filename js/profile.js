// profile.js — updates badges based on real logged entries

document.addEventListener("DOMContentLoaded", () => {
  const entries = getAllEntries(); // from data.js
  updateBadges(entries);
});

function updateBadges(entries) {
  const count = entries.length;

  // Badge conditions
  const badgeStatus = [
    count >= 1,   // First Step
    count >= 7,   // Eco Starter
    hasReducedEmissions(entries), // Green Mover
    count >= 30   // Consistent
  ];

  const badgeEls = document.querySelectorAll(".card-grid > div"); 
  // Assumes badges are the 4 divs inside the "YOUR BADGES" card-grid

  badgeEls.forEach((el, i) => {
    if (badgeStatus[i]) {
      el.style.opacity = "1";
    } else {
      el.style.opacity = "0.35";
    }
  });
}

function hasReducedEmissions(entries) {
  if (entries.length < 2) return false;

  const sorted = [...entries].sort((a, b) => new Date(a.date) - new Date(b.date));
  const first = totalCo2(sorted[0]);
  const last = totalCo2(sorted[sorted.length - 1]);

  return last < first * 0.9; // 10%+ reduction
}

function totalCo2(entry) {
  return (
    (entry.transportation?.co2 || 0) +
    (entry.electricity?.co2 || 0) +
    (entry.fuel?.co2 || 0) +
    (entry.waste?.co2 || 0) +
    (entry.food?.co2 || 0)
  );
}