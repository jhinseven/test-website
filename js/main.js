/**
 * Page startup
 * Fills the Hero, About, Music, Video, Shorts, Gallery, Updates, Socials,
 * Mailing List, Contact, and Footer from js/content.js, and turns on the
 * theme toggle and mobile navigation.
 */

import { siteContent, links } from "./content.js";
import { initTheme } from "./theme.js";

function renderStreetTitle(el, text) {
  if (!el) return;
  el.classList.remove("cutout-title");
  el.textContent = String(text || "").trim();
}

function renderHero() {
  const { hero, siteName, seoDescription } = siteContent;

  document.title = siteName;
  const meta = document.querySelector('meta[name="description"]');
  if (meta) meta.setAttribute("content", seoDescription);

  const titleEl = document.querySelector("[data-hero-title]");
  const taglineEl = document.querySelector("[data-hero-tagline]");
  const promoEl = document.querySelector("[data-hero-promo]");
  const primaryEl = document.querySelector("[data-hero-primary]");
  const secondaryEl = document.querySelector("[data-hero-secondary]");
  const visualEl = document.querySelector("[data-hero-visual]");
  const placeholderEl = document.querySelector("[data-hero-placeholder]");

  if (titleEl) renderStreetTitle(titleEl, hero.title);
  if (taglineEl) taglineEl.textContent = hero.tagline;

  if (promoEl) {
    const promo = hero.promo || {};
    const hasPromo = promo.label && !isPlaceholder(promo.href);
    promoEl.hidden = !hasPromo;
    if (hasPromo) {
      const labelEl = promoEl.querySelector("[data-hero-promo-label]");
      if (labelEl) {
        labelEl.textContent = promo.label;
        labelEl.setAttribute("data-hero-promo-label", promo.label);
      } else {
        promoEl.textContent = promo.label;
      }
      promoEl.setAttribute("href", promo.href);
      if (/^https?:\/\//i.test(promo.href)) {
        promoEl.target = "_blank";
        promoEl.rel = "noopener noreferrer";
      } else {
        promoEl.removeAttribute("target");
        promoEl.removeAttribute("rel");
      }
    }
  }

  if (primaryEl) {
    primaryEl.textContent = hero.primaryCta.label;
    primaryEl.setAttribute("href", hero.primaryCta.href);
  }

  if (secondaryEl) {
    secondaryEl.textContent = hero.secondaryCta.label;
    secondaryEl.setAttribute("href", hero.secondaryCta.href);
  }

  const hasRealImage =
    hero.image && !hero.image.includes("REPLACE_WITH");

  if (hasRealImage && visualEl) {
    visualEl.src = hero.image;
    visualEl.alt = hero.imageAlt;
    visualEl.hidden = false;
    if (placeholderEl) placeholderEl.hidden = true;
  } else if (placeholderEl) {
    placeholderEl.hidden = false;
    placeholderEl.textContent = hero.image;
    if (visualEl) visualEl.hidden = true;
  }

  const shopEl = document.querySelector("[data-nav-shop]");
  if (shopEl) {
    const hasShop = !isPlaceholder(links.shop);
    shopEl.hidden = !hasShop;
    if (hasShop) shopEl.setAttribute("href", links.shop);
  }
}

function renderAbout() {
  const about = siteContent.about;
  if (!about) return;

  const section = document.querySelector("#about");
  const eyebrowEl = document.querySelector("[data-about-eyebrow]");
  const titleEl = document.querySelector("[data-about-title]");
  const textEl = document.querySelector("[data-about-text]");
  const imageEl = document.querySelector("[data-about-image]");
  const placeholderEl = document.querySelector("[data-about-placeholder]");
  const ctaEl = document.querySelector("[data-about-cta]");

  if (eyebrowEl) eyebrowEl.textContent = about.eyebrow;
  if (titleEl) titleEl.textContent = about.title;

  if (textEl) {
    const preview = about.preview || [];
    const paragraphs = about.paragraphs || [];
    const signOff = about.signOff || "";
    const hasMore = preview.length > 0 && paragraphs.length > 0;

    const makeParagraph = (text, className) => {
      const p = document.createElement("p");
      if (className) p.className = className;
      p.textContent = text;
      return p;
    };

    const makePanel = (className, id, texts) => {
      const wrap = document.createElement("div");
      wrap.className = className;
      if (id) wrap.id = id;
      const inner = document.createElement("div");
      inner.className = `${className}-inner`;
      inner.append(...texts.map((text) => makeParagraph(text)));
      wrap.append(inner);
      return wrap;
    };

    if (hasMore) {
      const previewWrap = makePanel("about__preview", "", preview);
      const restWrap = makePanel("about__rest", "about-more", paragraphs);
      restWrap.setAttribute("aria-hidden", "true");
      restWrap.inert = true;

      const toggle = document.createElement("button");
      toggle.type = "button";
      toggle.className = "about__more-toggle";
      toggle.setAttribute("aria-expanded", "false");
      toggle.setAttribute("aria-controls", "about-more");
      toggle.textContent = about.readMoreLabel || "Read more";

      toggle.addEventListener("click", () => {
        const open = !section?.classList.contains("is-expanded");
        if (section) section.classList.toggle("is-expanded", open);
        previewWrap.inert = open;
        restWrap.inert = !open;
        restWrap.setAttribute("aria-hidden", String(!open));
        toggle.setAttribute("aria-expanded", String(open));
        toggle.textContent = open
          ? about.readLessLabel || "Show less"
          : about.readMoreLabel || "Read more";
      });

      const nodes = [previewWrap, restWrap];
      if (signOff) nodes.push(makeParagraph(signOff, "about__signoff"));
      nodes.push(toggle);
      textEl.replaceChildren(...nodes);
    } else {
      const shown = paragraphs.length ? paragraphs : preview;
      const nodes = shown.map((text) => makeParagraph(text));
      if (signOff) nodes.push(makeParagraph(signOff, "about__signoff"));
      textEl.replaceChildren(...nodes);
    }
  }

  if (!isPlaceholder(about.image) && imageEl) {
    imageEl.src = about.image;
    imageEl.alt = about.imageAlt;
    imageEl.hidden = false;
    if (placeholderEl) placeholderEl.hidden = true;
  } else if (placeholderEl) {
    placeholderEl.textContent = about.image;
    placeholderEl.hidden = false;
    if (imageEl) imageEl.hidden = true;
  }

  if (ctaEl) {
    const linktree = about.linktree || {};
    ctaEl.textContent = linktree.label || "my linktree";
    ctaEl.hidden = isPlaceholder(linktree.href);
    if (!ctaEl.hidden) {
      ctaEl.setAttribute("href", linktree.href);
      ctaEl.setAttribute("target", "_blank");
      ctaEl.setAttribute("rel", "noopener noreferrer");
    }
  }
}

/**
 * Spotify embed helpers
 * Turns a track/album/playlist URL into an embed URL or a Spotify URI.
 * Leave REPLACE_WITH placeholders as-is until you have real links.
 */
function toSpotifyEmbed(url) {
  if (!url || url.includes("REPLACE_WITH")) return "";
  if (url.includes("/embed/")) return url;
  return url.replace("open.spotify.com/", "open.spotify.com/embed/");
}

function toSpotifyUri(url) {
  if (!url || url.includes("REPLACE_WITH")) return "";
  const cleaned = String(url).trim();
  if (cleaned.startsWith("spotify:")) return cleaned.split("?")[0];

  try {
    const parsed = new URL(cleaned);
    const parts = parsed.pathname.split("/").filter(Boolean);
    const kinds = ["track", "album", "playlist", "episode", "show", "artist"];
    const kind = parts.find((part) => kinds.includes(part));
    const id = kind ? parts[parts.indexOf(kind) + 1] : "";
    return kind && id ? `spotify:${kind}:${id}` : "";
  } catch {
    return "";
  }
}

function isPlaceholder(value) {
  return !value || String(value).includes("REPLACE_WITH");
}

const spotifyControllers = new Set();

function withSpotifyApi(setup) {
  if (window.__spotifyIframeApi) setup(window.__spotifyIframeApi);
  else (window.__spotifyReadyQueue || (window.__spotifyReadyQueue = [])).push(setup);
}

function pauseAllSpotify(exceptController) {
  if (spotifyControllers.size > 0) {
    spotifyControllers.forEach((controller) => {
      if (controller === exceptController) return;
      try {
        controller.pause();
      } catch {
        // Ignore players that are not ready yet.
      }
    });
    return;
  }

  document.querySelectorAll(".track__media iframe").forEach((iframe) => {
    const src = iframe.getAttribute("src");
    if (src) iframe.src = src;
  });
}

function stopAllVideos(exceptMedia) {
  document.querySelectorAll(".video__media, .short__media").forEach((media) => {
    if (media === exceptMedia) return;
    const poster = media.niniPoster;
    if (poster && media.querySelector("iframe")) {
      media.replaceChildren(poster);
    }
  });
}

