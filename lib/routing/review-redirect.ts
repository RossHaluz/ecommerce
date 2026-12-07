// The «write a review» dialog of the store's Google profile; the owner copied this link from Google.
export const GOOGLE_REVIEW_URL =
  "https://www.google.com/search?q=audiparts&oq=audiparts&gs_lcrp=EgZjaHJvbWUqBggAEEUYOzIGCAAQRRg7Mg8IARAuGAoYrwEYxwEYgAQyBwgCEAAYgAQyBggDEEUYPDIGCAQQRRg8MgYIBRBFGDwyBggGEEUYPDIGCAcQRRg80gEINDY1OGowajeoAgCwAgA&sourceid=chrome&source=chrome.ob&ie=UTF-8#lrd=0x47320786632e4335:0xe5ede7b1bbae0a9,3,,,,";

/**
 * The short address in the «thank you» SMS: Google's own link would split one SMS into six.
 * Temporary on purpose, so the target can change without browsers remembering the old one.
 */
export const reviewRedirect = (url: URL): string | null => (url.pathname.replace(/\/$/, "") === "/vidguk" ? GOOGLE_REVIEW_URL : null);
