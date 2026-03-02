async function insertText() {
  const resultsDiv = document.getElementById("results");

  try {
    const data = JSON.parse(document.getElementById("insertData").value);

    const response = await fetch("/insert", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data)
    });

    const result = await response.json();

    if (!response.ok) {
      throw new Error(result.error);
    }

    resultsDiv.textContent = JSON.stringify(result, null, 2);

  } catch (err) {
    resultsDiv.textContent = "Error: " + err.message;
  }
}

async function searchDoc() {
  const resultsDiv = document.getElementById("results");

  try {
    const data = JSON.parse(document.getElementById("searchData").value);

    const response = await fetch("/search", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data)
    });

    const result = await response.json();

    if (!response.ok) {
      throw new Error(result.error);
    }

    resultsDiv.textContent = JSON.stringify(result, null, 2);

  } catch (err) {
    resultsDiv.textContent = "Error: " + err.message;
  }
}
