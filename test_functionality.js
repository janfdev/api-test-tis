const BASE_URL = "http://localhost:3000/api";

async function testCreateTodo() {
  console.log("\n--- Testing POST /todos ---");

  // 1. Valid Request
  try {
    const response = await fetch(`${BASE_URL}/todos`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        title: "Test Todo via Script",
        description: "Testing if the endpoint works",
        status: "TODO",
      }),
    });
    const data = await response.json();
    console.log(
      `[1] Create Valid Todo: ${
        response.status === 201 ? "PASSED ✅" : "FAILED ❌"
      }`
    );
    if (response.status !== 201) console.log("Response:", data);
  } catch (error) {
    console.error("Error connecting to server:", error.message);
  }

  // 2. Invalid Status
  try {
    const response = await fetch(`${BASE_URL}/todos`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        title: "Invalid Status Todo",
        status: "INVALID_STATUS",
      }),
    });
    const data = await response.json();
    console.log(
      `[2] Validate Invalid Status: ${
        response.status === 400 ? "PASSED ✅" : "FAILED ❌"
      }`
    );
    if (response.status !== 400) console.log("Response:", data);
  } catch (error) {
    console.error("Error:", error.message);
  }

  // 3. Rate Limit Test Header Check
  console.log("\n--- Checking Headers for Rate Limit ---");
  try {
    const response = await fetch(`${BASE_URL}/todos`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ title: "Rate Test Header", status: "TODO" }),
    });
    console.log("Rate Limit Limit:", response.headers.get("x-ratelimit-limit"));
    console.log(
      "Rate Limit Remaining:",
      response.headers.get("x-ratelimit-remaining")
    );

    if (response.headers.get("x-ratelimit-limit")) {
      console.log("[3] Rate Limit Headers Present: PASSED ✅");
    } else {
      console.log("[3] Rate Limit Headers Missing: FAILED ❌");
    }
  } catch (error) {
    console.error(error);
  }
}

testCreateTodo();
