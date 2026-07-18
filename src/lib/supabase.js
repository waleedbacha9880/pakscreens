export const SUPABASE_URL = "https://xlalpuibvjmrwwjpijvs.supabase.co";
export const SUPABASE_ANON_KEY = "sb_publishable_Ui08TVZ5l32Djv2hR3QKOQ_RJ6e397F";

export async function fetchListings() {
  const res = await fetch(
    `${SUPABASE_URL}/rest/v1/listings?select=*&order=created_at.desc`,
    { headers: { apikey: SUPABASE_ANON_KEY, Authorization: `Bearer ${SUPABASE_ANON_KEY}` } }
  );
  if (!res.ok) throw new Error("Could not load listings from the database.");
  return res.json();
}

export async function uploadPhoto(file) {
  const ext = (file.name.split(".").pop() || "jpg").toLowerCase();
  const path = `${crypto.randomUUID()}.${ext}`;
  const res = await fetch(`${SUPABASE_URL}/storage/v1/object/listing-photos/${path}`, {
    method: "POST",
    headers: {
      apikey: SUPABASE_ANON_KEY,
      Authorization: `Bearer ${SUPABASE_ANON_KEY}`,
      "Content-Type": file.type || "image/jpeg",
    },
    body: file,
  });
  if (!res.ok) throw new Error("Photo upload failed. Check your storage bucket setup.");
  return `${SUPABASE_URL}/storage/v1/object/public/listing-photos/${path}`;
}

export async function insertListing(payload) {
  const res = await fetch(`${SUPABASE_URL}/rest/v1/listings`, {
    method: "POST",
    headers: {
      apikey: SUPABASE_ANON_KEY,
      Authorization: `Bearer ${SUPABASE_ANON_KEY}`,
      "Content-Type": "application/json",
      Prefer: "return=representation",
    },
    body: JSON.stringify(payload),
  });
  if (!res.ok) throw new Error("Could not save your listing. Check your table setup.");
  return res.json();
}
