// API 1: "https://jsonplaceholder.typicode.com/users"
// API 2: "https://jsonplaceholder.typicode.com/posts?userId=:id"

async function main() {
    try {
        const users = await fetch("https://jsonplaceholder.typicode.com/users").then(res => res.json());
        const userListEl = document.querySelector('.user-list');

        if (!userListEl) {
            console.error('No element found with class .user-list');
            return;
        }

        userListEl.innerHTML = users.map(userHTML).join("");
        userListEl.addEventListener('click', handleUserCardClick);
    } catch (error) {
        console.error('Failed to load users:', error);
    }
}

main();

function handleUserCardClick(event) {
    const websiteLink = event.target.closest('a[href^="https://"]');
    if (websiteLink) {
        return;
    }

    const card = event.target.closest('.user');
    if (!card) return;

    const userId = card.dataset.userId;
    if (!userId) return;

    window.location.href = `user.html?userId=${userId}`;
}

function userHTML(user) {
    return `
        <div class="user" data-user-id="${user.id}">
            <div class="user-card">
                <div class="user-card__container">
                    <h2>${user.name}</h2>
                    <div class="user-info">
                        <p><b>Email:</b> ${user.email}</p>
                        <p><b>Phone:</b> ${user.phone}</p>
                        <p><b>Website:</b> <a href="https://${user.website}" target="_blank">${user.website}</a></p>
                    </div>
                </div>
            </div>
        </div>
    `;
}

