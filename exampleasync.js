// const API_URL = "https://api.github.com/users/thejasree25";

// async function handlePromise() {
//   try {
//     const response = await fetch(API_URL);
//     if (!response.ok) {
//       throw new Error(`HTTP error! Status: ${response.status}`);
//     }
//     const data = await response.json();
//     console.log(data); // Logs your GitHub profile info
//   } catch (error) {
//     console.error("Error fetching data:", error);
//   }
// }

// handlePromise();






const API_URL = "https://api.github.com/users/thejasree25";

async function handlePromise() {
  try {
    // 1. Make the request
    const response = await fetch(API_URL);

    // 2. Check if response status is OK (200–299)
    if (!response.ok) {
      throw new Error(`HTTP Error: ${response.status} ${response.statusText}`);
    }

    // 3. Parse the JSON safely
    const data = await response.json();
    console.log("Your GitHub profile:", data);

  } catch (error) {
    // 4. Handle all errors (network, JSON, server)
    console.error("Something went wrong:", error.message);
  } finally {
    console.log("Fetch attempt finished (success or error).");
  }
}

handlePromise();