function mountSpotifyEmbeds() {
  document.querySelectorAll(".track__embed").forEach((host) => {
    if (host.dataset.spotifyMounted) return;
    host.dataset.spotifyMounted = "true";
    attachSpotifyController(
      host,
      host.dataset.spotifyEmbed,
      host.dataset.spotifyFeatured === "true"
    );
  });
}

function fillSpotifyFallback(host, embedUrl) {
  if (!host.isConnected || host.querySelector("iframe") || !embedUrl) return;

  const iframe = document.createElement("iframe");
  iframe.src = embedUrl;
  iframe.title = host.title || "Spotify";
  iframe.allow = "autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture";
  iframe.loading = "lazy";
  iframe.setAttribute("allowfullscreen", "");
  host.replaceChildren(iframe);
}

function attachSpotifyController(host, embedUrl, featured) {
  fillSpotifyFallback(host, embedUrl);

  const uri = toSpotifyUri(embedUrl);
  if (!uri) return;

  withSpotifyApi((api) => {
    const target = host.querySelector("iframe") || host;
    if (!target.isConnected) return;

    try {
      api.createController(target, {
        uri,
        width: "100%",
        height: spotifyEmbedHeight(embedUrl, featured),
      }, (controller) => {
        spotifyControllers.add(controller);
        controller.addListener("playback_started", () => {
          pauseAllSpotify(controller);
          stopAllVideos();
        });
      });
    } catch {
      // Keep the regular embed if the API cannot take over.
    }
  });
}

function bindCatalogMore(section, restWrap, toggle, moreLabel, lessLabel, onToggle) {
  if (!section || !restWrap || !toggle) return;

  restWrap.hidden = false;
  restWrap.setAttribute("aria-hidden", "true");
  restWrap.inert = true;
  toggle.hidden = false;
  toggle.setAttribute("aria-expanded", "false");
  toggle.setAttribute("aria-controls", restWrap.id);
  toggle.textContent = moreLabel;

  toggle.addEventListener("click", () => {
    const open = !section.classList.contains("is-expanded");
    section.classList.toggle("is-expanded", open);
    restWrap.inert = !open;
    restWrap.setAttribute("aria-hidden", String(!open));
    toggle.setAttribute("aria-expanded", String(open));
    toggle.textContent = open ? lessLabel : moreLabel;
    onToggle?.(open);
  });
}

function isSpotifyAlbum(url) {
  return /\/album\//i.test(String(url || ""));
}

function spotifyEmbedHeight(url, featured) {
  if (isSpotifyAlbum(url)) return "352";
  return featured ? "232" : "152";
}

function createTrackCard(track, featured = false) {
  const article = document.createElement("article");
  article.className = featured ? "track track--featured" : "track";
  if (isSpotifyAlbum(track.spotifyUrl)) article.classList.add("track--album");

  const media = document.createElement("div");
  media.className = "track__media";

  const embedUrl = toSpotifyEmbed(track.spotifyUrl);
  if (embedUrl) {
    const host = document.createElement("div");
    host.className = "track__embed";
    host.title = `${track.title} on Spotify`;
    host.dataset.spotifyEmbed = embedUrl;
    if (featured) host.dataset.spotifyFeatured = "true";
    media.appendChild(host);
  } else {
    const placeholder = document.createElement("div");
    placeholder.className = "track__placeholder";
    placeholder.textContent = track.spotifyUrl || "[REPLACE_WITH_SONG_URL]";
    media.appendChild(placeholder);
  }

  const meta = document.createElement("div");
  meta.className = "track__meta";

  const title = document.createElement("h3");
  title.className = "track__title";
  title.textContent = track.title;

  const artist = document.createElement("p");
  artist.className = "track__artist";
  artist.textContent = track.artist;

  meta.append(title, artist);
  article.append(media, meta);
  return article;
}

function renderMusic() {
  const music = siteContent.music;
  if (!music) return;

  const section = document.querySelector("#music");
  const titleEl = document.querySelector("[data-music-title]");
  const featuredEl = document.querySelector("[data-music-featured]");
  const gridEl = document.querySelector("[data-music-grid]");
  const extraEl = document.querySelector("[data-music-extra]");
  const moreWrap = document.querySelector("[data-music-more]");
  const showMoreEl = document.querySelector("[data-music-show-more]");
  const viewAllEl = document.querySelector("[data-music-view-all]");

  if (titleEl) renderStreetTitle(titleEl, music.sectionTitle);
  if (featuredEl && music.featured) {
    featuredEl.replaceChildren(createTrackCard(music.featured, true));
  }

  const tracks = (music.tracks || []).filter(
    (track) => !isPlaceholder(track.spotifyUrl)
  );
  const preview = tracks.slice(0, 3);
  const rest = tracks.slice(3);

  if (gridEl) {
    gridEl.replaceChildren(...preview.map((track) => createTrackCard(track)));
  }
  if (extraEl) {
    extraEl.replaceChildren(...rest.map((track) => createTrackCard(track)));
  }
  mountSpotifyEmbeds();

  if (rest.length) {
    bindCatalogMore(
      section,
      moreWrap,
      showMoreEl,
      music.showMoreLabel || "Show more music",
      music.showLessLabel || "Show less",
      (open) => {
        if (open) mountSpotifyEmbeds();
      }
    );
  }

  if (viewAllEl) {
    viewAllEl.textContent = music.viewAllLabel;
    const href = !isPlaceholder(music.viewAllHref)
      ? music.viewAllHref
      : links.spotify;
    if (!isPlaceholder(href)) {
      viewAllEl.setAttribute("href", href);
      viewAllEl.hidden = false;
    } else {
      viewAllEl.hidden = true;
    }
  }
}

/**
 * Mobile navigation
 * Shows/hides the header links on small screens.
 * Edit the link labels in index.html, not here.
 */
function initNav() {
  const toggle = document.querySelector("[data-nav-toggle]");
  const nav = document.querySelector("#primary-nav");
  if (!toggle || !nav) return;

  const desktopQuery = window.matchMedia("(min-width: 800px)");

  function setOpen(open) {
    nav.classList.toggle("is-open", open);
    toggle.setAttribute("aria-expanded", String(open));
    toggle.setAttribute("aria-label", open ? "Close menu" : "Open menu");
  }

  toggle.addEventListener("click", () => {
    setOpen(!nav.classList.contains("is-open"));
  });

  nav.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => setOpen(false));
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") setOpen(false);
  });

  desktopQuery.addEventListener("change", () => setOpen(false));

  // Desktop only: underline the header link for the section currently
  // under the sticky header. Shop is skipped because it is not on this page.
  const hashLinks = [...nav.querySelectorAll('a[href^="#"]')];
  const navIds = new Set(
    hashLinks
      .map((link) => link.getAttribute("href").slice(1))
      .filter((id) => id && id !== "top")
  );

  function setActiveNav(activeId) {
    hashLinks.forEach((link) => {
      const isActive = desktopQuery.matches && link.getAttribute("href") === `#${activeId}`;
      link.classList.toggle("is-active", isActive);
      if (isActive) link.setAttribute("aria-current", "true");
      else link.removeAttribute("aria-current");
    });
  }

  function updateActiveNav() {
    if (!desktopQuery.matches) {
      setActiveNav("");
      return;
    }

    const header = document.querySelector(".site-header");
    const spyY = (header ? header.getBoundingClientRect().bottom : 68) + 8;
    const sections = document.querySelectorAll("main > section[id]");
    let occupyingId = "";
    let lastVisibleId = "";

    sections.forEach((section) => {
      if (section.hidden) return;
      lastVisibleId = section.id;
      if (section.getBoundingClientRect().top <= spyY) occupyingId = section.id;
    });

    // The last section often cannot reach the spy line, so treat the
    // bottom of the page as that section (Contact, in the current layout).
    const atPageEnd =
      window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4;
    if (atPageEnd && lastVisibleId) occupyingId = lastVisibleId;

    setActiveNav(navIds.has(occupyingId) ? occupyingId : "");
  }

  let spyFrame = 0;
  function onScrollOrResize() {
    if (spyFrame) return;
    spyFrame = requestAnimationFrame(() => {
      spyFrame = 0;
      updateActiveNav();
    });
  }

  hashLinks.forEach((link) => {
    link.addEventListener("click", () => {
      const id = link.getAttribute("href").slice(1);
      if (navIds.has(id)) setActiveNav(id);
    });
  });

  window.addEventListener("scroll", onScrollOrResize, { passive: true });
  window.addEventListener("resize", onScrollOrResize);
  desktopQuery.addEventListener("change", updateActiveNav);
  requestAnimationFrame(updateActiveNav);
}

