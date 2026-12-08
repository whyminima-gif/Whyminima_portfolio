const username = "whyminima-gif";
const grid = document.getElementById("project-grid");
const statusLine = document.getElementById("project-status");
document.getElementById("year").textContent = new Date().getFullYear();

const menuToggle = document.getElementById("menu-toggle");
const nav = document.getElementById("nav");
menuToggle.addEventListener("click", () => nav.classList.toggle("open"));
nav.querySelectorAll("a").forEach(link => link.addEventListener("click", () => nav.classList.remove("open")));

function escapeHTML(value = "") {
  return String(value).replace(/[&<>"']/g, char => ({
    "&":"&amp;", "<":"&lt;", ">":"&gt;", '"':"&quot;", "'":"&#039;"
  })[char]);
}
function niceName(repo) {
  return repo.name.replace(/[-_.]/g, " ").replace(/\b\w/g, c => c.toUpperCase());
}
function card(repo, index) {
  const description = repo.description || "A project from my GitHub workspace. Explore the repository to see the code and implementation.";
  const language = repo.language || "Repository";
  return `<article class="project-card">
    <div class="project-top"><span>PROJECT / ${String(index + 1).padStart(2, "0")}</span><span class="project-icon">✳</span></div>
    <h3>${escapeHTML(niceName(repo))}</h3>
    <p>${escapeHTML(description)}</p>
    <div class="project-bottom">
      <span class="language">${escapeHTML(language)}</span>
      <a class="repo-link" href="${escapeHTML(repo.html_url)}" target="_blank" rel="noreferrer">View repository ↗</a>
    </div>
  </article>`;
}
async function loadRepos() {
  try {
    const response = await fetch(`https://api.github.com/users/${username}/repos?type=owner&sort=updated&per_page=100`);
    if (!response.ok) throw new Error(`GitHub returned ${response.status}`);
    const repos = await response.json();
    const ownPublicRepos = repos.filter(repo => !repo.fork && !repo.archived);
    if (!ownPublicRepos.length) throw new Error("No public repositories were returned.");
    grid.innerHTML = ownPublicRepos.map(card).join("");
    statusLine.innerHTML = `<span class="status-dot"></span> ${ownPublicRepos.length} PUBLIC PROJECTS · LIVE FROM GITHUB`;
  } catch (error) {
    grid.innerHTML = `<article class="project-card"><div class="project-top">GITHUB CONNECTION</div><h3>Projects couldn't load.</h3><p>${escapeHTML(error.message)} You can still browse the repositories directly.</p><div class="project-bottom"><span class="language">GITHUB</span><a class="repo-link" href="https://github.com/${username}?tab=repositories" target="_blank" rel="noreferrer">Open GitHub ↗</a></div></article>`;
    statusLine.innerHTML = `<span class="status-dot"></span> LIVE REPOSITORY DATA UNAVAILABLE`;
  }
}
loadRepos();
