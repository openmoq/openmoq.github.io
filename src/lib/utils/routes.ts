import { resolve } from "$app/paths";

export const internal = {
  index: `${resolve("/")}`,
  contact: `${resolve("/contact")}`,
};

export const external = {
  github: "https://github.com/openmoq",
  demos: "https://demos.openmoq.org/",
  moqx: "https://github.com/openmoq/moqx",
  join: "https://docs.google.com/forms/d/e/1FAIpQLScfrbs7p6QPfCLfchBkJw6IADUF7I_ud11jFyKONuNEKnTEjA/viewform?usp=send_form",
};

export const emails = {
  membership: "membership@openmoq.org",
  admin: "admin@openmoq.org",
  director: "director@openmoq.org",
};

export const indexSections = {
  why: "why",
  progress: "progress",
  technology: "technology",
  members: "members",
};

export const getInternalHref = (path: keyof typeof indexSections) => {
  return `${resolve("/")}#${indexSections[path]}`;
};
