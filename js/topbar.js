function renderUserBadge(user) {
  const btn = document.querySelector(".icon-btn.profile");
  if (!btn) return;

  const label = user.displayName || user.email || "";
  const initial = label ? label.charAt(0).toUpperCase() : "👤";

  btn.textContent = initial;
  btn.title = label;
}