function calculateBudget() {
  // Income
  const allowance = parseFloat(document.getElementById("allowance").value) || 0;
  const hourlyRate = parseFloat(document.getElementById("hourlyRate").value) || 0;
  const hoursWorked = parseFloat(document.getElementById("hoursWorked").value) || 0;
  const gigIncome = parseFloat(document.getElementById("gigIncome").value) || 0;
  const gigsDone = parseFloat(document.getElementById("gigsDone").value) || 0;

  const totalIncome = allowance + (hourlyRate * hoursWorked) + (gigIncome * gigsDone);

  // Expenses
  const expenses = parseFloat(document.getElementById("expenses").value) || 0;
  const netBalance = totalIncome - expenses;

  // Savings Goal
  const currentSavings = parseFloat(document.getElementById("currentSavings").value) || 0;
  const goalAmount = parseFloat(document.getElementById("goalAmount").value) || 0;

  const remainingToSave = goalAmount - currentSavings;
  const monthsToGoal = netBalance > 0 ? Math.ceil(remainingToSave / netBalance) : "∞";
  const hoursToGoal = hourlyRate > 0 ? Math.ceil(remainingToSave / hourlyRate) : "N/A";

  // Emergency Fund
  const emergencyFundMonths = expenses > 0 ? (currentSavings / expenses).toFixed(1) : "∞";

  // Results
  document.getElementById("netBalance").innerText = `Net Balance: $${netBalance}`;
  document.getElementById("monthsToGoal").innerText = `Months to reach goal: ${monthsToGoal}`;
  document.getElementById("hoursToGoal").innerText = `Hours needed to reach goal: ${hoursToGoal}`;
  document.getElementById("emergencyFund").innerText = `Emergency Fund: Can cover ${emergencyFundMonths} months`;
}
