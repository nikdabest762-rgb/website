// Live Google reviews for the homepage review cards.
// Optional. Set GOOGLE_PLACES_API_KEY and GOOGLE_PLACE_ID in Netlify
// (Project configuration > Environment variables). Until both are set,
// this returns { configured: false } and the review cards stay hidden.
export default async () => {
  const key = process.env.GOOGLE_PLACES_API_KEY;
  const id = process.env.GOOGLE_PLACE_ID;
  const headers = { 'content-type': 'application/json', 'cache-control': 'public, max-age=900' };
  if (!key || !id) return new Response(JSON.stringify({ configured: false }), { headers });
  try {
    const r = await fetch('https://places.googleapis.com/v1/places/' + encodeURIComponent(id), {
      headers: { 'X-Goog-Api-Key': key, 'X-Goog-FieldMask': 'rating,userRatingCount,reviews' }
    });
    if (!r.ok) return new Response(JSON.stringify({ configured: true, error: r.status }), { status: 502, headers });
    const p = await r.json();
    const reviews = (p.reviews || []).slice(0, 3).map((v) => ({
      text: (v.text && v.text.text) || (v.originalText && v.originalText.text) || '',
      author: (v.authorAttribution && v.authorAttribution.displayName) || 'Google user',
      rating: v.rating || 0,
      when: v.relativePublishTimeDescription || ''
    }));
    return new Response(JSON.stringify({ configured: true, rating: p.rating, count: p.userRatingCount, reviews }), { headers });
  } catch (e) {
    return new Response(JSON.stringify({ configured: true, error: 'fetch_failed' }), { status: 502, headers });
  }
};
