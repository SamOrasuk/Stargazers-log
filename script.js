const repositoryList = document.querySelector("#starred");
const loadStatus = document.querySelector("#load-status");

async function loadStarredRepositories() {
  try {
    const response = await fetch("./events.json");
    if (!response.ok) {
      throw new Error(`Request failed with status ${response.status}`);
    }

    const events = await response.json();
    if (!Array.isArray(events)) {
      throw new Error("Repository data must be a list");
    }

    const items = events.map((event) => {
      const item = document.createElement("li");
      const repositoryLink = document.createElement("a");
      const starredDate = document.createElement("time");

      repositoryLink.href = `https://github.com/${event.name}`;
      repositoryLink.textContent = event.name;
      starredDate.dateTime = event.starred;
      starredDate.textContent = ` — starred ${event.starred}`;

      item.append(repositoryLink, starredDate);
      return item;
    });

    repositoryList.replaceChildren(...items);
    loadStatus.textContent = events.length
      ? `${events.length} starred repositories`
      : "No starred repositories yet.";
  } catch (error) {
    console.error("Unable to load starred repositories:", error);
    loadStatus.textContent = "Unable to load starred repositories.";
  }
}

loadStarredRepositories();
