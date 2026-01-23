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

// Function to create a repository card
function createRepoCard(repo, username) {
  const box = document.createElement("div");
  box.className = "repo-box";

  box.innerHTML = `
    ${repo.name}
    <a href="https://github.com/${username}/${repo.name}" target="_blank">Visit</a>
    <span>Stars ${repo.stargazers_count}</span>
    <p>${repo.description || "No description available"}</p>
    <small>Language: ${repo.language || "Not specified"}</small>
    <div class="extra-info">
      Forks: ${repo.forks_count} | Watchers: ${repo.watchers_count}
    </div>
  `;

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
