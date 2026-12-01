const theInput = document.querySelector(".get-repos input");
const getButton = document.querySelector(".get-button");
const reposData = document.querySelector(".show-data");

let debounceTimer;
let lastController = null;

// Debounce to limit requests while typing
theInput.addEventListener("input", () => {
  clearTimeout(debounceTimer);
  debounceTimer = setTimeout(() => {
    getRepos(theInput.value.trim());
  }, 500);
});

// Search button
getButton.addEventListener("click", () => {
  getRepos(theInput.value.trim());
});

// Function to create a repository card (built with textContent so API data is never parsed as HTML)
function createRepoCard(repo, username) {
  const box = document.createElement("div");
  box.className = "repo-box";

  box.append(repo.name + " ");

  const link = document.createElement("a");
  link.href = `https://github.com/${encodeURIComponent(username)}/${encodeURIComponent(repo.name)}`;
  link.target = "_blank";
  link.rel = "noopener noreferrer";
  link.textContent = "Visit";

  const stars = document.createElement("span");
  stars.textContent = `Stars ${repo.stargazers_count}`;

  const description = document.createElement("p");
  description.textContent = repo.description || "No description available";

  const language = document.createElement("small");
  language.textContent = `Language: ${repo.language || "Not specified"}`;

  const extra = document.createElement("div");
  extra.className = "extra-info";
  extra.textContent = `Forks: ${repo.forks_count} | Watchers: ${repo.watchers_count}`;

  box.append(link, stars, description, language, extra);
  return box;
}

// Function to fetch repositories from GitHub
async function getRepos(username) {
  if (!username) {
    reposData.textContent = "Please enter a GitHub username.";
    return;
  }

  // Abort any previous request
  if (lastController) lastController.abort();
  lastController = new AbortController();

  reposData.textContent = "Loading...";

  try {
    const response = await fetch(
      `https://api.github.com/users/${username}/repos`,
      { signal: lastController.signal }
    );

    if (!response.ok) throw new Error("User not found");

    let repos = await response.json();

    if (repos.length === 0) {
      reposData.textContent = "This user has no repositories.";
      return;
    }

    repos.sort((a, b) => b.stargazers_count - a.stargazers_count);

    repos = repos.slice(0, 10);

    reposData.innerHTML = "";

    repos.forEach(repo => {
      reposData.appendChild(createRepoCard(repo, username));
    });

  } catch (err) {
    if (err.name === "AbortError") return; // Ignore aborted requests
    reposData.textContent = `Error: ${err.message}`;
  }
}
