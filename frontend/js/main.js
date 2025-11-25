const API_URL = 'http://localhost:5000/api/posts';

// ----------------- Home Page -----------------
if (document.getElementById('createPostForm')) {
  document.getElementById('createPostForm').addEventListener('submit', async (e) => {
    e.preventDefault();
    const title = document.getElementById('title').value;
    const content = document.getElementById('content').value;
    const author = document.getElementById('author').value;

    await fetch(API_URL, {
      method: 'POST',
      headers: {'Content-Type': 'application/json'},
      body: JSON.stringify({ title, content, author })
    });
    window.location.reload();
  });

  // Load all posts
  async function loadPosts() {
    const res = await fetch(API_URL);
    const posts = await res.json();
    const container = document.getElementById('postsList');
    container.innerHTML = '';
    posts.forEach(post => {
      const div = document.createElement('div');
      div.className = 'col-md-4';
      div.innerHTML = `
        <div class="card">
          <div class="card-body">
            <h5>${post.title}</h5>
            <p class="text-muted">By ${post.author}</p>
            <p>${post.content.substring(0, 80)}...</p>
            <a href="post.html?id=${post.id}" class="btn btn-primary btn-sm">View</a>
          </div>
        </div>
      `;
      container.appendChild(div);
    });
  }
  loadPosts();
}

// ----------------- Single Post Page -----------------
async function fetchPost(id) {
  const res = await fetch(`${API_URL}/${id}`);
  const post = await res.json();

  document.getElementById('postTitle').innerText = post.title;
  document.getElementById('postAuthor').innerText = post.author;
  document.getElementById('postDate').innerText = new Date(post.created_at).toLocaleString();
  document.getElementById('postText').innerText = post.content;
  document.getElementById('likesCount').innerText = post.likes;
  document.getElementById('viewsCount').innerText = post.views;

  document.getElementById('editLink').href = `edit.html?id=${post.id}`;

  // Increment view
  await fetch(`${API_URL}/${id}/view`, { method: 'POST' });

  // Like button
  document.getElementById('likeBtn').addEventListener('click', async () => {
    const res = await fetch(`${API_URL}/${id}/like`, { method: 'POST' });
    const data = await res.json();
    document.getElementById('likesCount').innerText = data.likes;
  });
}

// ----------------- Edit Page -----------------
async function loadPostForEdit(id) {
  const res = await fetch(`${API_URL}/${id}`);
  const post = await res.json();

  document.getElementById('editTitle').value = post.title;
  document.getElementById('editAuthor').value = post.author;
  document.getElementById('editContent').value = post.content;

  document.getElementById('editPostForm').addEventListener('submit', async (e) => {
    e.preventDefault();
    await fetch(`${API_URL}/${id}`, {
      method: 'PUT',
      headers: {'Content-Type': 'application/json'},
      body: JSON.stringify({
        title: document.getElementById('editTitle').value,
        content: document.getElementById('editContent').value,
        author: document.getElementById('editAuthor').value
      })
    });
    window.location.href = `post.html?id=${id}`;
  });
}
