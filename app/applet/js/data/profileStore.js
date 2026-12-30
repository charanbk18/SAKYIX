/** Saves the edited name and photo in this browser and applies them to the current user. */
import { currentUser } from './mockData.js';
import { escapeHtml } from '../utils/escapeHtml.js';

const KEY = 'sakyix-profile';
let saved = { name: currentUser.name, photo: '' };

function apply() {
  const initials = saved.name.split(/\s+/).map(w => w[0]).join('').slice(0, 2).toUpperCase();
  currentUser.name = escapeHtml(saved.name);
  currentUser.avatarText = saved.photo.startsWith('data:image/jpeg;base64,')
    ? `<img class="avatar-photo" src="${escapeHtml(saved.photo)}" alt="">` : escapeHtml(initials);
}

try { Object.assign(saved, JSON.parse(localStorage.getItem(KEY)) || {}); } catch (e) { /* storage unavailable */ }
apply();

export const getProfile = () => ({ ...saved });

export function saveProfile(changes) {
  Object.assign(saved, changes);
  apply();
  window.dispatchEvent(new Event('profile-updated'));
  try { localStorage.setItem(KEY, JSON.stringify(saved)); return true; } catch (e) { return false; }
}

/** Crops a chosen picture to a small square so it fits in browser storage. */
export async function readPhoto(file) {
  const img = await createImageBitmap(file);
  const side = Math.min(img.width, img.height);
  const canvas = document.createElement('canvas');
  canvas.width = canvas.height = 256;
  canvas.getContext('2d').drawImage(img, (img.width - side) / 2, (img.height - side) / 2, side, side, 0, 0, 256, 256);
  return canvas.toDataURL('image/jpeg', 0.85);
}
