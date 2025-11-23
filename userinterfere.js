
let logout = document.querySelector(".btn-outline-success")
logout.addEventListener("click", function () {
    localStorage.removeItem("loginUser")
    window.location = "loginPage.html"
})

let getData = JSON.parse(localStorage.getItem("loginUser"))
let greet = document.querySelector("#greet")
greet.innerHTML = `Hi Welcome ${getData.userName}`

var themeSwitch = document.getElementById('themeSwitch');

// Page load pe last theme set karo
var currentTheme = localStorage.getItem('theme') || 'light';
document.body.className = currentTheme;
themeSwitch.checked = currentTheme === 'dark';

// Toggle change event
themeSwitch.addEventListener('change', function () {
    if (themeSwitch.checked) {
        document.body.className = 'dark';
        localStorage.setItem('theme', 'dark');
    } else {
        document.body.className = 'light';
        localStorage.setItem('theme', 'light');
    }
});


var posts = [];

// Load posts from localStorage
window.onload = function () {
    if (localStorage.getItem('posts')) {
        posts = JSON.parse(localStorage.getItem('posts'));
    }
    renderPosts();
};

function createPost() {
    var text = document.getElementById('post-text').value.trim();
    var imageInput = document.getElementById('image-upload');
    var imageFile = imageInput.files[0];

    if (!text && !imageFile) return alert('Please write something or select an image');

    var post = {
        id: new Date().getTime(),
        text: text,
        image: imageFile ? URL.createObjectURL(imageFile) : null,
        timestamp: new Date(),
        likes: 0,
        dislikes: 0
    };

    posts.push(post);
    localStorage.setItem('posts', JSON.stringify(posts));
    renderPosts();

    document.getElementById('post-text').value = '';
    imageInput.value = '';
}

function renderPosts() {
    var container = document.getElementById('posts-container');
    container.innerHTML = '';

    var sortType = document.getElementById('sort-select').value;
    var searchTerm = document.getElementById('search-input').value.toLowerCase();

    var filtered = posts.filter(function (p) {
        return p.text.toLowerCase().includes(searchTerm);
    });

    filtered.sort(function (a, b) {
        return sortType === 'new' ? b.id - a.id : a.id - b.id;
    });

    filtered.forEach(function (post) {
        var postBox = document.createElement('div');
        postBox.className = 'post';

        var timestamp = document.createElement('div');
        timestamp.className = 'timestamp';
        timestamp.innerText = new Date(post.timestamp).toLocaleString();
        postBox.appendChild(timestamp);

        if (post.text) {
            var textDiv = document.createElement('div');
            textDiv.className = 'post-content';
            textDiv.innerText = post.text;
            postBox.appendChild(textDiv);
        }

        if (post.image) {
            var imgDiv = document.createElement('div');
            imgDiv.className = 'post-content';
            var img = document.createElement('img');
            img.src = post.image;
            imgDiv.appendChild(img);
            postBox.appendChild(imgDiv);
        }

        var actions = document.createElement('div');
        actions.className = 'post-actions';

        // Like button with toggle
        var likeBtn = document.createElement('button');
        likeBtn.className = 'like-btn';
        likeBtn.innerText = `Like (${post.likes})`;
        (function (p, btn) {
            btn.onclick = function () {
                p.likes = p.likes === 0 ? 1 : 0;
                localStorage.setItem('posts', JSON.stringify(posts));
                btn.innerText = `Like (${p.likes})`;
            };
        })(post, likeBtn);

        // Dislike button with toggle
        var dislikeBtn = document.createElement('button');
        dislikeBtn.className = 'dislike-btn';
        dislikeBtn.innerText = `Dislike (${post.dislikes})`;
        (function (p, btn) {
            btn.onclick = function () {
                p.dislikes = p.dislikes === 0 ? 1 : 0;
                localStorage.setItem('posts', JSON.stringify(posts));
                btn.innerText = `Dislike (${p.dislikes})`;
            };
        })(post, dislikeBtn);

        // Delete post
        var deleteBtn = document.createElement('button');
        deleteBtn.className = 'delete-btn';
        deleteBtn.innerText = 'Delete';
        (function (p) {
            deleteBtn.onclick = function () {
                alert("do you Want to Delete it?")
                posts = posts.filter(function (postItem) { return postItem.id !== p.id; });
                localStorage.setItem('posts', JSON.stringify(posts));
                renderPosts();
            };
        })(post);

        actions.appendChild(likeBtn);
        actions.appendChild(dislikeBtn);
        actions.appendChild(deleteBtn);
        postBox.appendChild(actions);

        container.appendChild(postBox);
    });
}