/**
 * YouTube helpers
 * Pull the video id from a watch, youtu.be, shorts, or embed URL.
 * Leave REPLACE_WITH placeholders as-is until you have real links.
 */
function toYouTubeId(url) {
  if (!url || url.includes("REPLACE_WITH")) return "";

  try {
    const parsed = new URL(url);
    if (parsed.hostname.includes("youtu.be")) {
      return parsed.pathname.split("/").filter(Boolean)[0] || "";
    }

    const fromQuery = parsed.searchParams.get("v");
    if (fromQuery) return fromQuery;

    const parts = parsed.pathname.split("/").filter(Boolean);
    const embedIndex = parts.indexOf("embed");
    if (embedIndex >= 0) return parts[embedIndex + 1] || "";

    const shortsIndex = parts.indexOf("shorts");
    return (shortsIndex >= 0 ? parts[shortsIndex + 1] : parts[parts.length - 1]) || "";
  } catch {
    return "";
  }
}

function toYouTubeEmbed(url) {
  const id = toYouTubeId(url);
  return id ? `https://www.youtube.com/embed/${id}` : "";
}

function createYouTubeIframe(embedUrl, title) {
  const iframe = document.createElement("iframe");
  iframe.className = "video__embed";
  const src = new URL(embedUrl);
  src.searchParams.set("autoplay", "1");
  iframe.src = src.toString();
  iframe.title = `${title} on YouTube`;
  iframe.allow =
    "accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share";
  iframe.setAttribute("allowfullscreen", "");
  return iframe;
}

function youtubeThumbChoice(thumbnailUrl) {
  if (!thumbnailUrl) return "";
  try {
    const file = new URL(thumbnailUrl).pathname.split("/").pop() || "";
    const numbered = file.match(/^(?:hq|mq|sd|maxres|oar)(\d)\./i);
    if (numbered) return numbered[1];
    if (/default/i.test(file)) return "default";
  } catch {
    return "";
  }
  return "";
}

function setYouTubeThumb(img, videoId, vertical, choice = "") {
  const file = (name) => `https://i.ytimg.com/vi/${videoId}/${name}`;
  const preferred = [];
  if (vertical) {
    // YouTube's current Shorts cover is sardefault (custom 9:16).
    // Older Shorts use oardefault. oEmbed hq2 maps to an auto frame (oar2).
    preferred.push(file("sardefault.jpg"), file("oardefault.jpg"));
    if (choice && choice !== "default") {
      preferred.push(file(`oar${choice}.jpg`));
    }
    preferred.push(file("oar2.jpg"), file("oar1.jpg"), file("oar3.jpg"));
  }
  const landscape = [
    file("maxresdefault.jpg"),
    file("hqdefault.jpg"),
    file("sddefault.jpg"),
  ];
  const seen = new Set();
  const queue = [];
  const add = (url) => {
    if (url && !seen.has(url)) {
      seen.add(url);
      queue.push(url);
    }
  };
  preferred.forEach(add);
  landscape.forEach(add);

  const tryAt = (index) => {
    if (index >= queue.length) return;

    const onLoad = () => {
      cleanup();
      const dummy = img.naturalWidth <= 120;
      const isTall = img.naturalHeight > img.naturalWidth;
      const requireTall = vertical && /\/(?:oar|sar)/i.test(queue[index] || "");
      if (dummy || (requireTall && !isTall)) tryAt(index + 1);
    };

    const onError = () => {
      cleanup();
      tryAt(index + 1);
    };

    const cleanup = () => {
      img.removeEventListener("load", onLoad);
      img.removeEventListener("error", onError);
    };

    img.addEventListener("load", onLoad);
    img.addEventListener("error", onError);
    img.src = queue[index];

    // Cached images can finish before the listeners are attached.
    if (img.complete) {
      if (img.naturalWidth > 0) onLoad();
      else onError();
    }
  };

  tryAt(0);
}

function attachYouTubePoster(media, video, vertical = false) {
  const videoId = toYouTubeId(video.videoUrl);
  const embedUrl = toYouTubeEmbed(video.videoUrl);

  if (!embedUrl || !videoId) {
    const placeholder = document.createElement("div");
    placeholder.className = "video__placeholder";
    placeholder.textContent = video.videoUrl || "[REPLACE_WITH_VIDEO_URL]";
    media.appendChild(placeholder);
    return;
  }

  const poster = document.createElement("button");
  poster.type = "button";
  poster.className = "video__poster";
  poster.setAttribute("aria-label", `Play ${video.title || "Short"}`);

  const img = document.createElement("img");
  img.alt = "";
  img.referrerPolicy = "no-referrer";
  img.loading = vertical ? "eager" : "lazy";
  if (isPlaceholder(video.thumbnail)) {
    setYouTubeThumb(img, videoId, vertical);
  } else {
    img.src = video.thumbnail;
  }

  poster.appendChild(img);

  if (vertical) {
    const play = document.createElement("span");
    play.className = "short__play";
    play.setAttribute("aria-hidden", "true");
    poster.appendChild(play);
  }

  media.niniPoster = poster;
  poster.addEventListener("click", () => {
    stopAllVideos(media);
    pauseAllSpotify();
    media.replaceChildren(createYouTubeIframe(embedUrl, video.title));
  });
  media.appendChild(poster);
}

function createVideoCard(video, featured = false) {
  const article = document.createElement("article");
  article.className = featured ? "video video--featured" : "video";

  const media = document.createElement("div");
  media.className = "video__media";
  attachYouTubePoster(media, video);

  const meta = document.createElement("div");
  meta.className = "video__meta";

  const title = document.createElement("h3");
  title.className = "video__title";
  title.textContent = video.title;

  const caption = document.createElement("p");
  caption.className = "video__caption";
  caption.textContent = video.caption || "";

  meta.append(title, caption);
  article.append(media, meta);
  return article;
}

function renderOpener() {
  const host = document.querySelector("[data-opener-video]");
  const featured = siteContent.videos && siteContent.videos.featured;
  const section = host && host.closest(".opener");
  if (!host || !featured || isPlaceholder(featured.videoUrl) || siteContent.videos.showOpener === false) {
    if (section) section.hidden = true;
    return;
  }
  const card = createVideoCard(featured, true);
  card.querySelector(".video__meta")?.remove();
  const poster = card.querySelector(".video__poster");
  if (poster) {
    const play = document.createElement("span");
    play.className = "opener__play";
    play.setAttribute("aria-hidden", "true");
    poster.appendChild(play);
  }
  host.replaceChildren(card);
}

function renderVideos() {
  const videos = siteContent.videos;
  if (!videos) return;

  const section = document.querySelector("#videos");
  const titleEl = document.querySelector("[data-videos-title]");
  const featuredEl = document.querySelector("[data-videos-featured]");
  const gridEl = document.querySelector("[data-videos-grid]");
  const extraEl = document.querySelector("[data-videos-extra]");
  const moreWrap = document.querySelector("[data-videos-more]");
  const showMoreEl = document.querySelector("[data-videos-show-more]");
  const viewAllEl = document.querySelector("[data-videos-view-all]");

  if (titleEl) renderStreetTitle(titleEl, videos.sectionTitle);
  if (featuredEl && videos.featured) {
    featuredEl.replaceChildren(createVideoCard(videos.featured, true));
  }

  const items = (videos.items || []).filter(
    (video) => video && !video.hidden && !isPlaceholder(video.videoUrl)
  );
  const preview = items.slice(0, 3);
  const rest = items.slice(3);

  if (gridEl) {
    gridEl.replaceChildren(...preview.map((video) => createVideoCard(video)));
  }
  if (extraEl) {
    extraEl.replaceChildren(...rest.map((video) => createVideoCard(video)));
  }

  if (rest.length) {
    bindCatalogMore(
      section,
      moreWrap,
      showMoreEl,
      videos.showMoreLabel || "Show more videos",
      videos.showLessLabel || "Show less",
      null
    );
  }

  if (viewAllEl) {
    viewAllEl.textContent = videos.viewAllLabel;
    const href = !isPlaceholder(videos.viewAllHref)
      ? videos.viewAllHref
      : links.youtube;
    if (!isPlaceholder(href)) {
      viewAllEl.setAttribute("href", href);
      viewAllEl.hidden = false;
    } else {
      viewAllEl.hidden = true;
    }
  }

  renderEarlyVideos(videos.early);
}

function renderEarlyVideos(early) {
  const wrap = document.querySelector("[data-videos-early]");
  const titleEl = document.querySelector("[data-videos-early-title]");
  const gridEl = document.querySelector("[data-videos-early-grid]");
  if (!wrap || !gridEl) return;

  const items = ((early && early.items) || []).filter(
    (video) => video && !video.hidden && !isPlaceholder(video.videoUrl)
  );
  if (!early || items.length === 0) {
    wrap.hidden = true;
    return;
  }

  if (titleEl) titleEl.textContent = early.title || "Early days";
  gridEl.replaceChildren(...items.map((video) => createVideoCard(video)));
  wrap.hidden = false;
}

