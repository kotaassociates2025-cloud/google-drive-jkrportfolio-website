# Drive Portfolio: set up once (about 10 minutes)

This is a free website that runs on your own Google account. You paste a Google Drive folder link into it, and it gives you a gallery link to send your client:

- A white, minimal page with your studio name at the top
- Each **sub-folder becomes its own album section**, in the same order as in Drive (`1. Haldi`, `2. Ceremony` …)
- Clients can open any photo full-screen, swipe or use the arrow keys, and **download** it. Each album has a **Download album** button and the page has a **Download all** button (both open the folder in Drive, which downloads it as a .zip)
- Videos play inside the page. Other files, such as PDFs, appear as download links
- Photos you add to the folder later show up on their own (within about 5 minutes)

## 1. Create the script
1. Go to **https://script.google.com** and sign in with the Google account that owns your photos.
2. Click **New project**. Rename it at the top, for example "Client Galleries".
3. In the `Code.gs` file, delete what's there and paste the full contents of **`Code.gs`**.
4. Change the settings at the top:
   ```js
   STUDIO_NAME: 'Your Studio Name',
   TAGLINE: 'Photography',
   CONTACT: 'hello@yourstudio.com',
   ```
5. Click **+** next to *Files*, choose **HTML**, and name it exactly `Index` (no ".html"). Delete what's there and paste the full contents of **`Index.html`**.
6. Click 💾 **Save**.

## 2. Publish it as a website
1. Click **Deploy** (top right), then **New deployment**.
2. Click the ⚙️ gear next to "Select type" and choose **Web app**.
3. Set these:
   - **Execute as:** *Me*
   - **Who has access:** *Anyone*
4. Click **Deploy**, then **Authorize access**. Choose your account. If you see "Google hasn't verified this app", click **Advanced**, then **Go to Client Galleries (unsafe)**. This warning appears because it's your own script, then **Allow**.
5. Copy the **Web app URL** (it ends in `/exec`) and bookmark it. That URL is your gallery maker.

## 3. Make a gallery for each client
1. In Google Drive, right-click the client's folder, choose **Share**, set **General access** to **Anyone with the link** (Viewer), and click **Copy link**.
2. Open your bookmarked `/exec` URL, paste the folder link, and click **Create**.
3. Click **Copy** and send that gallery link to your client. Done.

You can repeat step 3 for every client. You never have to touch the code again.

## Good to know
- **Private stays private.** The site only shows folders shared as "Anyone with the link". Any sub-folder you leave private is skipped.
- **Order.** Albums and photos are sorted by name with numbers in natural order (`2` before `10`). Put numbers in front of folder names to control the order.
- **Changed the settings or the code later?** Go to **Deploy**, then **Manage deployments**, click ✏️ edit, set **Version: New version**, and click **Deploy**. The URL stays the same.
- **Big files.** For files over about 100 MB, Google shows a "can't scan for viruses" page first. The client clicks **Download anyway**.
- **Embed on your own website** (optional): `<iframe src="YOUR-GALLERY-LINK" style="width:100%;height:100vh;border:0"></iframe>`
