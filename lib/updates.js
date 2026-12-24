const clean=s=>s.replace(/<[^>]+>/g,'').replace(/&amp;/g,'&').replace(/&#39;|&apos;/g,"'").replace(/&quot;/g,'"').trim()
async function page(url){
 const r=await fetch(url,{signal:AbortSignal.timeout(5500)})
 if(!r.ok)throw Error('Source unavailable')
 return r.text()
}
async function twitter(){
 const s=await page('https://syndication.twitter.com/srv/timeline-profile/screen-name/PrismaXai')
 const entries=JSON.parse(s.match(/<script[^>]+id="__NEXT_DATA__"[^>]*>(.*?)<\/script>/s)[1]).props.pageProps.timeline.entries
 return entries.map(e=>e.content?.tweet).filter(t=>t?.full_text&&/^\d+$/.test(t.id_str)&&t.user?.screen_name?.toLowerCase()==='prismaxai')
 .map(t=>({id:t.id_str,text:t.full_text,date_iso:new Date(t.created_at).toISOString(),date:new Date(t.created_at).toLocaleDateString('en-US'),likes:t.favorite_count,retweets:t.retweet_count,replies:t.reply_count,media:(t.extended_entities?.media||[]).filter(m=>m.type==='photo').map(m=>m.media_url_https),url:'https://x.com/PrismaXai/status/'+t.id_str})).sort((a,b)=>b.date_iso.localeCompare(a.date_iso)).slice(0,12)
}
async function blog(){
 const s=await page('https://www.prismax.ai/blog/')
 const posts=new Map()
 for(const [,slug,body] of s.matchAll(/<a [^>]*href="\/blog\/([a-z0-9-]+)"[^>]*>(.*?)<\/a>/gs)){
  const title=body.match(/<h3[^>]*>(.*?)<\/h3>/s)?.[1]
  const date=body.match(/class="card__date">([^<]+)/)?.[1]
  if(!title||!date)continue
  const img=body.match(/src="(media\/covers\/[^"]+)"/)?.[1]
  posts.set(slug,{date,text:clean(title)+' — '+clean(body.match(/class="card__excerpt">(.*?)<\/p>/s)?.[1]||''),url:'https://www.prismax.ai/blog/'+slug,media:img?['https://www.prismax.ai/blog/'+img]:[],source:'blog'})
 }
 return [...posts.values()].slice(0,12)
}
let cache,pending
module.exports=async function updates(){
 if(cache?.until>Date.now())return cache.data
 if(!pending)pending=Promise.all([twitter().catch(()=>[]),blog().catch(()=>[])]).then(([x,b])=>{
 const useX=x.length&&(!b.length||Date.parse(x[0].date_iso)>=Date.parse(b[0].date))
 const tweets=useX?x:b
 if(!tweets.length){if(cache)return {...cache.data,stale:true}; throw Error('Feed offline')}
 const data={ok:true,source:useX?'X':'PrismaX Blog',tweets,fetchedAt:new Date().toISOString()}
 cache={data,until:Date.now()+120000};return data
 }).finally(()=>pending=null)
 return pending
}