function normalizeShort(item) {
  if (typeof item === "string") return { videoUrl: item.trim(), title: "" };
  if (!item) return { videoUrl: "", title: "" };
  return {
    videoUrl: String(item.videoUrl || item.url || "").trim(),
    title: item.title ? String(item.title) : "",
  };
}

const youtubeOembedCache = new Map();

function fetchYouTubeOembedJsonp(jsonUrl) {
  return new Promise((resolve, reject) => {
    const callbackName = "ytOembed_" + Date.now().toString(36) + Math.random().toString(36).slice(2, 8);
    const script = document.createElement("script");
    const timeout = window.setTimeout(() => {
      cleanup();
      reject(new Error("timeout"));
    }, 8000);

    function cleanup() {
      window.clearTimeout(timeout);
      try {
        delete window[callbackName];
      } catch {
        window[callbackName] = undefined;
      }
      script.remove();
    }

    window[callbackName] = (data) => {
      cleanup();
      resolve(data);
    };

    script.src = `${jsonUrl}&callback=${callbackName}`;
    script.onerror = () => {
      cleanup();
      reject(new Error("network"));
    };
    document.head.appendChild(script);
  });
}

function fetchYouTubeOembed(videoUrl) {
  const id = toYouTubeId(videoUrl);
  if (!id) return Promise.resolve(null);
  if (youtubeOembedCache.has(id)) return youtubeOembedCache.get(id);

  const pageUrls = [];
  const addPage = (url) => {
    if (url && !pageUrls.includes(url)) pageUrls.push(url);
  };
  addPage(`https://www.youtube.com/shorts/${id}`);
  addPage(videoUrl);
  addPage(`https://www.youtube.com/watch?v=${id}`);

  const requestOne = (pageUrl) => {
    const jsonUrl = `https://www.youtube.com/oembed?format=json&url=${encodeURIComponent(pageUrl)}`;
    return fetch(jsonUrl)
      .then((response) => {
        if (!response.ok) throw new Error("oembed");
        return response.json();
      })
      .catch(() => fetchYouTubeOembedJsonp(jsonUrl));
  };

  const request = (async () => {
    let best = null;
    for (const pageUrl of pageUrls) {
      try {
        const data = await requestOne(pageUrl);
        if (!data) continue;
        if (!best) best = data;
        else best = { ...best, ...data };
        const choice = youtubeThumbChoice(data.thumbnail_url);
        if (choice && choice !== "default") return best;
      } catch {
        // Try the next URL shape (shorts vs watch).
      }
    }
    return best;
  })();

  youtubeOembedCache.set(id, request);
  return request;
}

function fetchYouTubeTitle(videoUrl) {
  return fetchYouTubeOembed(videoUrl).then((data) => (data && data.title) || "");
}

function createShortCard(short) {
  const article = document.createElement("article");
  article.className = "short";

  const media = document.createElement("div");
  media.className = "short__media";
  attachYouTubePoster(media, short, true);

  const title = document.createElement("h4");
  title.className = "short__title";
  title.textContent = short.title || "";

  if (!short.title || isPlaceholder(short.title)) {
    fetchYouTubeTitle(short.videoUrl).then((fetched) => {
      if (!fetched || !title.isConnected) return;
      short.title = fetched;
      title.textContent = fetched;
      const poster = media.querySelector(".video__poster");
      if (poster) poster.setAttribute("aria-label", `Play ${fetched}`);
    });
  }

  article.append(media, title);
  return article;
}

function renderShorts() {
  const shorts = siteContent.shorts;
  const section = document.querySelector("[data-shorts]");
  if (!section) return;

  const items = ((shorts && shorts.items) || [])
    .map(normalizeShort)
    .filter((item) => !isPlaceholder(item.videoUrl))
    .slice(0, 4);

  if (!shorts || items.length === 0) {
    section.hidden = true;
    return;
  }

  const titleEl = document.querySelector("[data-shorts-title]");
  const gridEl = document.querySelector("[data-shorts-grid]");
  const viewAllEl = document.querySelector("[data-shorts-view-all]");

  if (titleEl) titleEl.textContent = shorts.sectionTitle;
  if (gridEl) gridEl.replaceChildren(...items.map(createShortCard));

  if (viewAllEl) {
    viewAllEl.textContent = shorts.viewAllLabel || "Watch more Shorts";
    const href = !isPlaceholder(shorts.viewAllHref)
      ? shorts.viewAllHref
      : !isPlaceholder(links.youtube)
        ? `${links.youtube.replace(/\/$/, "")}/shorts`
        : "";

    if (href) {
      viewAllEl.setAttribute("href", href);
      viewAllEl.hidden = false;
    } else {
      viewAllEl.hidden = true;
    }
  }

  section.hidden = false;
}

/**
 * Gallery
 * Mobile shows 1 photo, desktop shows 3. Next/previous wrap around.
 * Photos swap with a fade-and-lift (not a slide). Show all opens a grid.
 */
