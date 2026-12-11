// src/login/sendLink.js
// Emails the set / reset password link. Google adds a "Continue" button back to the site only for web addresses on
// its allowed list; if this address is not on it yet, the link is still sent, just without that button.
import { sendPasswordResetEmail } from "firebase/auth";

export async function sendPasswordLink(auth, email, url) {
  try {
    await sendPasswordResetEmail(auth, email, { url });
  } catch (e) {
    if (e && (e.code === "auth/unauthorized-continue-uri" || e.code === "auth/invalid-continue-uri")) { await sendPasswordResetEmail(auth, email); return; }
    throw e;
  }
}
