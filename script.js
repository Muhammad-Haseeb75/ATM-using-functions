// ============================================
//         ATM PROJECT - Using Functions
//         (Dummy Values - No User Input)
// ============================================

// --- Dummy Database of Users ---
const users = [
  { username: "ali123",   pin: "1234", balance: 50000 },
  { username: "sara456",  pin: "5678", balance: 120000 },
  { username: "ahmed789", pin: "9999", balance: 8000  },
];

// --- Current logged-in user (will be set after login) ---
let currentUser = null;


// ============================================
// FUNCTION 1: Login
// Takes username and pin, returns true or false
// ============================================
function login(username, pin) {
  console.log("------------------------------------");
  console.log("         Welcome to MyATM           ");
  console.log("------------------------------------");
  console.log(`Attempting login for: ${username}`);

  for (let i = 0; i < users.length; i++) {
    if (users[i].username === username && users[i].pin === pin) {
      currentUser = users[i]; // Save logged-in user
      console.log("✅ Login Successful!\n");
      return true;
    }
  }

  console.log("❌ Login Failed! Username or PIN is incorrect.\n");
  return false;
}


// ============================================
// FUNCTION 2: Show Menu Options
// ============================================
function showMenu() {
  console.log("------------------------------------");
  console.log(`  Hello, ${currentUser.username}!`);
  console.log("  What would you like to do?");
  console.log("------------------------------------");
  console.log("  1. Check Balance");
  console.log("  2. Withdraw Cash");
  console.log("  3. Deposit Cash");
  console.log("  4. Exit");
  console.log("------------------------------------\n");
}


// ============================================
// FUNCTION 3: Check Balance
// ============================================
function checkBalance() {
  console.log("------------------------------------");
  console.log("         Account Balance");
  console.log("------------------------------------");
  console.log(`  User     : ${currentUser.username}`);
  console.log(`  Balance  : Rs. ${currentUser.balance}`);
  console.log("------------------------------------\n");
}


// ============================================
// FUNCTION 4: Withdraw Cash
// Checks if enough balance exists, then deducts
// ============================================
function withdrawCash(amount) {
  console.log("------------------------------------");
  console.log("           Cash Withdrawal");
  console.log("------------------------------------");
  console.log(`  Requested Amount : Rs. ${amount}`);
  console.log(`  Current Balance  : Rs. ${currentUser.balance}`);

  if (amount <= 0) {
    console.log("❌ Invalid amount! Please enter a positive value.\n");
    return;
  }

  if (amount > currentUser.balance) {
    console.log("❌ Insufficient Balance! Withdrawal failed.");
    console.log(`  Your balance is only Rs. ${currentUser.balance}\n`);
    return;
  }

  // Deduct the amount
  currentUser.balance = currentUser.balance - amount;

  console.log("✅ Withdrawal Successful!");
  console.log(`  Amount Withdrawn  : Rs. ${amount}`);
  console.log(`  Remaining Balance : Rs. ${currentUser.balance}`);
  console.log("------------------------------------\n");
}


// ============================================
// FUNCTION 5: Deposit Cash
// ============================================
function depositCash(amount) {
  console.log("------------------------------------");
  console.log("            Cash Deposit");
  console.log("------------------------------------");

  if (amount <= 0) {
    console.log("❌ Invalid amount! Please enter a positive value.\n");
    return;
  }

  currentUser.balance = currentUser.balance + amount;

  console.log("✅ Deposit Successful!");
  console.log(`  Amount Deposited  : Rs. ${amount}`);
  console.log(`  Updated Balance   : Rs. ${currentUser.balance}`);
  console.log("------------------------------------\n");
}


// ============================================
// FUNCTION 6: Run ATM (Main Controller)
// ============================================
function runATM(username, pin, selectedOption, transactionAmount) {

  // Step 1: Login
  const isLoggedIn = login(username, pin);

  // Step 2: Check login result
  if (isLoggedIn === false) {
    console.log("⛔ Access Denied. Please try again.\n");
    return;
  }

  // Step 3: Show Menu
  showMenu();

  // Step 4: Perform selected option
  console.log(`  You selected option: ${selectedOption}\n`);

  if (selectedOption === 1) {
    checkBalance();

  } else if (selectedOption === 2) {
    withdrawCash(transactionAmount);

  } else if (selectedOption === 3) {
    depositCash(transactionAmount);

  } else if (selectedOption === 4) {
    console.log("👋 Thank you for using MyATM. Goodbye!\n");

  } else {
    console.log("❌ Invalid option selected!\n");
  }
}


// ============================================
//       TEST CASES (Using Dummy Values)
// ============================================

console.log("========================================");
console.log("  TEST 1: Wrong PIN → Login Failed");
console.log("========================================");
runATM("ali123", "0000", 1, 0);


console.log("========================================");
console.log("  TEST 2: Correct Login → Check Balance");
console.log("========================================");
runATM("ali123", "1234", 1, 0);


console.log("========================================");
console.log("  TEST 3: Correct Login → Withdraw (Success)");
console.log("========================================");
runATM("ali123", "1234", 2, 10000);


console.log("========================================");
console.log("  TEST 4: Correct Login → Withdraw (Insufficient Balance)");
console.log("========================================");
runATM("ahmed789", "9999", 2, 50000);


console.log("========================================");
console.log("  TEST 5: Correct Login → Deposit Cash");
console.log("========================================");
runATM("sara456", "5678", 3, 25000);


console.log("========================================");
console.log("  TEST 6: Correct Login → Exit");
console.log("========================================");
runATM("sara456", "5678", 4, 0);