function renderGallery() {
  const gallery = siteContent.gallery;
  const section = document.querySelector("#gallery");
  if (!section) return;

  const items = ((gallery && gallery.items) || []).filter(
    (item) => item && !isPlaceholder(item.src)
  );

  if (!gallery || items.length === 0) {
    section.hidden = true;
    return;
  }

  const eyebrowEl = document.querySelector("[data-gallery-eyebrow]");
  const titleEl = document.querySelector("[data-gallery-title]");
  const viewport = document.querySelector("[data-gallery-viewport]");
  const prevBtn = document.querySelector("[data-gallery-prev]");
  const nextBtn = document.querySelector("[data-gallery-next]");
  const showAllBtn = document.querySelector("[data-gallery-show-all]");
  const overlay = document.querySelector("[data-gallery-overlay]");
  const overlayTitle = document.querySelector("#gallery-overlay-title");
  const overlayGrid = document.querySelector("[data-gallery-overlay-grid]");
  const closeBtn = document.querySelector("[data-gallery-close]");
  const zoom = document.querySelector("[data-gallery-zoom]");
  const zoomImg = document.querySelector("[data-gallery-zoom-image]");
  const zoomCloseBtn = document.querySelector("[data-gallery-zoom-close]");

  if (eyebrowEl) eyebrowEl.textContent = gallery.eyebrow;
  if (titleEl) renderStreetTitle(titleEl, gallery.sectionTitle);
  if (overlayTitle) overlayTitle.textContent = gallery.overlayTitle || "All photos";
  if (prevBtn) prevBtn.setAttribute("aria-label", gallery.prevLabel || "Previous photos");
  if (nextBtn) nextBtn.setAttribute("aria-label", gallery.nextLabel || "Next photos");
  if (closeBtn) closeBtn.setAttribute("aria-label", gallery.closeLabel || "Close");
  if (showAllBtn) showAllBtn.textContent = gallery.showAllLabel || "Show all";

  const desktopQuery = window.matchMedia("(min-width: 800px)");
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
  let index = 0;
  let busy = false;
  let suppressClick = false;
  let savedScrollY = 0;
  let pageSize = desktopQuery.matches ? Math.min(3, items.length) : 1;

  function wrap(value) {
    return ((value % items.length) + items.length) % items.length;
  }

  function stepSize() {
    return items.length <= pageSize ? 1 : pageSize;
  }

  function visibleItems() {
    return Array.from({ length: pageSize }, (_, offset) => items[wrap(index + offset)]);
  }

  function createCard(item, extraClass, itemIndex) {
    const button = document.createElement("button");
    button.type = "button";
    button.className = extraClass ? `gallery__card ${extraClass}` : "gallery__card";
    button.setAttribute("aria-label", `View ${item.alt || "photo"}`);

    const img = document.createElement("img");
    img.className = "gallery__image";
    img.src = item.src;
    img.alt = "";
    img.decoding = "async";
    img.loading = "eager";

    button.append(img);
    button.addEventListener("click", () => {
      if (suppressClick) {
        suppressClick = false;
        return;
      }
      openZoom(itemIndex);
    });
    return button;
  }

  function paint(direction) {
    if (!viewport) return;
    viewport.style.setProperty("--gallery-cols", String(pageSize));
    const incoming = direction ? "is-in" : "";
    const rot = direction > 0 ? "-8deg" : "8deg";
    viewport.replaceChildren(
      ...visibleItems().map((item, offset) => {
        const card = createCard(item, incoming, wrap(index + offset));
        if (incoming) {
          card.style.setProperty("--gallery-in-rot", rot);
          card.style.transitionDelay = `${offset * 70}ms`;
        }
        return card;
      })
    );
    viewport.setAttribute(
      "aria-label",
      `Photos ${index + 1} to ${wrap(index + pageSize - 1) + 1} of ${items.length}`
    );

    if (!incoming) return;
    requestAnimationFrame(() => {
      requestAnimationFrame(() => {
        viewport.querySelectorAll(".gallery__card").forEach((card) => {
          card.classList.remove("is-in");
        });
      });
    });
  }

  function wait(ms) {
    return new Promise((resolve) => window.setTimeout(resolve, ms));
  }

  async function go(direction) {
    if (busy || !viewport || items.length < 2) return;
    const nextIndex = wrap(index + direction * stepSize());
    if (nextIndex === index) return;

    busy = true;
    const outgoing = [...viewport.querySelectorAll(".gallery__card")];
    const animate = !reduceMotion.matches && outgoing.length > 0;
    const outRot = direction > 0 ? "8deg" : "-8deg";

    if (animate) {
      outgoing.forEach((card, offset) => {
        card.style.setProperty("--gallery-out-rot", outRot);
        card.style.transitionDelay = `${offset * 70}ms`;
        card.classList.add("is-out");
      });
      await wait(420 + Math.max(0, outgoing.length - 1) * 70);
    }

    index = nextIndex;
    paint(animate ? direction : 0);
    busy = false;
  }

  let overlayObserver = null;

  function syncLightboxClass() {
    document.documentElement.classList.toggle(
      "is-lightbox-open",
      Boolean((overlay && overlay.open) || (zoom && zoom.open))
    );
  }

  function restoreScroll() {
    window.scrollTo(0, savedScrollY);
  }

  function openOverlay() {
    if (!overlay || !overlayGrid) return;
    savedScrollY = window.scrollY;
    overlayObserver?.disconnect();
    overlayObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const img = entry.target.querySelector("img");
          const src = img && img.getAttribute("data-src");
          if (src) {
            img.src = src;
            img.removeAttribute("data-src");
          }
          overlayObserver.unobserve(entry.target);
        });
      },
      { root: overlayGrid, rootMargin: "320px 0px", threshold: 0.01 }
    );
    overlayGrid.replaceChildren(
      ...items.map((item, itemIndex) => {
        const button = document.createElement("button");
        button.type = "button";
        button.className = "gallery-overlay__item";
        button.setAttribute("aria-label", `View ${item.alt || "photo"}`);
        const img = document.createElement("img");
        img.alt = "";
        img.decoding = "async";
        if (itemIndex < 3) {
          img.src = item.src;
        } else {
          img.setAttribute("data-src", item.src);
        }
        button.append(img);
        button.addEventListener("click", () => openZoom(itemIndex));
        if (itemIndex >= 3) overlayObserver.observe(button);
        return button;
      })
    );
    closeZoom();
    if (typeof overlay.showModal === "function") overlay.showModal();
    else overlay.setAttribute("open", "");
    syncLightboxClass();
    closeBtn?.focus({ preventScroll: true });
    restoreScroll();
    requestAnimationFrame(restoreScroll);
  }

  function isZoomOpen() {
    return Boolean(zoom && (zoom.open || zoom.hasAttribute("open")));
  }

  function openZoom(itemIndex) {
    const item = items[itemIndex];
    if (!zoom || !zoomImg || !item) return;
    const y = overlay?.open ? savedScrollY : window.scrollY;
    zoomImg.src = item.src;
    zoomImg.alt = item.alt || gallery.sectionTitle || "Gallery photo";
    overlay?.classList.add("is-zoomed");
    if (typeof zoom.showModal === "function") {
      if (!zoom.open) zoom.showModal();
    } else {
      zoom.setAttribute("open", "");
    }
    zoomCloseBtn?.focus({ preventScroll: true });
    window.scrollTo(0, y);
    requestAnimationFrame(() => window.scrollTo(0, y));
    syncLightboxClass();
  }

  function closeZoom() {
    if (!zoom) return;
    overlay?.classList.remove("is-zoomed");
    if (typeof zoom.close === "function" && zoom.open) zoom.close();
    else zoom.removeAttribute("open");
    zoomImg?.removeAttribute("src");
    syncLightboxClass();
  }

  function closeOverlay() {
    if (!overlay) return;
    closeZoom();
    if (typeof overlay.close === "function" && overlay.open) overlay.close();
    else overlay.removeAttribute("open");
    overlayObserver?.disconnect();
    restoreScroll();
    showAllBtn?.focus({ preventScroll: true });
    syncLightboxClass();
  }

  prevBtn?.addEventListener("click", () => go(-1));
  nextBtn?.addEventListener("click", () => go(1));
  showAllBtn?.addEventListener("click", openOverlay);
  closeBtn?.addEventListener("click", closeOverlay);
  zoomCloseBtn?.addEventListener("click", () => closeZoom());
  overlay?.addEventListener("click", (event) => {
    if (event.target === overlay) closeOverlay();
  });
  overlay?.addEventListener("cancel", (event) => {
    event.preventDefault();
    if (isZoomOpen()) closeZoom();
    else closeOverlay();
  });
  zoom?.addEventListener("click", (event) => {
    if (event.target === zoom) closeZoom();
  });
  zoom?.addEventListener("cancel", (event) => {
    event.preventDefault();
    closeZoom();
  });

  if (viewport) {
    let startX = 0;
    let tracking = false;
    viewport.addEventListener(
      "pointerdown",
      (event) => {
        if (event.pointerType === "mouse" && event.button !== 0) return;
        tracking = true;
        startX = event.clientX;
      },
      { passive: true }
    );
    viewport.addEventListener(
      "pointerup",
      (event) => {
        if (!tracking) return;
        tracking = false;
        const delta = event.clientX - startX;
        if (Math.abs(delta) < 48) return;
        suppressClick = true;
        go(delta < 0 ? 1 : -1);
      },
      { passive: true }
    );
    viewport.addEventListener("pointercancel", () => {
      tracking = false;
    });
  }

  desktopQuery.addEventListener("change", () => {
    pageSize = desktopQuery.matches ? Math.min(3, items.length) : 1;
    index = wrap(index);
    paint(0);
  });

  paint(0);
  if (prevBtn) prevBtn.hidden = items.length < 2;
  if (nextBtn) nextBtn.hidden = items.length < 2;
  section.hidden = false;
}

function createUpdateCard(update) {
  const article = document.createElement("article");
  article.className = "update";

  if (update.date) {
    const date = document.createElement("p");
    date.className = "update__date";
    date.textContent = update.date;
    article.appendChild(date);
  }

  const title = document.createElement("h3");
  title.className = "update__title";
  title.textContent = update.title;

  const text = document.createElement("p");
  text.className = "update__text";
  text.textContent = update.text;

  article.append(title, text);

  // Only add the link when there is a real URL to point at.
  if (!isPlaceholder(update.linkHref)) {
    const link = document.createElement("a");
    link.className = "update__link";
    link.href = update.linkHref;
    link.textContent = update.linkLabel || "Read more";
    link.target = "_blank";
    link.rel = "noopener noreferrer";
    article.appendChild(link);
  }

  return article;
}

function renderUpdates() {
  const updates = siteContent.updates;
  const section = document.querySelector("#updates");
  if (!section) return;

  const items = (updates && updates.items) || [];
  // No updates written yet means no empty section on the page.
  if (!updates || items.length === 0) {
    section.hidden = true;
    return;
  }

  const eyebrowEl = document.querySelector("[data-updates-eyebrow]");
  const titleEl = document.querySelector("[data-updates-title]");
  const gridEl = document.querySelector("[data-updates-grid]");

  if (eyebrowEl) eyebrowEl.textContent = updates.eyebrow;
  if (titleEl) renderStreetTitle(titleEl, updates.sectionTitle);
  if (gridEl) {
    gridEl.replaceChildren(...items.slice(0, 3).map(createUpdateCard));
    gridEl.dataset.count = String(Math.min(items.length, 3));
  }

  section.hidden = false;
}

/**
 * Socials
 * Icon links come from the `links` object in js/content.js.
 * Shown in the right-side rail and reused in the footer.
 * To change the order, edit the list below.
 */
const SOCIAL_PLATFORMS = [
  { key: "discord", label: "Discord" },
  { key: "tiktok", label: "TikTok" },
  { key: "instagram", label: "Instagram" },
  { key: "youtube", label: "YouTube" },
  { key: "spotify", label: "Spotify" },
];

