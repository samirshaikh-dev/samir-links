/**
 * Link normalization and visibility helpers.
 */

export function getVisibleItems(items = []) {
  return items.filter((item) => item && item.visible !== false);
}

export function isExternalUrl(url = "") {
  return url.startsWith("http://") || url.startsWith("https://");
}

export function getLinkProps(url = "") {
  if (isExternalUrl(url)) {
    return {
      href: url,
      target: "_blank",
      rel: "noopener noreferrer",
    };
  }
  return { href: url };
}
