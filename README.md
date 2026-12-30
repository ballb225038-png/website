# sanjaysenthilnathan.com

Personal website of Sanjay Senthilnathan. It's a fast static site: there's no server, database or login page to attack. You edit it in a simple editor (Pages CMS). Every save goes to GitHub, and the site rebuilds itself in a minute or two.

**What you edit**

| What | Where in the editor | File |
|---|---|---|
| Blog posts | Blog posts | `src/posts/*.md` |
| My Experiences with God posts | My Experiences with God posts | `src/spirituality/*.md` |
| Heading and introduction of that section | My Experiences with God page (heading) | `src/_data/spiritualityPage.json` |
| Podcast episodes (YouTube) | Podcast episodes (YouTube) | `src/_data/podcast.json` |
| Press articles | Press (Press and Interviews page) | `src/_data/press.json` |
| YouTube interviews | Interviews (Press and Interviews page) | `src/_data/interviews.json` |
| Posts from X to show | Posts from X to show | `src/_data/xposts.json` |
| Contact details, the line and short introduction under the signature on the home page, the moving "Coverage" line (newspapers and TV channels), podcast | Site settings and contact | `src/_data/site.json` |
| About text and CV (education, research, moots, internships, positions) | About page (text and CV) | `src/_data/about.json` |
| Book page, buy links, cover, photographs | Book page | `src/_data/book.json` |

**Pages on the site:** Home, About (text and CV), Book, Blog, My Experiences with God (in its own dark, devotional design drawn from South Indian temples: a mango-leaf thoranam, gopurams after those of Srirangam, coconut palms and lamps), Podcast, Press and Interviews, and Contact. Your email, number and LinkedIn appear only on the Contact page, which also has a place for your X (Twitter) username.

You never need to touch the design files (`src/_includes`, `src/assets`, `eleventy.config.js`).

---

## Part 1 — Put the site live (one time, about 40 minutes, on a laptop)

### Step 1. Create a GitHub account
1. Go to **github.com** and sign up. Pick a username you're happy to keep. For example, `sanjaysenthilnathan`.
2. Turn on two-factor authentication: **Settings → Password and authentication → Enable two-factor authentication**. This is what keeps your site safe, so don't skip it.

### Step 2. Upload this folder to GitHub
The easy way is **GitHub Desktop**:
1. Install GitHub Desktop from **desktop.github.com** and sign in.
2. Unzip this folder somewhere you'll keep it, such as Documents.
3. In GitHub Desktop, choose **File → Add local repository** and select the unzipped folder. When it offers to **create a repository**, accept. Leave the settings as they are and press **Create repository**.
4. Press **Publish repository**. Name it `website`, and **untick "Keep this code private"**. Free GitHub Pages needs a public repository; the content is public on your website anyway.

Alternative (browser only): create a new **public** repository named `website` on github.com. Choose **uploading an existing file** and drag in *everything inside* the folder. The folder contains two hidden items, `.github` and `.pages.yml`. On a Mac, press **Cmd + Shift + .** in Finder to show them first, and make sure they're uploaded too.

### Step 3. Turn on GitHub Pages
1. In your repository on github.com, open **Settings → Pages**.
2. Under **Build and deployment → Source**, choose **GitHub Actions**.
3. Open the **Actions** tab and click **Publish website**. If the first run failed, which is normal because Pages wasn't switched on yet, press **Re-run all jobs**. If there is no run, press **Run workflow**. Wait for the green tick, which takes about 1–2 minutes.
4. Your site is now live at `https://YOUR-USERNAME.github.io/website/`. Open it and check it.

### Step 4. Buy the domain
Buy **sanjaysenthilnathan.com** from any registrar, such as Cloudflare, Namecheap, GoDaddy or Hostinger. Choose one year and turn on auto-renew. Skip the add-ons: hosting, SSL, email and website builders aren't needed. GitHub gives you hosting and the secure padlock for free.

### Step 5. Connect the domain
1. On github.com, open your repository's **Settings → Pages → Custom domain**. Type `sanjaysenthilnathan.com` and press **Save**.
2. At your registrar, open the domain's **DNS** settings and add these records:

| Type | Name / Host | Value |
|---|---|---|
| A | @ | 185.199.108.153 |
| A | @ | 185.199.109.153 |
| A | @ | 185.199.110.153 |
| A | @ | 185.199.111.153 |
| CNAME | www | YOUR-USERNAME.github.io |

   Delete any other A record for `@` that the registrar added by default, such as a "parked" page.
3. Wait. It's usually under an hour, occasionally up to 24 hours. Then go back to **Settings → Pages** and tick **Enforce HTTPS**.
4. Recommended: verify the domain under your GitHub profile's **Settings → Pages → Add a domain**. It gives you one TXT record to add at your registrar, and stops anyone else from ever using your domain on GitHub.

