const BASE_URL = "https://budget-bite.onrender.com/api"; 

let currentUser = null;
let selectedPeriod = "daily";

/* ───────── INIT ───────── */
document.addEventListener("DOMContentLoaded", () => {
  console.log("App Loaded ✅");

  setTimeout(() => {
    document.getElementById("loadingScreen").style.display = "none";
    showSection("authSection");
  }, 1200);
});

/* ───────── AUTH ───────── */
async function handleSignup() {
  const name = document.getElementById("signupName").value;
  const username = document.getElementById("signupUsername").value;
  const password = document.getElementById("signupPassword").value;

  const res = await fetch(`${BASE_URL}/signup`, {
    method: "POST",
    headers: {"Content-Type": "application/json"},
    body: JSON.stringify({ name, username, password })
  });

  const data = await res.json();

  if (data.error) return alert(data.error);

  currentUser = data.user;
  alert("Signup successful ✅");
  showSection("profileSection");
}

async function handleLogin() {
  const username = document.getElementById("loginUsername").value;
  const password = document.getElementById("loginPassword").value;

  const res = await fetch(`${BASE_URL}/login`, {
    method: "POST",
    headers: {"Content-Type": "application/json"},
    body: JSON.stringify({ username, password })
  });

  const data = await res.json();

  if (data.error) return alert(data.error);

  currentUser = data.user;
  alert("Login successful ✅");
  showSection("dashboard");
}

/* ───────── PROFILE ───────── */
async function handleProfile() {
  const payload = {
    userId: currentUser.id,
    age: document.getElementById("age").value,
    weight: document.getElementById("weight").value,
    height: document.getElementById("height").value,
    gender: document.getElementById("gender").value,
    goal: document.getElementById("goal").value,
    dietPref: document.getElementById("dietPref").value,
    activity: document.getElementById("activity").value,
    monthlyBudget: document.getElementById("monthlyBudget").value
  };

  const res = await fetch(`${BASE_URL}/profile`, {
    method: "POST",
    headers: {"Content-Type": "application/json"},
    body: JSON.stringify(payload)
  });

  const data = await res.json();

  if (data.error) return alert(data.error);

  currentUser = data.user;
  alert("Profile saved ✅");
  showSection("dashboard");
}

/* ───────── DIET ───────── */
async function handleDietGenerate() {
  const budget = document.getElementById("budget").value;

  const res = await fetch(`${BASE_URL}/generate-plan`, {
    method: "POST",
    headers: {"Content-Type": "application/json"},
    body: JSON.stringify({
      userId: currentUser.id,
      budget,
      period: selectedPeriod
    })
  });

  const data = await res.json();

  if (!data.plan) return alert("Error generating plan");

  displayDiet(data.plan);
}

function displayDiet(plan) {
  document.getElementById("dietResult").classList.remove("hidden");

  const meals = plan.meals;

  const bf = meals.find(m => m.meal === "Breakfast");
  const lunch = meals.find(m => m.meal === "Lunch");
  const dinner = meals.find(m => m.meal === "Dinner");

  function render(id, items) {
    const el = document.getElementById(id);
    el.innerHTML = "";

    items.forEach(i => {
      el.innerHTML += `
        <div class="meal-food-item">
          <div>${i.food}</div>
          <div>₹${i.cost}</div>
        </div>
      `;
    });
  }

  render("breakfastItems", bf.items);
  render("lunchItems", lunch.items);
  render("dinnerItems", dinner.items);

  document.getElementById("totalCalories").innerText = plan.totalCalories;
  document.getElementById("totalProtein").innerText = plan.totalProtein;
  document.getElementById("totalCost").innerText = plan.totalCost;
}

/* ───────── UI ───────── */
function showSection(id) {
  ["authSection","profileSection","dashboard","dietGenerator","dietImprover"].forEach(s=>{
    const el = document.getElementById(s);
    if (el) el.style.display = "none";
  });

  const target = document.getElementById(id);
  if (target) target.style.display = "block";
}