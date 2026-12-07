// Get the exchange rate data from the internet.
    async function fetchData(url) {
      try {
        // I need await here because the server takes time to reply.
        const response = await fetch(url);

        // A 404 is still a reply. If the reply isn't OK, it sends it to catch.
        if (!response.ok) {
          throw new Error("Request failed: " + response.status);
        }

        // A second await because I have the reply, but the data hasn't been readyet.
        const data = await response.json();
        return data;
      } catch (error) {
        // Show what went wrong. Null means I couldn't get the data.
        console.error("Could not fetch the rate:", error.message);
        return null;
      }
    }

    // Turn the result into a sentence.
    function formatResult(data) {
      // If there's no data, show a message instead of looking for a rate.
      if (data === null) {
        return "Could not load the exchange rate. Please try again.";
      }

      // A look inside rates and get GHS, the rate for the Ghana cedi.
      const cediRate = data.rates.GHS;
      return "1 US dollar is worth " + cediRate + " Ghana cedis.";
    }

    async function main() {
      // This link gives us exchange rates for 1 US dollar.
      const url = "https://open.er-api.com/v6/latest/USD";

      // Print this first to show that the program is working.
      console.log("Loading...");

      // Wait until fetchData gives me either the data or null.
      const data = await fetchData(url);

      // Turn the result into a sentence and print it.
      const message = formatResult(data);
      console.log(message);
    }

    main();