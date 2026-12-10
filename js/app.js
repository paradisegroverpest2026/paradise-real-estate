const SUPABASE_URL = "https://tzljyhvvhibcouyduame.supabase.co";
const SUPABASE_ANON_KEY = "sb_publishable_v1_XnI7x1w9qcE2TMW2OCw_0RnlwPqz";

const sb = supabase.createClient(SUPABASE_URL, SUPABASE_ANON_KEY);

const DISTRICTS = {
  1: { name: "District 1 – Southside", range: "$100,000 – $150,000", min: 100000, max: 150000 },
  2: { name: "District 2 – Eastside", range: "$175,000 – $250,000", min: 175000, max: 250000 },
  3: { name: "District 3 – Downtown", range: "$250,000 – $300,000", min: 250000, max: 300000 },
  4: { name: "District 4 – Westside", range: "$325,000 – $425,000", min: 325000, max: 425000 },
  5: { name: "District 5 – Hills", range: "$300,000 – $350,000", min: 300000, max: 350000 },
  6: { name: "District 6 – Estates", range: "$500,000 – $1,300,000", min: 500000, max: 1300000 }
};

const TIER_3_EXECS = ["founder", "co_founder", "overseer"];
const TIER_2_MANAGERS = ["board_director", "realty_agent_manager"];

function getTierLevel(role) {
  if (TIER_3_EXECS.includes(role)) return 3;
  if (TIER_2_MANAGERS.includes(role)) return 2;
  if (role === "licensed_realtor" || role === "interior_designer") return 1;
  return 0;
}

async function loginWithDiscord() {
  const baseUrl = window.location.origin + window.location.pathname.replace(/[^/]*$/, "");
  const redirectUrl = baseUrl + "staff.html";
  const { error } = await sb.auth.signInWithOAuth({
    provider: "discord",
    options: { redirectTo: redirectUrl }
  });
  if (error) alert("Discord Login Error: " + error.message);
}

async function logout() {
  await sb.auth.signOut();
  window.location.href = "index.html";
}
