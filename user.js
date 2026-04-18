const postListEl = document.querySelector('.post-list');
const params = new URLSearchParams(window.location.search);
const userId = params.get('userId');

if (!postListEl) {
  console.error('No element found with class .post-list');
} else if (!userId) {
  postListEl.innerHTML = `<div class="post-list__placeholder">No user selected. Go back and click a user box.</div>`;
} else {
  loadUserPosts(userId);
}

async function loadUserPosts(userId) {
  try {
    const posts = await fetch(`https://jsonplaceholder.typicode.com/posts?userId=${userId}`).then(res => res.json());

    if (!posts.length) {
      postListEl.innerHTML = `<div class="post-list__placeholder">No posts found for this user.</div>`;
      return;
    }

    postListEl.innerHTML = posts.map(postHTML).join('');
  } catch (error) {
    console.error('Failed to load posts for user', userId, error);
    postListEl.innerHTML = `<div class="post-list__placeholder">Could not load posts. Try again later.</div>`;
  }
}

function postHTML(post) {
  return `
    <div class="post-card">
      <div class="post-card__container">
        <div class="post__title">${post.title}</div>
        <p class="post__body">${post.body}</p>
      </div>
    </div>
  `;
}
