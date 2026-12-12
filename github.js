
const githubUsername = "BouhouchSouhaib";
const reposContainer = document.getElementById("github-repos");

fetch(`https://api.github.com/users/${githubUsername}/repos?sort=updated&per_page=6`)
    .then(response => {
        if (!response.ok) {
            throw new Error("GitHub API error");
        }
        return response.json();
    })
    .then(repos => {
        reposContainer.innerHTML = "";

        repos.forEach(repo => {
            const card = document.createElement("div");
            card.className = "github-card";

            card.innerHTML = `
                <h3>${repo.name}</h3>
                <p>${repo.description || "No description available."}</p>
                <p>⭐ ${repo.stargazers_count} | ${repo.language || "Other"}</p>
                <a href="${repo.html_url}" target="_blank">
                    View Repository →
                </a>
            `;

            reposContainer.appendChild(card);
        });
    })
    .catch(error => {
        reposContainer.innerHTML = "<p>Unable to load GitHub projects.</p>";
        console.error(error);
    });
