import { WORK } from "../data/work";

export function groupWork(items) {
  const groups = {};
  items.forEach((item) => {
    const client = item[1].split(" · ")[0];
    (groups[client] = groups[client] || []).push(item);
  });
  return Object.values(groups);
}

export function caseSlug(client) {
  return client
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

export function workForClient(client) {
  return WORK.filter(([, title]) => title.split(" · ")[0] === client);
}

export function normalizePath(pathname) {
  if (!pathname || pathname === "/") return "/";
  return pathname.replace(/\/+$/, "") || "/";
}

export function navigate(to) {
  const next = normalizePath(to);
  if (normalizePath(window.location.pathname) === next && !to.includes("#")) {
    window.scrollTo({ top: 0, behavior: "smooth" });
    return;
  }
  window.history.pushState({}, "", to);
  window.dispatchEvent(new PopStateEvent("popstate"));
}

export function isNavActive(path, href) {
  if (href === "/services") return path === "/services" || path.startsWith("/services/");
  if (href === "/case-studies") {
    return path === "/case-studies" || path.startsWith("/case-studies/");
  }
  return path === href;
}
