// data.js — Firestore data layer, scoped per logged-in user.
// Depends on `db` (Firestore instance) from js/firebase-config.js.
// Structure: users/{uid}  (profile fields: name, email, location, memberSince, monthlyGoal)
//            users/{uid}/entries/{entryId}  (one doc per logged entry)

function entriesRef(uid) {
  return db.collection("users").doc(uid).collection("entries");
}

function userDocRef(uid) {
  return db.collection("users").doc(uid);
}

// Returns a Promise resolving to an array of entries for this user.
async function getAllEntries(uid) {
  const snap = await entriesRef(uid).get();
  return snap.docs.map(doc => ({ id: doc.id, ...doc.data() }));
}

// Saves one new entry for this user. Returns a Promise.
async function saveEntry(uid, entry) {
  return entriesRef(uid).add(entry);
}

// Returns a Promise resolving to the user's profile fields (name, email,
// location, memberSince, monthlyGoal). Returns {} if nothing saved yet.
async function getUserProfile(uid) {
  const doc = await userDocRef(uid).get();
  return doc.exists ? doc.data() : {};
}

// Merges the given fields into the user's profile doc. Returns a Promise.
async function saveUserProfile(uid, fields) {
  return userDocRef(uid).set(fields, { merge: true });
}

// Deletes every entry plus the profile doc for this user. Returns a Promise.
async function deleteAllUserData(uid) {
  const snap = await entriesRef(uid).get();
  const batch = db.batch();
  snap.docs.forEach(doc => batch.delete(doc.ref));
  batch.delete(userDocRef(uid));
  return batch.commit();
}