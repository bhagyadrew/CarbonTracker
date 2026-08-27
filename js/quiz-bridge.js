// quiz-bridge.js — converts quiz results into a dashboard entry

const bridgeRawResults = sessionStorage.getItem("carbonResults");

if (bridgeRawResults) {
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

  saveEntry(bridgeEntry);

  // Clear so it doesn't get saved twice if the page reloads
  sessionStorage.removeItem("carbonResults");
}