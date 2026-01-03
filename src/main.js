const username = "Immabadliar";
const repoList = document.getElementById("repo-list");

fetch(`https://api.github.com/users/${username}/repos?sort=updated`)
    .then(res => res.json())
    .then(repos => {
        repoList.innerHTML = "";

        repos
            .filter(repo => !repo.fork)
            .forEach(repo => {
                const div = document.createElement("div");
                div.className = "repo";

                div.innerHTML = `
                    <h3>${repo.name}</h3>
                    <p>${repo.description || "no description"}</p>
                    <div class="meta">
                        ${repo.language || "unknown"} · ⭐ ${repo.stargazers_count}
                    </div>
                `;

                div.onclick = () => {
                    window.open(repo.html_url, "_blank");
                };

                repoList.appendChild(div);
            });
    })
    .catch(() => {
        repoList.innerHTML = "<p class='loading'>failed to load repos</p>";
    });
