/**
 * Site-wide feature toggles. Flip one to `true` to bring the feature back;
 * nothing behind a toggle is deleted, only unmounted.
 */
export const FEATURES = {
  /**
   * Ether's Almanac: the /almanac route, its booklet card on the home page, and
   * its entry in the writings lists (home page and profile).
   */
  ETHERS_ALMANAC: true,
  /**
   * The Ether itself: the "Download Ether" button and the Almanac's "How to
   * Install" section, the `@me` button at the top of every page together with
   * the username selection and command bar behind it, the IDE pages (`/$...`,
   * `/@user/...`; a plain `/@user` profile stays), and the
   * follow/download/chat/PR/settings buttons on user profile pages.
   */
  ETHER: false,
  /**
   * The Physics Project: the /physics route, its booklet card on the home
   * page, and its entry in the writings lists (home page and profile).
   */
  PHYSICS: true,
};
