# Brian Liao — personal website

A plain HTML, CSS and JavaScript site. There's no build step and nothing to install.

```
website/
├── index.html        Home
├── about.html        About
├── projects.html     Projects
├── contact.html      Contact form
├── 404.html          "Page not found" page
├── blog/
│   ├── index.html    List of posts (filled in from posts.js)
│   ├── posts.js      ← add each new post here
│   └── welcome.html  First post
├── _templates/
│   └── post.html     ← copy this to start a new post (never published)
├── assets/           Photo, favicon, and any images you add
├── css/style.css     All the styling (colours are at the top)
└── js/               Small scripts for post lists and the contact form
```

## See it on your computer

Open Terminal, then run:

```bash
cd ~/personal/website && python3 -m http.server 8000
```

Then visit http://localhost:8000. Press Ctrl+C in Terminal to stop.
(Double-clicking `index.html` also works for most pages.)

## Write a new blog post

1. Copy `_templates/post.html` into the `blog` folder and rename it, for example
   `blog/learning-to-code.html`. Use lowercase, with dashes instead of spaces.
2. Open it in any text editor and replace everything marked **CHANGE ME**:
   the title (in two places), the description, the date and your text.
   The comment at the top of the file shows how to add headings, lists, links and images.
3. Open `blog/posts.js` and add an entry at the top of the list:

   ```js
   {
     file: "learning-to-code.html",
     title: "What I learned in my first month of coding",
     date: "2027-01-15",
     summary: "One or two sentences for the blog list."
   },
   ```

The post now appears on the Blog page and under "Latest writing" on the home page.

## Add a project

In `projects.html`, copy the `<article class="card project">` block, paste it
underneath, and change the text. A comment in the file explains how to swap in a
screenshot.

## Contact form

The form doesn't send anything itself. It opens the visitor's own email app
with a message to you already written, so no form service or account is needed.
To change the address, edit `data-to="…"` and the visible email link in
`contact.html`.

## Put it online for free (when you're ready)

**Option A: GitHub Pages** (free, and easiest to update later)

1. Create a free account at github.com.
2. Create a new **public** repository named `YOUR-USERNAME.github.io`
   (replace YOUR-USERNAME with your GitHub username).
3. On the repository page, choose **Add file → Upload files**, drag in
   everything *inside* this `website` folder, and commit.
4. Go to **Settings → Pages**, set Source to **Deploy from a branch**, choose
   the `main` branch and `/ (root)`, and save.
5. After a minute or two, the site is live at `https://YOUR-USERNAME.github.io`.

To publish a new post later, upload the new post file and the updated
`blog/posts.js` the same way.

**Option B: Netlify Drop** (no GitHub needed)

Go to app.netlify.com/drop, sign up for free, and drag the `website` folder
onto the page. To update the site, drag the folder in again.

Both options can use a custom domain later, such as `brianliao.com`, if you buy one.

> The repository will be public, so only upload what's inside this `website`
> folder. Your original resume image (which includes your phone number) is
> deliberately kept outside it.
