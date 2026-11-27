/**
 * Pioneer Radio / SomaFM secure audio relay (optional trial).
 * Free to deploy to your own Cloudflare Workers account subject to Cloudflare limits and upstream permissions.
 * IMPORTANT: only the fixed public streams below are allowed. Never accept arbitrary target URLs.
 * Upstream availability, permission, and playback on OTTOCAST are not guaranteed.
 */
const CHANNELS = Object.freeze({
  '7soul': 'https://ice2.somafm.com/7soul-128-mp3',
  'beatblender': 'https://ice2.somafm.com/beatblender-128-mp3',
  'secretagent': 'https://ice2.somafm.com/secretagent-128-mp3',
  'groovesalad': 'https://ice2.somafm.com/groovesalad-128-mp3',
  'dronezone': 'https://ice2.somafm.com/dronezone-128-mp3'
});
const COMMON = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Methods': 'GET, HEAD, OPTIONS',
  'Access-Control-Allow-Headers': 'Range',
  'Access-Control-Expose-Headers': 'Content-Length, Content-Range, Accept-Ranges, Content-Type',
  'Cache-Control': 'no-store',
  'X-Content-Type-Options': 'nosniff'
};
function json(body, status=200){return new Response(JSON.stringify(body), {status,headers:{...COMMON,'Content-Type':'application/json; charset=utf-8'}})}
export default {
  async fetch(request) {
    const url = new URL(request.url);
    if (request.method === 'OPTIONS') return new Response(null, { status:204, headers:COMMON });
    if (url.pathname === '/health' && request.method === 'GET')
      return json({service:'pioneer-radio-somafm-relay',version:'2.6',status:'ready',notes:'This checks Worker only, not upstream playback'});
    const match = url.pathname.match(/^\/radio\/([a-z0-9-]+)$/);
    if (!match || !Object.prototype.hasOwnProperty.call(CHANNELS,match[1])) return json({error:'unknown channel'},404);
    if (request.method !== 'GET' && request.method !== 'HEAD') return json({error:'method not allowed'},405);
    const headers = new Headers({
      'Accept':'audio/mpeg, audio/*;q=0.9, */*;q=0.8',
      'Icy-MetaData':'0'
    });
    const range = request.headers.get('Range');
    if (range && /^bytes=\d+-\d*$/.test(range)) headers.set('Range',range);
    let upstream;
    try {
      upstream = await fetch(CHANNELS[match[1]], {
        method:request.method, headers, redirect:'follow', cache:'no-store'
      });
    } catch(e) { return json({error:'upstream connection failed'},502); }
    if (!upstream.ok) return json({error:'upstream returned HTTP '+upstream.status},502);
    const responseHeaders = new Headers(COMMON);
    responseHeaders.set('Content-Type','audio/mpeg');
    responseHeaders.set('Content-Disposition','inline');
    for(const name of ['Content-Range','Accept-Ranges','Content-Length']){
      const value=upstream.headers.get(name); if(value)responseHeaders.set(name,value);
    }
    // Streams incrementally. Do not buffer the radio stream into memory.
    return new Response(request.method==='HEAD'?null:upstream.body,{status:upstream.status,headers:responseHeaders});
  }
};