const SOCIAL_ICONS = {
  discord:
    '<path fill="currentColor" d="M20.317 4.37a19.79 19.79 0 0 0-4.885-1.515.074.074 0 0 0-.079.037c-.21.375-.444.864-.608 1.25a18.27 18.27 0 0 0-5.487 0 12.64 12.64 0 0 0-.617-1.25.077.077 0 0 0-.079-.037A19.736 19.736 0 0 0 3.677 4.37a.07.07 0 0 0-.032.027C.533 9.046-.32 13.58.099 18.057a.082.082 0 0 0 .031.057 19.9 19.9 0 0 0 5.993 3.03.078.078 0 0 0 .084-.028 14.09 14.09 0 0 0 1.226-1.994.076.076 0 0 0-.041-.106 13.107 13.107 0 0 1-1.872-.892.077.077 0 0 1-.008-.128 10.2 10.2 0 0 0 .372-.292.074.074 0 0 1 .077-.01c3.928 1.793 8.18 1.793 12.062 0a.074.074 0 0 1 .078.01c.12.098.246.198.373.292a.077.077 0 0 1-.006.127 12.299 12.299 0 0 1-1.873.892.077.077 0 0 0-.041.107c.36.698.772 1.362 1.225 1.993a.076.076 0 0 0 .084.028 19.839 19.839 0 0 0 6.002-3.03.077.077 0 0 0 .032-.054c.5-5.177-.838-9.674-3.549-13.66a.061.061 0 0 0-.031-.03ZM8.02 15.331c-1.183 0-2.157-1.085-2.157-2.419 0-1.333.956-2.419 2.157-2.419 1.21 0 2.176 1.096 2.157 2.42 0 1.333-.956 2.418-2.157 2.418Zm7.975 0c-1.183 0-2.157-1.085-2.157-2.419 0-1.333.955-2.419 2.157-2.419 1.21 0 2.176 1.096 2.157 2.42 0 1.333-.946 2.418-2.157 2.418Z"/>',
  tiktok:
    '<path fill="currentColor" d="M12.525.02c1.31-.02 2.61-.01 3.91-.02.08 1.53.63 3.09 1.75 4.17 1.12 1.11 2.7 1.62 4.24 1.79v4.03c-1.44-.05-2.89-.35-4.2-.97-.57-.26-1.1-.59-1.62-.93-.01 2.92.01 5.84-.02 8.75-.08 1.4-.54 2.79-1.35 3.94-1.31 1.92-3.58 3.17-5.91 3.21-1.43.08-2.86-.31-4.08-1.03-2.02-1.19-3.44-3.37-3.65-5.71-.02-.5-.03-1-.01-1.49.18-1.9 1.12-3.72 2.58-4.96 1.66-1.44 3.98-2.13 6.15-1.72.02 1.48-.04 2.96-.04 4.44-.99-.32-2.15-.23-3.02.37-.63.41-1.11 1.04-1.36 1.75-.21.51-.15 1.07-.14 1.61.24 1.64 1.82 3.02 3.5 2.87 1.12-.01 2.19-.66 2.77-1.61.19-.33.4-.67.41-1.06.1-1.79.06-3.57.07-5.36.01-4.03-.01-8.05.02-12.07z"/>',
  youtube:
    '<path fill="currentColor" d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/>',
  spotify:
    '<path fill="currentColor" d="M12 0C5.4 0 0 5.4 0 12s5.4 12 12 12 12-5.4 12-12S18.66 0 12 0zm5.521 17.34c-.24.359-.66.48-1.021.24-2.82-1.74-6.36-2.101-10.561-1.141-.418.122-.779-.179-.899-.539-.12-.421.18-.78.54-.9 4.56-1.021 8.52-.6 11.64 1.32.42.18.479.659.301 1.02zm1.44-3.3c-.301.42-.841.6-1.262.3-3.239-1.98-8.159-2.58-11.939-1.38-.479.12-1.02-.12-1.14-.6-.12-.48.12-1.021.6-1.141C9.6 9.9 15 10.561 18.72 12.84c.361.181.54.78.241 1.2zm.12-3.36C15.24 8.4 8.82 8.16 5.16 9.301c-.6.179-1.2-.181-1.381-.721-.18-.601.18-1.2.72-1.381 4.26-1.26 11.28-1.02 15.721 1.621.539.3.719 1.02.419 1.56-.299.421-1.02.599-1.559.3z"/>',
  instagram:
    '<path fill="currentColor" d="M7.0301.084c-1.2768.0602-2.1487.264-2.911.5634-.7888.3075-1.4575.72-2.1228 1.3877-.6652.6677-1.075 1.3368-1.3802 2.127-.2954.7638-.4956 1.6365-.552 2.914-.0564 1.2775-.0689 1.6882-.0626 4.947.0062 3.2586.0206 3.6671.0825 4.9473.061 1.2765.264 2.1482.5635 2.9107.308.7889.72 1.4573 1.388 2.1228.6679.6655 1.3365 1.0743 2.1285 1.38.7632.295 1.6361.4961 2.9134.552 1.2773.056 1.6884.069 4.9462.0627 3.2578-.0062 3.668-.0207 4.9478-.0814 1.2768-.0607 2.147-.2652 2.9098-.5633.7889-.3086 1.4578-.72 2.1228-1.3881.665-.6682 1.0745-1.3378 1.3795-2.1284.2957-.7632.4966-1.636.552-2.9124.056-1.2809.0692-1.6898.063-4.948-.0063-3.2583-.021-3.6668-.0817-4.9465-.0607-1.2797-.264-2.1487-.5633-2.9117-.3084-.7889-.72-1.4568-1.3876-2.1228C21.2982 1.33 20.628.9208 19.8378.6165 19.074.321 18.2017.1197 16.9244.0645 15.6471.0093 15.236-.005 11.977.0014 8.718.0076 8.31.0215 7.0301.0839m.1402 21.6932c-1.17-.0509-1.8053-.2453-2.2287-.408-.5606-.216-.96-.4771-1.3819-.895-.422-.4178-.6811-.8186-.9-1.378-.1644-.4234-.3624-1.058-.4171-2.228-.0595-1.2645-.072-1.6442-.079-4.848-.007-3.2037.0053-3.583.0607-4.848.05-1.169.2456-1.805.408-2.2282.216-.5613.4762-.96.895-1.3816.4188-.4217.8184-.6814 1.3783-.9003.423-.1651 1.0575-.3614 2.227-.4171 1.2655-.06 1.6447-.072 4.848-.079 3.2033-.007 3.5835.005 4.8495.0608 1.169.0508 1.8053.2445 2.228.408.5608.216.96.4754 1.3816.895.4217.4194.6816.8176.9005 1.3787.1653.424.3614 1.057.4169 2.2263.0602 1.2655.0723 1.6443.079 4.848.0066 3.2033-.0055 3.583-.0607 4.848-.051 1.17-.245 1.8055-.408 2.2294-.216.5604-.4763.96-.8954 1.3814-.419.4215-.8181.6814-1.3783.9-.4224.1649-1.0574.3617-2.2262.4174-1.2656.0595-1.6448.072-4.8493.079-3.2045.007-3.5825-.006-4.848-.0608M16.953 5.5864A1.44 1.44 0 1 0 18.39 7.03a1.44 1.44 0 0 0-1.437-1.4436M12.0018 5.8388a6.1612 6.1612 0 1 0 0 12.3224 6.1612 6.1612 0 0 0 0-12.3224M12 16.162a4.162 4.162 0 1 1 0-8.324 4.162 4.162 0 0 1 0 8.324"/>',
};

function createSocialIcon(key) {
  const wrap = document.createElement("span");
  wrap.innerHTML = `<svg class="socials__icon" viewBox="0 0 24 24" aria-hidden="true" focusable="false">${SOCIAL_ICONS[key] || ""}</svg>`;
  return wrap.firstElementChild;
}

function renderSocials() {
  const rail = document.querySelector("[data-social-rail]");
  const listEl = document.querySelector("[data-social-rail-list]");
  if (!rail || !listEl) return;

  const items = SOCIAL_PLATFORMS.flatMap((platform) => {
    const url = links[platform.key];
    const ready = !isPlaceholder(url);
    if (!ready && platform.key !== "instagram") return [];

    const item = document.createElement("li");
    const link = document.createElement("a");
    link.className = "social-rail__link";
    link.setAttribute("aria-label", platform.label);
    link.title = platform.label;
    if (ready) {
      link.href = url;
      link.target = "_blank";
      link.rel = "noopener noreferrer";
    } else {
      link.setAttribute("role", "link");
      link.setAttribute("aria-disabled", "true");
    }
    link.appendChild(createSocialIcon(platform.key));
    item.appendChild(link);
    return [item];
  });

  listEl.replaceChildren(...items);
  rail.hidden = items.length === 0;
}

function updateSocialRailVisibility() {
  const rail = document.querySelector("[data-social-rail]");
  const music = document.querySelector("#music");
  if (!rail || rail.hidden || !music) return;

  const header = document.querySelector(".site-header");
  const line = header ? header.getBoundingClientRect().bottom : 68;
  const reachedMusic = music.getBoundingClientRect().top <= line;
  rail.classList.toggle("is-away", reachedMusic);
  rail.setAttribute("aria-hidden", reachedMusic ? "true" : "false");
}

