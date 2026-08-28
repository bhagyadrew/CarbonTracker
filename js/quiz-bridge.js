// quiz-bridge.js — converts quiz results into a Firestore entry for the logged-in user.
// Runs on the quiz's meter.html result page. Depends on `auth`/`db` (firebase-config.js)
// and saveEntry() (data.js) all being loaded first.

auth.onAuthStateChanged(async (user) => {
  if (!user) return; // not logged in — nothing to save, quiz result just stays on-screen

  const bridgeRawResults = sessionStorage.getItem("carbonResults");
  if (!bridgeRawResults) return;

  const bridgeResults = JSON.parse(bridgeRawResults);

  const bridgeMonthlyTransport = (bridgeResults.transport + bridgeResults.flights) / 12;
  const bridgeMonthlyFood = bridgeResults.food / 12;

  const bridgeEntry = {
    date: new Date().toISOString().split("T")[0],
    transportation: { distance: null, mode: "quiz", co2: bridgeMonthlyTransport },
    electricity: { usage: 0, co2: 0 },
    fuel: { usage: 0, co2: 0 },
    waste: { amount: 0, recycled: null, co2: 0 },
    food: { co2: bridgeMonthlyFood }
  };

  try {
    await saveEntry(user.uid, bridgeEntry);
    // Clear so it doesn't get saved twice if the page reloads
    sessionStorage.removeItem("carbonResults");
  } catch (err) {
    console.error("Couldn't save quiz results:", err);
  }
});
