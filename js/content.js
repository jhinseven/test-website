/**
 * ===== SITE CONTENT (edit this file most often) =====
 * Frequently changed text, images, and links live here so you do not
 * have to hunt through HTML/CSS. Search this file for EDIT THIS.
 *
 * Look / colors / fonts / titles: css/theme.css
 */

export const siteContent = {
  // ===== EDIT THIS: SITE NAME / SEO =====
  siteName: "Nini Uppuluri",
  seoDescription:
    "Official website of Nini Uppuluri — a 15-year-old pop artist.",

  // ===== EDIT THIS: GREETING CARD =====
  // First-visit card. Set enabled to false to hide it for now.
  announce: {
    enabled: false,
    title: "Out now!",
    cta: "Click here to listen",
    artwork: "public/images/nini-hero.jpg",
    artworkAlt: "Believe — Nini Uppuluri",
    href: "https://open.spotify.com/track/5A0UBbieQXwtmkOyFzHhjv?si=0b4bbca4e44f44f6",
  },

  hero: {
    // ===== EDIT THIS: HERO TITLE & TAGLINE =====
    title: "Nini\nUppuluri",
    tagline: "SINGER · SONGWRITER · POP ARTIST",
    // ===== EDIT THIS: PRE-ADD LINKS =====
    // Shown under the cover. Paste the iTunes and Apple Music links below.
    // Leave a link as the placeholder to keep that icon from opening a page.
    promo: {
      label: "Pre-add now",
      itunes: "https://geo.music.apple.com/us/album/_/6848732744?app=itunes&at=1000lHKX&ct=linktree_http&i=6848732745&itscg=30200&itsct=lt_m&ls=1&mt=1",
      appleMusic: "https://geo.music.apple.com/us/album/_/6848732744?app=music&at=1000lHKX&ct=linktree_http&i=6848732745&itscg=30200&itsct=lt_m&ls=1&mt=1",
    },
    // ===== EDIT THIS: NINI HERO IMAGE =====
    // Replace the placeholder below with the final image path, e.g. "/public/images/nini-hero.jpg"
    image: "public/images/still-go-cover.jpg",
    imageAlt: "Still Go — Nini Uppuluri",
    primaryCta: {
      label: "Listen Now",
      href: "#music",
    },
    secondaryCta: {
      label: "Watch",
      href: "#videos",
    },
  },

  // ===== EDIT THIS: ABOUT =====
  // `preview` is what visitors see first. Read more swaps it for `paragraphs`.
  about: {
    eyebrow: "About",
    title: "Hey, I'm Nini",
    preview: [
      "I'm a 15-year-old pop artist graduated from 12th grade, writing songs inspired by my life and the people around me. My love for music really grew during the 2021 lockdown, when my parents heard me singing Taylor Swift's \"Blank Space\" and encouraged me to keep going. Since then, I've been writing, singing, and releasing my own music. ✨️",
    ],
    paragraphs: [
      "I'm a 15-year-old pop artist graduated from 12th grade. I write songs inspired by my own experiences and stories from the people around me.",
      "I've been humming songs since I was 2, but my love for music really grew during the 2021 lockdown. It started when my parents heard me singing Taylor Swift's \"Blank Space\" and encouraged me to keep going—which I was really excited about! From there, I sang karaoke to artists like Taylor Swift, Olivia Rodrigo, Katy Perry, Billy Joel, and Sammy Davis Jr.",
      "Eventually, I started writing my own songs too. My first song, \"Lil Brother,\" was inspired by my sweet and caring little brother, and I also have a sweet little sister who means so much to me. 😊",
      "Since then, I've kept writing, singing, and releasing music. I'm so grateful to God, my family, friends, my team, and everyone supporting me along the way. ✨️",
      "You can follow my journey through the socials linked here. Thank you for supporting my music! 😊",
    ],
    signOff: "xoxo,\nNini Uppuluri :)",
    readMoreLabel: "Read more",
    readLessLabel: "Show less",
    // ===== EDIT THIS: ABOUT IMAGE =====
    // Put the photo in public/images/ and use a path like "public/images/nini-about.jpg"
    image: "public/images/gallery4.jpg",
    imageAlt: "Nini Uppuluri",
    // ===== EDIT THIS: ABOUT LINKTREE =====
    // Cute button under the About copy. Leave the href as a placeholder to hide it.
    linktree: {
      label: "My Linktree",
      href: "https://linktr.ee/niniuppuluri",
    },
  },

  // ===== EDIT THIS: FEATURED MUSIC =====
  // Featured is the large player. The next 3 tracks show under it.
  // Anything after that is behind "Show more music". Add as many as you like.
  // Use a Spotify track or album URL (or an embed URL).
  // Example: "https://open.spotify.com/embed/track/REPLACE_WITH_TRACK_ID"
  music: {
    sectionTitle: "Music",
    viewAllLabel: "View All Music",
    showMoreLabel: "Show more music",
    showLessLabel: "Show less",
    viewAllHref: "https://open.spotify.com/artist/13XNrE7VNUoipQC30YNyHA",
    featured: {
      title: "Receipts",
      artist: "Nini Uppuluri",
      artwork: "public/images/nini-hero.jpg",
      spotifyUrl: "https://open.spotify.com/track/5pTY0qsWGGqnAz2skkk8kQ?si=de257f8dedf14652",
    },
    tracks: [
      {
        title: "Pretty Wings",
        artist: "Nini Uppuluri",
        artwork: "public/images/nini-hero.jpg",
        spotifyUrl: "https://open.spotify.com/embed/track/5tR2w78xV17M5q1nea5zyw?utm_source=generator&si=73933ea599ab4951",
      },
      {
        title: "We Own The Now",
        artist: "Nini Uppuluri",
        artwork: "[REPLACE_WITH_SONG_1_COVER]",
        spotifyUrl: "https://open.spotify.com/embed/track/3InLlBSBpWbykDKBW2HCWd?utm_source=generator&si=e96fb843f66b42e7",
      },
      {
        title: "Cold Shoulder",
        artist: "Nini Uppuluri",
        artwork: "[REPLACE_WITH_SONG_2_COVER]",
        spotifyUrl: "https://open.spotify.com/embed/track/1FCmPinglbrh7z1r6R6J6p?utm_source=generator&si=b2ed4185e5164f52",
      },
      {
        title: "They Notice",
        artist: "Nini Uppuluri",
        artwork: "[REPLACE_WITH_SONG_3_COVER]",
        spotifyUrl: "https://open.spotify.com/embed/track/4yLj6KfVJdlEt7YnMAjEok?utm_source=generator&si=6f6222cdc359471d",
      },
      {
        title: "Fire",
        artist: "Nini Uppuluri",
        artwork: "[REPLACE_WITH_SONG_4_COVER]",
        spotifyUrl: "https://open.spotify.com/embed/track/5m7LOMwQLEmAQEK0ztiIxr?utm_source=generator&si=43adffd7ea9f4ae1",
      },
      {
        title: "One Last Miracle",
        artist: "Nini Uppuluri",
        artwork: "[REPLACE_WITH_SONG_5_COVER]",
        spotifyUrl: "https://open.spotify.com/embed/track/6bNbLCkB4dxrMmadu2T6K8?utm_source=generator&si=62a70215ef0847dd",
      },
      {
        title: "Lil Brother",
        artist: "Nini Uppuluri",
        artwork: "[REPLACE_WITH_SONG_6_COVER]",
        spotifyUrl: "https://open.spotify.com/embed/track/3X5NHem9EwAuGYli6JV4uj?utm_source=generator&si=9a334b1cc9174045",
      },
    ],
  },

  // ===== EDIT THIS: FEATURED VIDEO =====
  // Featured is the large video. The next 3 show under it.
  // Anything after that is behind "Show more videos". Add as many as you like.
  // Paste a normal YouTube watch URL or an embed URL.
  // Example: "https://www.youtube.com/watch?v=REPLACE_WITH_VIDEO_ID"
  videos: {
    // The video above the hero. Set to true to show it again.
    showOpener: false,
    sectionTitle: "Videos",
    viewAllLabel: "View All Videos",
    showMoreLabel: "Show more videos",
    showLessLabel: "Show less",
    viewAllHref: "https://www.youtube.com/channel/UC96TGOrWeIWxr6noks2ipzw",
    featured: {
      title: "Receipts",
      caption: "Official music video",
      thumbnail: "[REPLACE_WITH_FEATURED_VIDEO_THUMBNAIL]",
      videoUrl: "https://www.youtube.com/watch?v=JmMHbccwM2c",
    },
    // ===== EDIT THIS: EARLY VIDEOS =====
    // Shown under Videos, above Shorts. Change the label, titles, and links here.
    early: {
      title: "Early days",
      items: [
        {
          title: "ME! - Cover",
          caption: "Cover",
          thumbnail: "[REPLACE_WITH_FEATURED_VIDEO_THUMBNAIL]",
          videoUrl: "https://www.youtube.com/watch?v=ZFEuTi6P7zA",
        },
        {
          title: "Lil Brother - BTS",
          caption: "Behind the scenes",
          thumbnail: "[REPLACE_WITH_FEATURED_VIDEO_THUMBNAIL]",
          videoUrl: "https://www.youtube.com/watch?v=hMwsrJG0NMQ",
        },
      ],
    },
    items: [
      {
        title: "Still Go",
        caption: "Official music video",
        thumbnail: "[REPLACE_WITH_FEATURED_VIDEO_THUMBNAIL]",
        videoUrl: "https://youtu.be/ztMwuX9RJa8",
        // Not released yet. Set hidden to false to show this video again.
        hidden: true,
      },
      {
        title: "BELIEVE",
        caption: "Official music video",
        thumbnail: "[REPLACE_WITH_FEATURED_VIDEO_THUMBNAIL]",
        videoUrl: "https://youtu.be/OlZKXgMkmkg?list=RDOlZKXgMkmkg&t=35",
      },
      {
        title: "Pretty Wings",
        caption: "Official music video",
        thumbnail: "[REPLACE_WITH_VIDEO_1_THUMBNAIL]",
        videoUrl: "https://youtu.be/NkEAQphst-8",
      },
      {
        title: "We Own The Now",
        caption: "Official music video",
        thumbnail: "[REPLACE_WITH_VIDEO_1_THUMBNAIL]",
        videoUrl: "https://youtu.be/ZP1JqQbBE6A?si=TaWHRgxFxIcrLQ0_",
      },
      {
        title: "Cold Shoulder",
        caption: "Official music video",
        thumbnail: "[REPLACE_WITH_VIDEO_2_THUMBNAIL]",
        videoUrl: "https://youtu.be/1M5imeOmP1k?si=tHbuukg8Jk2jAgJl",
      },
      {
        title: "My First Song Ever - Lil Brother",
        caption: "Original song",
        thumbnail: "public/images/LilBrother-tn.png",
        videoUrl: "https://youtu.be/RQqht7-ibeU",
      },
      {
        title: "FIRE",
        caption: "Lyrical video",
        thumbnail: "[REPLACE_WITH_VIDEO_3_THUMBNAIL]",
        videoUrl: "https://youtu.be/WVzt8ixlOKQ?si=cunh934RMNqpk_P8",
      },
      {
        title: "All That I Wanna Be",
        caption: "Lyrical video",
        thumbnail: "[REPLACE_WITH_VIDEO_4_THUMBNAIL]",
        videoUrl: "https://youtu.be/mCQAPQ4ctuI?si=5Kq2r_-xP7U5Kd3v",
      },
      {
        title: "Shame",
        caption: "Lyrical video",
        thumbnail: "[REPLACE_WITH_VIDEO_5_THUMBNAIL]",
        videoUrl: "https://youtu.be/GJsROw--osA?si=6HcVG3mtMzef9ZVV",
      },
      {
        title: "If You Only Knew Me",
        caption: "Official music video",
        thumbnail: "[REPLACE_WITH_VIDEO_6_THUMBNAIL]",
        videoUrl: "https://youtu.be/bY1rV_ViHiQ?si=Mo4WUwSbWSmS5_NB",
      },
    ],
  },

  // ===== EDIT THIS: SHORTS =====
  // Shown under Featured Video. Newest first. The row shows at most 4.
  // Paste YouTube Shorts URLs only. Title and thumbnail come from YouTube.
  // Leave the list empty to hide the Shorts row.
  shorts: {
    sectionTitle: "Shorts",
    viewAllLabel: "Watch more Shorts",
    viewAllHref: "https://www.youtube.com/channel/UC96TGOrWeIWxr6noks2ipzw/shorts",
    items: [
      "https://youtube.com/shorts/CjnJOz9v1K0",
      "https://youtube.com/shorts/U3DFTFpwLuk",
      "https://youtube.com/shorts/iCVB6e54paw",
      "https://youtube.com/shorts/WkPDtXOHCXY",
    ],
  },

  // ===== EDIT THIS: GALLERY =====
  // Shown after Videos. Add photos in public/images/ and list them here.
  // Mobile shows 1 at a time. Desktop shows 3, then the next 3, looping.
  gallery: {
    eyebrow: "Photos",
    sectionTitle: "Gallery",
    showAllLabel: "Show all",
    overlayTitle: "All photos",
    closeLabel: "Close",
    prevLabel: "Previous photos",
    nextLabel: "Next photos",
    items: [
      // tiles in the grid and the full picture only when zoomed.
      { src: "public/images/gallery21.jpg", alt: "Nini Uppuluri" },
      { src: "public/images/gallery22.jpg", alt: "Nini Uppuluri" },
      { src: "public/images/gallery23.jpg", alt: "Nini Uppuluri" },
      { src: "public/images/gallery24.jpg", alt: "Nini Uppuluri" },
      { src: "public/images/gallery25.jpg", alt: "Nini Uppuluri" },
      { src: "public/images/gallery26.jpg", alt: "Nini Uppuluri" },
      { src: "public/images/gallery27.jpg", alt: "Nini Uppuluri" },
      { src: "public/images/gallery28.jpg", alt: "Nini Uppuluri" },
      { src: "public/images/gallery17.jpg", alt: "Nini Uppuluri" },
      { src: "public/images/gallery18.jpg", alt: "Nini Uppuluri" },
      { src: "public/images/gallery19.jpg", alt: "Nini Uppuluri" },
      { src: "public/images/gallery20.jpg", alt: "Nini Uppuluri" },
      { src: "public/images/gallery2.jpg", alt: "Nini Uppuluri" },
      { src: "public/images/gallery8.jpg", alt: "Nini Uppuluri" },
      { src: "public/images/gallery5.jpg", alt: "Nini Uppuluri" },
      { src: "public/images/gallery6.jpg", alt: "Nini Uppuluri" },
      { src: "public/images/gallery7.jpg", alt: "Nini Uppuluri" },
      { src: "public/images/gallery4.jpg", alt: "Nini Uppuluri" },
      { src: "public/images/gallery9.jpg", alt: "Nini Uppuluri" },
      { src: "public/images/gallery10.jpg", alt: "Nini Uppuluri" },
      { src: "public/images/gallery11.jpg", alt: "Nini Uppuluri" },
      { src: "public/images/gallery15.jpg", alt: "Nini Uppuluri" },
      { src: "public/images/gallery13.jpg", alt: "Nini Uppuluri" },
      { src: "public/images/gallery14.jpg", alt: "Nini Uppuluri" },
      { src: "public/images/gallery12.jpg", alt: "Nini Uppuluri" },
      { src: "public/images/gallery16.jpg", alt: "Nini Uppuluri" },
    ],
  },

  // ===== EDIT THIS: LATEST UPDATES =====
  // Newest first. Keep it to 3 cards — the section shows at most 3.
  // Delete an item to show fewer. Delete all of them to hide the section.
  // date: any text you like, e.g. "March 2026". link is optional.
  updates: {
    eyebrow: "News",
    sectionTitle: "Latest Updates",
    items: [
      {
        date: "August 2026",
        title: "Join my Discord server!",
        text: "Come hang out for new songs, friendly chats, and access to exclusive song snippets!",
        linkLabel: "Click here to join!",
        linkHref: "https://discord.gg/ezebgj4hq",
      },
    ],
  },

  // ===== EDIT THIS: SOCIALS =====
  // Icons sit in the right-side rail (and the footer). URLs come from `links`
  // at the bottom of this file. A platform with a placeholder URL is skipped.
  socials: {
    // ===== EDIT THIS: BUSINESS EMAIL =====
    // Shown on the contact section for business enquiries.
    // Leave the placeholder to hide the email line there.
    businessEmailLabel: "Business Enquiries",
    businessEmail: "",
  },

  // ===== EDIT THIS: MAILING LIST (MAILCHIMP) =====
  // Set hidden to false to show this section and the Subscribe nav button.
  // How to get the two values below:
  //   Mailchimp > Audience > Signup forms > Embedded form
  //   1. formAction  = the <form action="..."> URL in the generated code
  //   2. honeypotName = the name of the hidden input near the end of that
  //      code, which looks like b_1a2b3c..._4d5e6f. It blocks spam bots.
  // Both are public form values, not secrets, so they belong here.
  // Until formAction is filled in, the form shows a short "not connected" note.
  mailingList: {
    hidden: false,
    eyebrow: "Newsletter",
    title: "Mailing List",
    text: "Be first to hear about new songs, videos, and other stuff!",
    emailLabel: "Email address",
    emailPlaceholder: "you@example.com",
    buttonLabel: "Subscribe",
    successMessage: "You're in! 🎉",
    formAction: "https://niniuppuluri.us1.list-manage.com/subscribe/post?u=3c2b6f7cbfa3b7b60d2444c7a&amp;id=8c5860617b&amp;f_id=00b6c4e4f0",
    honeypotName: "b_39fa9ff5f54c3443ce7cbbe4e_7273754a1b",
  },

  // ===== EDIT THIS: CONTACT FORM =====
  // The form needs a form service to receive the messages, because this
  // site has no server of its own. Formspree is the easiest one:
  //   formspree.io > New form > copy the URL that looks like
  //   https://formspree.io/f/abcdwxyz  and paste it into formEndpoint below.
  // That URL is public by design, so it is safe here.
  // Until it is filled in, the form is disabled and the email below is shown
  // instead. The email address itself is edited once, in `socials` above.
  contact: {
    eyebrow: "Business Enquiries",
    title: "Contact",
    text: "For collaborations and other business enquiries only.",
    nameLabel: "Your name",
    namePlaceholder: "First and last name",
    emailLabel: "Your email",
    emailPlaceholder: "you@example.com",
    messageLabel: "Enquiry",
    messagePlaceholder: "Tell us about your enquiry…",
    buttonLabel: "Send enquiry",
    sendingMessage: "Sending…",
    successMessage: "Thanks — your enquiry is on its way.",
    errorMessage: "Something went wrong. Please try again, or use the email below.",
    directEmailLabel: "Or email directly:",
    formEndpoint: "https://formspree.io/f/xgawjlpn",
  },

  // ===== EDIT THIS: FOOTER =====
  // The year is filled in automatically. Social buttons reuse the `links`
  // object at the bottom of this file — a platform with a placeholder URL
  // is skipped, so nothing in the footer links nowhere.
  footer: {
    name: "xoxo,\nNini Uppuluri :)",
    copyright: "All rights reserved.",
    backToTop: "Back to top",
    // Optional extra links (privacy, credits, etc.). Leave empty to hide.
    extraLinks: [],
  },
};

/**
 * ===== EDIT THIS: EXTERNAL LINKS =====
 * Keep social and shop URLs here.
 */
export const links = {
  discord: "https://discord.gg/ezebgj4hq",
  tiktok: "https://www.tiktok.com/@niniuppuluri",
  youtube: "https://www.youtube.com/channel/UC96TGOrWeIWxr6noks2ipzw",
  spotify: "https://open.spotify.com/artist/13XNrE7VNUoipQC30YNyHA",
  // The Shop button stays hidden until this is a real URL.
  shop: "[REPLACE_WITH_SHOP_URL]",
};