If you already bought the domain through Netlify, open **Netlify → Domains → your domain → DNS settings** and add the same five records there.

---

## Part 2 — Edit the site (every day, works on your phone too)

1. Go to **app.pagescms.org** and press **Sign in with GitHub**.
2. The first time, it asks to install the Pages CMS app. Choose **Only select repositories → website**.
3. Open the **website** project. You'll see the sections listed in the table above.

**Write a blog post:** open **Blog posts** and add a new entry. Fill in the title, date, topic and a one-line summary, then write the post. Use the toolbar for headings, quotes, lists, links and images. Press **Save**. The post appears on the site within about two minutes, on the Blog page, its topic page, the archive and the home page.

- **Drafts:** turn on "Hide this post (draft)" to save without publishing.
- **Topics:** posts are grouped by topic automatically. To add a new topic, open **Configuration** in Pages CMS and add it to the topic list.
- **Sample posts:** the three sample posts are already hidden from the live site. Delete them whenever you like.

**Write a post for My Experiences with God:** open **My Experiences with God posts** and add an entry. It works like a blog post: title, date, topic (Temples, Pilgrimages, Festivals, Scripture, Philosophy or Reflections), a one-line summary and an optional cover image, which appears in the golden arch at the top of the post and on its card. These posts appear only in that section, in its own design, never on the Blog page.

**Pictures, links and videos in any post (Blog or My Experiences with God):**
- **Pictures:** use the picture button in the toolbar. Pictures you upload are stored with the site. A picture on a line of its own is shown full width; if you give it a title, the title appears underneath as a caption.
- **Links:** select words and use the link button. Links to other websites open in a new tab.
- **YouTube and X:** paste a YouTube link or a link to a post on X on a line of its own, and it becomes an embedded video or post.

**Add a podcast episode:** open **Podcast episodes (YouTube)** and add the episode's title and YouTube link, with a date, guest and thumbnail if you like. It appears on the Podcast page.

**Add a news article:** open **Press (Press and Interviews page)** and add an item. Enter the publication, headline, link, date and language. Tick "Show this one at the top" for the piece you want shown first. If you don't know the date, leave it empty; the article is listed last, without a date.

**Add an interview:** open **Interviews (Press and Interviews page)**, add an item and paste the YouTube link. Every video plays from the beginning, even if the link has a start time in it. Upload a **Thumbnail image** if you want a particular picture shown before the video plays; if you leave it empty, the live site shows YouTube's own thumbnail.

**Update your About page or CV:** open **About page (text and CV)**. The paragraphs at the top are under **About paragraphs**. Each section (Education, Publication, Research and Conferences, Moot Court Competitions, Internships, Positions of Responsibility, Professional Memberships, Debating and Service) has its own entries with a title, organisation, dates and detail lines. Drag entries or sections to reorder them.

**Change contact details, the home page introduction or the moving "Coverage" line:** open **Site settings and contact**. The line under your signature ("Second-year law student") and the short introduction below it are the first two fields; update the line each year. Newspapers and TV channels have separate lists; TV channels are shown with a small TV label.

### About your X posts
X no longer lets websites reliably show a live timeline to visitors who aren't logged in to X; the widget often shows "Nothing to see here". So the site does two things:
- Add your X (Twitter) username in **Site settings**. It appears on the Contact page alongside your email, number and LinkedIn.
- Paste links to your best posts under **Posts from X to show** to show them on the Contact page, below your details. Single posts embed far more reliably than the timeline.

You can also switch on "Try to show your X timeline" in Site settings, but test it in a private browser window first.

---

## Why this is hard to hack
- There's no server, database or admin page on your domain, only finished files. The usual attack routes (stolen admin passwords, plugin holes) don't exist here.
- The live site carries a strict security policy: browsers run only the site's own script (and X's, for embedded posts), and frames only from YouTube and X. Even if something harmful were pasted into a post, the browser would refuse to run it.
- Links to other websites open in a new tab and can't take control of your page.
- The automatic publishing on GitHub installs its tools without running their install scripts, and keeps no GitHub credentials afterwards.
- Only your GitHub account can change the site. Keep two-factor authentication on, and never share your GitHub password.
- Pages CMS can only reach the one repository you allowed. You can remove its access any time under GitHub **Settings → Applications**.
- Every change is saved in GitHub's history, so anything can be rolled back.

## For developers
```
npm install
npm start            # local preview at http://localhost:8080
npm run build        # production build into _site (drafts excluded)
npm run preview      # build including sample/draft posts into _preview
```
Built with Eleventy 3. Fonts (Instrument Serif, Inter, Newsreader) are self-hosted under the SIL Open Font License.
