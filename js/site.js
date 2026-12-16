// Shared behaviour for every page: footer year and blog post lists.
(function () {
  // Footer year
  document.querySelectorAll("[data-year]").forEach(function (el) {
    el.textContent = new Date().getFullYear();
  });

  // Blog post lists. A list looks like:
  //   <ul class="post-list" data-post-list data-base="blog/" data-limit="3"></ul>
  // data-base is the path from the current page to the blog folder.
  var lists = document.querySelectorAll("[data-post-list]");
  if (!lists.length) return;

  var posts = (window.POSTS || []).slice().sort(function (a, b) {
    return a.date < b.date ? 1 : a.date > b.date ? -1 : 0;
  });

  function formatDate(iso) {
    var parts = iso.split("-").map(Number);
    var d = new Date(parts[0], parts[1] - 1, parts[2]);
    return d.toLocaleDateString("en-AU", { day: "numeric", month: "short", year: "numeric" });
  }

  lists.forEach(function (list) {
    var base = list.getAttribute("data-base") || "";
    var limit = parseInt(list.getAttribute("data-limit"), 10) || posts.length;
    list.innerHTML = "";

    if (!posts.length) {
      var empty = document.createElement("li");
      empty.className = "empty";
      empty.textContent = "No posts yet. Check back soon.";
      list.appendChild(empty);
      return;
    }

    posts.slice(0, limit).forEach(function (post) {
      var li = document.createElement("li");
      var a = document.createElement("a");
      a.href = base + post.file;

      var time = document.createElement("time");
      time.dateTime = post.date;
      time.textContent = formatDate(post.date);

      var body = document.createElement("div");
      var h3 = document.createElement("h3");
      h3.textContent = post.title;
      var p = document.createElement("p");
      p.textContent = post.summary || "";
      body.appendChild(h3);
      body.appendChild(p);

      a.appendChild(time);
      a.appendChild(body);
      li.appendChild(a);
      list.appendChild(li);
    });
  });
})();
