/**
 * Settings for the open-source page. Repository data (descriptions, stars,
 * languages…) comes live from GitHub; this file only decides what to
 * highlight and what to leave out.
 */
export const openSource = {
  /** GitHub account whose public repositories are listed. */
  username: "yigit433",
  /** Repository names shown as large cards at the top, in this order. */
  featured: ["kommando", "tauri-update-server", "modus", "youtube-go"],
  /** Repository names never shown (forks are always skipped). */
  hidden: ["yigit433"],
};

export type OpenSourceConfig = typeof openSource;
