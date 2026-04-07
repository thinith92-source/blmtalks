# BLMTalks App — Complete Setup & Hosting Guide

A step-by-step guide to deploy your BLMTalks Progressive Web App (PWA) on GitHub Pages so anyone can access it from a link, install it on their phone, and use it like a real app.

---

## What You Will Get

- A mobile-first app that looks and works like a real app
- Works on Android, iPhone, and Desktop
- Can be "installed" on phone home screens (Add to Home Screen)
- Your link: `https://YOUR-USERNAME.github.io/blmtalks/`
- Fast, offline-capable, no app store needed

---

## PART 1 — Create a GitHub Account

**Step 1.** Open your browser and go to: `https://github.com`

**Step 2.** Click the **Sign Up** button (top right corner).

**Step 3.** Enter:
- A username (example: `blmtalks` or your name)
- Your email address
- A password

**Step 4.** Verify your email by clicking the link GitHub sends you.

**Step 5.** You now have a GitHub account. Write down your username — you'll need it.

---

## PART 2 — Create a New Repository

A "repository" (repo) is like a folder on GitHub where your app files live.

**Step 1.** After logging in, click the **+** icon at the top right → click **New repository**.

**Step 2.** Fill in the form:
- **Repository name:** `blmtalks` (use exactly this — lowercase, no spaces)
- **Description:** BLMTalks Study App
- **Visibility:** Select **Public** (must be Public for free GitHub Pages)
- Leave everything else as default

**Step 3.** Click **Create repository** (green button).

**Step 4.** You will see a new empty repository page. Keep this tab open.

---

## PART 3 — Upload Your App Files

**Step 1.** On your repository page, click **uploading an existing file** (or the **Add file** button → **Upload files**).

**Step 2.** You need to upload the following files and folders. The structure must be exactly like this:

```
blmtalks/
├── index.html
├── manifest.json
├── sw.js
├── css/
│   └── style.css
├── js/
│   ├── data.js
│   └── app.js
└── icons/
    ├── icon-192.png
    └── icon-512.png
```

**Step 3.** Drag and drop ALL the files from the downloaded ZIP onto the GitHub upload page. GitHub will automatically detect the folder structure.

> **IMPORTANT:** Make sure the `css/`, `js/`, and `icons/` folders upload correctly as folders, not individual files.

**Step 4.** At the bottom of the upload page, under **Commit changes**:
- Leave the message as "Add files via upload" or write "Initial upload"
- Click **Commit changes**

**Step 5.** Wait for the upload to finish. You'll see all your files listed in the repo.

---

## PART 4 — Enable GitHub Pages (Make it Live)

**Step 1.** In your repository, click the **Settings** tab (gear icon).

**Step 2.** In the left sidebar, scroll down and click **Pages**.