function initSocialRail() {
  let frame = 0;
  function onScrollOrResize() {
    if (frame) return;
    frame = requestAnimationFrame(() => {
      frame = 0;
      updateSocialRailVisibility();
    });
  }

  window.addEventListener("scroll", onScrollOrResize, { passive: true });
  window.addEventListener("resize", onScrollOrResize);
  updateSocialRailVisibility();
}

function postToMailchimp(actionUrl, email, honeypotName) {
  return new Promise((resolve, reject) => {
    let jsonUrl;
    try {
      jsonUrl = new URL(actionUrl.replace("/subscribe/post?", "/subscribe/post-json?"));
    } catch {
      reject(new Error("bad-url"));
      return;
    }

    const callbackName = "mcCallback_" + Date.now();
    jsonUrl.searchParams.set("EMAIL", email);
    jsonUrl.searchParams.set("subscribe", "Subscribe");
    jsonUrl.searchParams.set("c", callbackName);
    if (honeypotName) jsonUrl.searchParams.set(honeypotName, "");

    const script = document.createElement("script");
    const timeout = window.setTimeout(() => {
      cleanup();
      reject(new Error("timeout"));
    }, 10000);

    function cleanup() {
      window.clearTimeout(timeout);
      try {
        delete window[callbackName];
      } catch {
        window[callbackName] = undefined;
      }
      script.remove();
    }

    window[callbackName] = (data) => {
      cleanup();
      resolve(data);
    };

    script.src = jsonUrl.toString();
    script.onerror = () => {
      cleanup();
      reject(new Error("network"));
    };
    document.body.appendChild(script);
  });
}

/**
 * Mailing list (Mailchimp)
 * The form posts straight to Mailchimp's own URL, so there is no server
 * to run and no API key anywhere in this code. Wording and the form URL
 * live in js/content.js.
 */
function renderMailingList() {
  const mailing = siteContent.mailingList;
  const section = document.querySelector("#mailing-list");
  const subscribeNav = document.querySelector("[data-nav-subscribe]");
  const form = document.querySelector("[data-mailing-form]");
  const hide = !mailing || mailing.hidden;

  if (section) section.hidden = hide;
  if (subscribeNav) subscribeNav.hidden = hide;
  if (hide || !form) return;

  const eyebrowEl = document.querySelector("[data-mailing-eyebrow]");
  const titleEl = document.querySelector("[data-mailing-title]");
  const textEl = document.querySelector("[data-mailing-text]");
  const labelEl = document.querySelector("[data-mailing-label]");
  const inputEl = form.querySelector('input[name="EMAIL"]');
  const buttonEl = document.querySelector("[data-mailing-button]");
  const noteEl = document.querySelector("[data-mailing-note]");
  const honeypotEl = document.querySelector("[data-mailing-honeypot]");

  if (eyebrowEl) eyebrowEl.textContent = mailing.eyebrow;
  if (titleEl) renderStreetTitle(titleEl, mailing.title);
  if (textEl) textEl.textContent = mailing.text;
  if (labelEl) labelEl.textContent = mailing.emailLabel;
  if (buttonEl) buttonEl.textContent = mailing.buttonLabel;
  if (inputEl) inputEl.placeholder = mailing.emailPlaceholder;

  const isConnected = !isPlaceholder(mailing.formAction);
  const formAction = isConnected ? mailing.formAction.replace(/&amp;/g, "&") : "";

  if (isConnected) {
    if (honeypotEl && !isPlaceholder(mailing.honeypotName)) {
      honeypotEl.name = mailing.honeypotName;
    }
  } else if (buttonEl) {
    buttonEl.disabled = true;
  }

  function setNote(message, isError) {
    if (!noteEl) return;
    noteEl.textContent = message;
    noteEl.classList.toggle("mailing__note--error", Boolean(isError));
  }

  function plainText(value) {
    return String(value || "").replace(/<[^>]*>/g, "").trim();
  }

  if (!isConnected) {
    setNote("Sign-up is not connected yet. Add your Mailchimp form URL in js/content.js.");
  }

  form.addEventListener("submit", async (event) => {
    event.preventDefault();
    if (!isConnected) return;

    const value = inputEl ? inputEl.value.trim() : "";

    // checkValidity uses the browser's own email rules, so we do not
    // have to maintain a pattern of our own.
    if (!value || !inputEl.checkValidity()) {
      setNote("Please enter a valid email address.", true);
      inputEl.focus();
      return;
    }

    if (buttonEl) buttonEl.disabled = true;
    setNote("Sending…");

    try {
      const data = await postToMailchimp(
        formAction,
        value,
        honeypotEl && honeypotEl.name ? honeypotEl.name : ""
      );

      if (data && data.result === "success") {
        setNote(plainText(data.msg) || mailing.successMessage);
        form.reset();
      } else {
        setNote(plainText(data && data.msg) || "Mailchimp could not add that email. Please try again.", true);
      }
    } catch {
      setNote("Something went wrong. Please try again.", true);
    } finally {
      if (buttonEl && isConnected) buttonEl.disabled = false;
    }
  });
}

/**
 * Contact form
 * The message is sent to the form service named in js/content.js
 * (Formspree by default). Nothing is saved on this site, and there is
 * no password or key involved.
 */
function renderContact() {
  const contact = siteContent.contact;
  const form = document.querySelector("[data-contact-form]");
  if (!contact || !form) return;

  const nameEl = form.querySelector("#contact-name");
  const emailEl = form.querySelector("#contact-email");
  const messageEl = form.querySelector("#contact-message");
  const honeypotEl = form.querySelector("[data-contact-honeypot]");
  const buttonEl = document.querySelector("[data-contact-button]");
  const noteEl = document.querySelector("[data-contact-note]");
  const directEl = document.querySelector("[data-contact-direct]");

  const text = {
    "[data-contact-eyebrow]": contact.eyebrow,
    "[data-contact-name-label]": contact.nameLabel,
    "[data-contact-email-label]": contact.emailLabel,
    "[data-contact-message-label]": contact.messageLabel,
  };

  Object.entries(text).forEach(([selector, value]) => {
    const el = document.querySelector(selector);
    if (el && value) el.textContent = value;
  });

  renderStreetTitle(document.querySelector("[data-contact-title]"), contact.title);

  const introEl = document.querySelector("[data-contact-text]");
  if (introEl) {
    const intro = contact.text || "";
    introEl.textContent = intro;
    introEl.hidden = !intro;
  }

  if (nameEl) nameEl.placeholder = contact.namePlaceholder;
  if (emailEl) emailEl.placeholder = contact.emailPlaceholder;
  if (messageEl) messageEl.placeholder = contact.messagePlaceholder;
  if (buttonEl) buttonEl.textContent = contact.buttonLabel;

  function setNote(message, isError) {
    if (!noteEl) return;
    noteEl.textContent = message;
    noteEl.classList.toggle("contact__note--error", Boolean(isError));
  }

  // The business email is written once, in the `socials` block.
  const businessEmail = (siteContent.socials || {}).businessEmail;
  if (directEl && !isPlaceholder(businessEmail)) {
    const label = document.createElement("span");
    label.textContent = `${contact.directEmailLabel} `;

    const mailto = document.createElement("a");
    mailto.className = "contact__direct-link";
    mailto.href = `mailto:${businessEmail}`;
    mailto.textContent = businessEmail;

    directEl.replaceChildren(label, mailto);
    directEl.hidden = false;
  }

  const isConnected = !isPlaceholder(contact.formEndpoint);
  if (!isConnected) {
    if (buttonEl) buttonEl.disabled = true;
    setNote("The form is not connected yet. Add your form service URL in js/content.js.");
  }

  form.addEventListener("submit", async (event) => {
    event.preventDefault();
    if (!isConnected) return;

    // A filled spam trap means a bot, so stop quietly.
    if (honeypotEl && honeypotEl.value) return;

    // checkValidity uses the browser's own rules for required fields
    // and email format, so there is no pattern to maintain here.
    const firstInvalid = [nameEl, emailEl, messageEl].find(
      (field) => field && !field.checkValidity()
    );

    if (firstInvalid) {
      setNote("Please fill in your name, a valid email, and an enquiry.", true);
      firstInvalid.focus();
      return;
    }

    if (buttonEl) buttonEl.disabled = true;
    setNote(contact.sendingMessage);

    try {
      const response = await fetch(contact.formEndpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({
          name: nameEl.value.trim(),
          email: emailEl.value.trim(),
          message: messageEl.value.trim(),
        }),
      });

      if (!response.ok) throw new Error("Form service rejected the message");

      form.reset();
      setNote(contact.successMessage);
    } catch {
      setNote(contact.errorMessage, true);
    } finally {
      if (buttonEl) buttonEl.disabled = false;
    }
  });
}

/**
 * Footer
 * Copyright year is set automatically. Social links reuse the `links`
 * object in js/content.js. Edit labels in the `footer` block there.
 */
