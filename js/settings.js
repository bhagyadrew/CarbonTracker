// settings.js — wires up the Settings page: theme, units, notifications,
// real password change, Firestore data export, and account deletion.
// Depends on requireAuth() (auth-guard.js), theme.js, data.js, renderUserBadge() (topbar.js)

document.addEventListener("DOMContentLoaded", () => {
  requireAuth((user) => {
    renderUserBadge(user);

    // --- Theme ---
    const themeSelect = document.getElementById("themeSelect");
    const savedTheme = localStorage.getItem("cft_theme") || "light";
    themeSelect.value = savedTheme;
    themeSelect.addEventListener("change", () => {
      applyTheme(themeSelect.value); // applyTheme() comes from theme.js
    });

    // --- Units ---
    const unitsSelect = document.getElementById("unitsSelect");
    unitsSelect.value = localStorage.getItem("cft_units") || "kg";
    unitsSelect.addEventListener("change", () => {
      localStorage.setItem("cft_units", unitsSelect.value);
    });

    // --- Notifications / Weekly summary (device preference only) ---
    const notifCheck = document.getElementById("notificationsCheck");
    const weeklyCheck = document.getElementById("weeklySummaryCheck");
    notifCheck.checked = localStorage.getItem("cft_notifications") !== "false";
    weeklyCheck.checked = localStorage.getItem("cft_weekly_summary") !== "false";

    notifCheck.addEventListener("change", () => {
      localStorage.setItem("cft_notifications", notifCheck.checked);
    });
    weeklyCheck.addEventListener("change", () => {
      localStorage.setItem("cft_weekly_summary", weeklyCheck.checked);
    });

    // --- Change Password (real, via Firebase Auth) ---
    document.getElementById("changePasswordBtn").addEventListener("click", async () => {
      const newPassword = prompt("Enter your new password (min 6 characters):");
      if (!newPassword) return;
      if (newPassword.length < 6) {
        alert("Password must be at least 6 characters.");
        return;
      }
      try {
        await user.updatePassword(newPassword);
        alert("Password updated successfully.");
      } catch (err) {
        alert(
          "Couldn't update password: " + err.message +
          "\n\nFirebase requires a recent login for this action — try logging out and back in, then retry."
        );
      }
    });

    // --- Privacy ---
    document.getElementById("privacyBtn").addEventListener("click", () => {
      alert("Your entries and profile info are stored in your account (Firestore), tied to your login. Use Data Export to download a copy, or Delete Account to erase everything permanently.");
    });

    // --- Data Export: downloads a real JSON file of everything saved ---
    document.getElementById("dataExportBtn").addEventListener("click", async () => {
      const btn = document.getElementById("dataExportBtn");
      const originalText = btn.textContent;
      btn.textContent = "Preparing export...";

      try {
        const [entries, profile] = await Promise.all([
          getAllEntries(user.uid),
          getUserProfile(user.uid)
        ]);

        const exportData = {
          exportedAt: new Date().toISOString(),
          profile,
          entries,
        };

        const blob = new Blob([JSON.stringify(exportData, null, 2)], { type: "application/json" });
        const url = URL.createObjectURL(blob);
        const a = document.createElement("a");
        a.href = url;
        a.download = `carbon-tracker-export-${new Date().toISOString().slice(0, 10)}.json`;
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        URL.revokeObjectURL(url);
      } catch (err) {
        alert("Couldn't export your data: " + err.message);
      } finally {
        btn.textContent = originalText;
      }
    });

    // --- Delete Account: erases Firestore data AND the login itself ---
    document.getElementById("deleteAccountBtn").addEventListener("click", async () => {
      const confirmed = confirm(
        "This will permanently delete your account and all your data (entries, goals, profile info). This cannot be undone. Continue?"
      );
      if (!confirmed) return;

      try {
        await deleteAllUserData(user.uid);
        await user.delete();

        // Device-level preferences (not account data) can be cleared too
        localStorage.removeItem("cft_theme");
        localStorage.removeItem("cft_units");
        localStorage.removeItem("cft_notifications");
        localStorage.removeItem("cft_weekly_summary");

        alert("Your account and data have been deleted.");
        window.location.href = "login.html";
      } catch (err) {
        alert(
          "Couldn't delete your account: " + err.message +
          "\n\nFirebase requires a recent login for this action — try logging out and back in, then retry."
        );
      }
    });

    // --- About ---
    document.getElementById("aboutBtn").addEventListener("click", () => {
      alert("Carbon Footprint Tracker helps you log daily activities (transport, electricity, fuel, waste, food) and see your estimated CO₂e impact over time.");
    });
  });
});