**Step 3.** Under **Build and deployment**:
- Source: Select **Deploy from a branch**
- Branch: Select **main** (or **master** if that's what shows)
- Folder: Select **/ (root)**

**Step 4.** Click **Save**.

**Step 5.** Wait 1–3 minutes. Refresh the page.

**Step 6.** You will see a green box saying:
> **Your site is live at `https://YOUR-USERNAME.github.io/blmtalks/`**

🎉 **Your app is now live!** Share this link with your friends.

---

## PART 5 — Share With Friends

Your app link will be:
```
https://YOUR-USERNAME.github.io/blmtalks/
```
Replace `YOUR-USERNAME` with your actual GitHub username.

**Ways to share:**
- Send the link via WhatsApp, Telegram, or any messaging app
- Share on social media
- Friends can open it in their phone browser and click "Add to Home Screen" to install it as an app

---

## PART 6 — How Friends Can Install It as an App

**On Android:**
1. Open the link in Chrome
2. Tap the 3-dot menu (⋮) at the top right
3. Tap **"Add to Home screen"**
4. Tap **Add**
5. The app icon appears on their home screen!

**On iPhone (iOS):**
1. Open the link in Safari (must be Safari, not Chrome)
2. Tap the Share button (square with arrow pointing up)
3. Scroll down and tap **"Add to Home Screen"**
4. Tap **Add**
5. The app icon appears on their home screen!

**On Desktop (Chrome/Edge):**
1. Open the link
2. Click the install icon in the address bar (looks like a computer with a down arrow)
3. Click **Install**
4. The app opens in its own window like a native app!

---

## PART 7 — Update Your App (Add New Resources)

When you want to add new notes, papers, videos, or articles:

**Step 1.** Open the `js/data.js` file in your GitHub repo (click on it).

**Step 2.** Click the **pencil icon** (Edit this file) at the top right.

**Step 3.** Find the section you want to update (NOTES, PAPERS, BLOG, or VIDEOS).

**Step 4.** Add a new entry following this format:

```javascript
// For a new note:
{
  title: "Physics – Unit 03: Electricity",
  subject: "Physics",
  desc: "Full notes on electric circuits",
  url: "YOUR-GOOGLE-DRIVE-LINK-HERE",
  icon: "⚛️",
},

// For a new past paper:
{
  title: "Chemistry – 2024 A/L Past Paper",
  subject: "Chemistry",
  desc: "Full paper with marking scheme",
  url: "YOUR-GOOGLE-DRIVE-LINK-HERE",
  icon: "🧪",
  year: "2024",
},

// For a new blog article:
{
  title: "My New Article Title",
  subject: "Physics",
  desc: "Short description of the article",
  url: "YOUR-BLOG-POST-LINK-HERE",
  icon: "✍️",
},

// For a new video:
{
  title: "New Playlist Name",
  subject: "Biology",
  desc: "Description of the playlist",
  url: "YOUR-YOUTUBE-LINK-HERE",
  icon: "▶️",
  platform: "YouTube",
},
```

**Step 5.** Scroll down and click **Commit changes** → **Commit changes** again.

**Step 6.** Wait 1–2 minutes. The live app updates automatically!

---

## PART 8 — Add a New Subject

To add a new subject (e.g., "Accounting"):

**Step 1.** Open `js/data.js` in GitHub editor.

**Step 2.** Find the `SUBJECTS` array at the top.

**Step 3.** Add your subject name inside the array:

```javascript
const SUBJECTS = [
  "All",
  "Physics",
  "Chemistry",
  // ... existing subjects ...
  "Accounting",    // <-- Add here
];
```

**Step 4.** Commit the change. Done!

---

## PART 9 — Make Your Google Drive Files Public

For the download links to work, your Google Drive files must be shared publicly:

**Step 1.** Open Google Drive.

**Step 2.** Right-click the file or folder → click **Share**.

**Step 3.** Click **Change to anyone with the link**.

**Step 4.** Set permission to **Viewer**.

**Step 5.** Click **Copy link** and use that link in `data.js`.

---

## Troubleshooting

| Problem | Solution |
|---------|----------|
| App not loading after upload | Wait 5 minutes, then hard refresh (Ctrl+Shift+R) |
| Files showing as 404 | Check that folder structure matches exactly |
| Icons not showing | Make sure `icons/icon-192.png` and `icon-512.png` exist |
| Search not working | Check browser console for errors (F12) |
| Drive links not opening | Make sure files are set to "Anyone with the link" |

---

## Quick Reference

| Item | Value |
|------|-------|
| Your App URL | `https://YOUR-USERNAME.github.io/blmtalks/` |
| Notes Drive | `https://drive.google.com/drive/folders/12hbQwe8ZiwKlb8DGekU0-QYED-87s_eo` |
| Papers Drive | `https://drive.google.com/drive/folders/1KW4X4Tf5MOPQKQhScNt9aSKySnWRq9aP` |
| Blog | `https://blmtalks.blogspot.com/` |
| YouTube | `https://www.youtube.com/@BLMTalks/playlists` |
| Developer | THiNiTH — `https://personal-infor.blogspot.com/` |

---

*Made with ❤️ by [THiNiTH](https://personal-infor.blogspot.com/) · BLMTalks App v1.0*
