// Only bundled avatars are accepted. Never turn arbitrary input into an image URL.
export const STAFF_AVATARS = Object.freeze(['h1','h2','h3','h4','h5','f1','f2','f3','f4','f5']);
export const DEFAULT_STAFF_AVATAR = 'h1';
export function isStaffAvatar(id) { return STAFF_AVATARS.includes(id); }
export function staffAvatarUrl(id) { return `/images/staff-avatars/${isStaffAvatar(id) ? id : DEFAULT_STAFF_AVATAR}.webp`; }
