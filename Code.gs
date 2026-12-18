/**
 * Drive Portfolio — turns any shared Google Drive folder into a clean,
 * white, downloadable client gallery. Sub-folders become album sections.
 *
 * Setup: see SETUP.md. Change the settings below, then Deploy → Web app.
 */
const CONFIG = {
  STUDIO_NAME: 'Your Studio Name',   // shown at the top of every gallery
  TAGLINE: 'Photography',            // small line under the name (or '')
  CONTACT: '',                       // e.g. 'hello@yourstudio.com' or 'www.yourstudio.com' (or '')
  MAX_DEPTH: 4,                      // how many levels of sub-folders to show
  CACHE_MINUTES: 5                   // new photos show up within this many minutes
};

function doGet(e) {
  const p = (e && e.parameter) || {};
  const folderId = extractId_(p.folder || p.f || p.id || '');
  let title = CONFIG.STUDIO_NAME;
  if (folderId) {
    try {
      const f = DriveApp.getFolderById(folderId);
      if (isShared_(f)) title = f.getName() + ' — ' + CONFIG.STUDIO_NAME;
    } catch (err) { /* the page itself shows a friendly error */ }
  }
  const t = HtmlService.createTemplateFromFile('Index');
  t.boot = safeJson_({ folderId: folderId, appUrl: ScriptApp.getService().getUrl(), config: CONFIG });
  return t.evaluate()
    .setTitle(title)
    .addMetaTag('viewport', 'width=device-width, initial-scale=1')
    .setXFrameOptionsMode(HtmlService.XFrameOptionsMode.ALLOWALL);
}

/** Called from the "create a gallery" page to validate a link. */
function checkFolder(input) {
  const id = extractId_(input);
  if (!id) throw new Error('That does not look like a Google Drive folder link.');
  const folder = open_(id);
  return { id: id, name: folder.getName(), url: ScriptApp.getService().getUrl() + '?folder=' + id };
}

/** Called by the gallery page. Returns the folder tree as a JSON string. */
function getGallery(input) {
  const id = extractId_(input);
  if (!id) throw new Error('That does not look like a Google Drive folder link.');
  const cache = CacheService.getScriptCache();
  const key = 'g1_' + id;
  const hit = cache.get(key);
  if (hit) return hit;

  const folder = open_(id);
  const json = JSON.stringify(readFolder_(folder, 0));
  if (json.length < 95000) {
    try { cache.put(key, json, CONFIG.CACHE_MINUTES * 60); } catch (err) {}
  }
  return json;
}

function readFolder_(folder, depth) {
  const node = { id: folder.getId(), name: folder.getName(), items: [], folders: [] };
  const files = folder.getFiles();
  while (files.hasNext()) {
    const f = files.next();
    const mime = f.getMimeType() || '';
    if (mime.indexOf('application/vnd.google-apps') === 0) continue; // skip Docs/Sheets/shortcuts
    const type = mime.indexOf('image/') === 0 ? 'image' : mime.indexOf('video/') === 0 ? 'video' : 'file';
    node.items.push({ id: f.getId(), name: f.getName(), type: type, size: f.getSize() });
  }
  if (depth < CONFIG.MAX_DEPTH) {
    const subs = folder.getFolders();
    while (subs.hasNext()) {
      const s = subs.next();
      if (isShared_(s)) node.folders.push(readFolder_(s, depth + 1)); // never expose private sub-folders
    }
  }
  return node;
}

/** Opens a folder only if it is shared "Anyone with the link" — private folders stay private. */
function open_(id) {
  let folder;
  try { folder = DriveApp.getFolderById(id); }
  catch (err) { throw new Error('This folder could not be found. Check the link, and make sure the folder is in your Google Drive.'); }
  if (!isShared_(folder)) {
    throw new Error('This folder is not shared yet. In Google Drive, right-click the folder → Share → General access → "Anyone with the link" (Viewer), then try again.');
  }
  return folder;
}

function isShared_(f) {
  try {
    const a = f.getSharingAccess();
    return a === DriveApp.Access.ANYONE_WITH_LINK || a === DriveApp.Access.ANYONE;
  } catch (err) { return false; }
}

/** Accepts a full Drive link, a ?id= link, or a bare folder ID. */
function extractId_(s) {
  s = String(s || '').trim();
  let m = s.match(/\/folders\/([a-zA-Z0-9_-]{10,})/) || s.match(/[?&]id=([a-zA-Z0-9_-]{10,})/);
  if (m) return m[1];
  return /^[a-zA-Z0-9_-]{10,}$/.test(s) ? s : '';
}

function safeJson_(o) {
  return JSON.stringify(o).replace(/</g, '\\u003c').replace(/\u2028/g, '\\u2028').replace(/\u2029/g, '\\u2029');
}