function renderFooter() {
  const footer = siteContent.footer || {};
  const nameEl = document.querySelector("[data-footer-name]");
  const copyEl = document.querySelector("[data-footer-copy]");
  const socialsEl = document.querySelector("[data-footer-socials]");
  const extrasEl = document.querySelector("[data-footer-extras]");
  const topEl = document.querySelector("[data-footer-top]");

  if (nameEl) nameEl.textContent = footer.name || "xoxo,\nNini Uppuluri :)";
  if (topEl) topEl.textContent = footer.backToTop || "Back to top";

  if (copyEl) {
    const year = new Date().getFullYear();
    const rights = footer.copyright || "All rights reserved.";
    copyEl.textContent = `© ${year} ${siteContent.siteName}. ${rights}`;
  }

  if (socialsEl) {
    const items = SOCIAL_PLATFORMS.map((platform) => {
      const url = links[platform.key];
      const ready = !isPlaceholder(url);
      if (!ready && platform.key !== "instagram") return null;

      const item = document.createElement("li");
      const link = document.createElement("a");
      link.className = "site-footer__social-link";
      link.setAttribute("aria-label", platform.label);
      link.title = platform.label;
      if (ready) {
        link.href = url;
        link.target = "_blank";
        link.rel = "noopener noreferrer";
      } else {
        link.setAttribute("role", "link");
        link.setAttribute("aria-disabled", "true");
      }
      link.appendChild(createSocialIcon(platform.key));
      item.appendChild(link);
      return item;
    }).filter(Boolean);

    socialsEl.replaceChildren(...items);
    socialsEl.hidden = items.length === 0;
  }

  if (extrasEl) {
    const extras = (footer.extraLinks || []).filter(
      (link) => link && !isPlaceholder(link.href)
    );

    extrasEl.replaceChildren(
      ...extras.map((extra) => {
        const item = document.createElement("li");
        const link = document.createElement("a");
        link.href = extra.href;
        link.textContent = extra.label;
        item.appendChild(link);
        return item;
      })
    );
    extrasEl.hidden = extras.length === 0;
  }
}

function prefersReducedMotion() {
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

function spawnStarSparkles({
  x,
  y,
  count = 8,
  host = document.body,
  distMin = 36,
  distMax = 74,
  sizeMin = 1.05,
  sizeMax = 1.75,
  extraClass = "",
}) {
  for (let i = 0; i < count; i += 1) {
    const sparkle = document.createElement("span");
    sparkle.className = [
      "click-sparkle",
      i % 2 === 0 ? "" : "click-sparkle--star",
      extraClass,
    ]
      .filter(Boolean)
      .join(" ");
    sparkle.setAttribute("aria-hidden", "true");
    const angle = (Math.PI * 2 * i) / count + Math.random() * 0.35;
    const dist = distMin + Math.random() * (distMax - distMin);
    sparkle.style.left = `${x}px`;
    sparkle.style.top = `${y}px`;
    sparkle.style.setProperty("--sparkle-x", `${Math.cos(angle) * dist}px`);
    sparkle.style.setProperty("--sparkle-y", `${Math.sin(angle) * dist}px`);
    sparkle.style.width = sparkle.style.height = `${sizeMin + Math.random() * (sizeMax - sizeMin)}rem`;
    host.append(sparkle);
    sparkle.addEventListener("animationend", () => sparkle.remove(), { once: true });
  }
}

function burstAround(el, host) {
  if (prefersReducedMotion() || !el) return;
  const rect = el.getBoundingClientRect();
  spawnStarSparkles({
    x: rect.left + rect.width / 2,
    y: rect.top + rect.height / 2,
    count: 18,
    host,
    distMin: 72,
    distMax: 150,
    sizeMin: 1.15,
    sizeMax: 2.1,
    extraClass: "click-sparkle--burst",
  });
}

function initClickSparkles() {
  if (prefersReducedMotion()) return;

  const skip = "input, textarea, select, option";

  document.addEventListener("pointerdown", (event) => {
    if (event.pointerType === "touch" && event.isPrimary === false) return;
    if (event.target.closest?.(skip)) return;

    spawnStarSparkles({ x: event.clientX, y: event.clientY });
  });
}

function initAnnounce() {
  const dialog = document.querySelector("[data-announce]");
  const card = dialog?.querySelector(".announce__card");
  const closeBtn = dialog?.querySelector("[data-announce-close]");
  const artEl = dialog?.querySelector("[data-announce-art]");
  const titleEl = dialog?.querySelector("[data-announce-title]");
  const ctaEl = dialog?.querySelector("[data-announce-cta]");
  const announce = siteContent.announce || {};

  if (!dialog || announce.enabled === false || isPlaceholder(announce.href) || !announce.title) return;

  if (titleEl) titleEl.textContent = announce.title;
  if (ctaEl) {
    ctaEl.textContent = announce.cta || "Listen now";
    ctaEl.setAttribute("href", announce.href);
    if (/^https?:\/\//i.test(announce.href)) {
      ctaEl.target = "_blank";
      ctaEl.rel = "noopener noreferrer";
    }
  }
  if (artEl && announce.artwork && !isPlaceholder(announce.artwork)) {
    artEl.src = announce.artwork;
    artEl.alt = announce.artworkAlt || announce.title;
    artEl.hidden = false;
  }

  const key = `nini-announce:${announce.title}`;
  try {
    if (sessionStorage.getItem(key)) return;
  } catch {
    return;
  }

  const markSeen = () => {
    try {
      sessionStorage.setItem(key, "1");
    } catch {
      /* ignore */
    }
  };

  const close = () => {
    markSeen();
    if (typeof dialog.close === "function" && dialog.open) dialog.close();
    else dialog.removeAttribute("open");
  };

  closeBtn?.addEventListener("click", close);
  ctaEl?.addEventListener("click", markSeen);
  dialog.addEventListener("click", (event) => {
    if (event.target === dialog) close();
  });
  dialog.addEventListener("cancel", markSeen);

  if (typeof dialog.showModal === "function") dialog.showModal();
  else dialog.setAttribute("open", "");

  requestAnimationFrame(() => {
    requestAnimationFrame(() => burstAround(card, dialog));
  });
}

function initReveal() {
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

  const items = [...document.querySelectorAll(".opener, .hero, .section:not([hidden])")];
  if (!items.length) return;

  items.forEach((el) => el.classList.add("reveal"));

  const revealIfVisible = (el) => {
    if (el.classList.contains("is-inview")) return;
    const rect = el.getBoundingClientRect();
    if (rect.top < window.innerHeight * 0.94 && rect.bottom > 24) {
      el.classList.add("is-inview");
    }
  };

  if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          entry.target.classList.add("is-inview");
          observer.unobserve(entry.target);
        });
      },
      { threshold: 0.01, rootMargin: "0px 0px -6% 0px" }
    );
    items.forEach((el) => observer.observe(el));
  }

  const revealVisibleItems = () => items.forEach(revealIfVisible);
  revealVisibleItems();
  window.addEventListener("scroll", revealVisibleItems, { passive: true });
}

function driftOffset(min, max) {
  const angle = Math.random() * Math.PI * 2;
  const distance = min + Math.random() * (max - min);
  return {
    x: Math.round(Math.cos(angle) * distance),
    y: Math.round(Math.sin(angle) * distance),
  };
}

function initFloatHearts() {
  const layer = document.querySelector("[data-float-hearts]");
  if (!layer) return;

  layer.querySelectorAll(".float-heart").forEach((heart) => {
    const onEdge = Math.random() < 0.72;
    const left = onEdge
      ? (Math.random() < 0.5 ? 2 + Math.random() * 11 : 84 + Math.random() * 11)
      : 16 + Math.random() * 62;
    heart.style.left = `${left}%`;
    heart.style.top = `${7 + Math.random() * 80}%`;
    heart.style.setProperty("--rot", `${Math.round(Math.random() * 28 - 14)}deg`);
    const first = driftOffset(22, 34);
    const second = driftOffset(18, 30);
    heart.style.setProperty("--dx", `${first.x}px`);
    heart.style.setProperty("--dy", `${first.y}px`);
    heart.style.setProperty("--dx2", `${second.x}px`);
    heart.style.setProperty("--dy2", `${second.y}px`);
    heart.style.setProperty("--spin", `${Math.round(Math.random() * 14 - 7)}deg`);
    heart.style.animationDuration = `${9 + Math.random() * 4}s`;
    heart.style.animationDelay = `${-Math.random() * 8}s`;
  });
}

initTheme();
initNav();
initClickSparkles();
initFloatHearts();
renderOpener();
renderHero();
initAnnounce();
renderAbout();
renderMusic();
renderVideos();
renderShorts();
renderGallery();
renderUpdates();
renderSocials();
initSocialRail();
renderMailingList();
renderContact();
renderFooter();
initReveal();
