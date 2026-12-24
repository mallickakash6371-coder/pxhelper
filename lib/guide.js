const topics=require('./topics.json')
function terms(s){
 return s.toLowerCase().match(/[a-z0-9]+/g)?.filter(w=>w.length>2&&!/^(the|what|and|about|prismax|why|how|does|you|can|give|please|kya|hai|tell|explain|are|for|this|from|with|two|short|paragraphs)$/.test(w)).map(w=>w.replace(/s$/,''))||[]
}
module.exports=function guide(messages,feed){
 const q=messages.at(-1).content.toLowerCase()
 if(/latest|recent|news|update|tweet|announcement|\bx\b/.test(q)){
 if(!feed)return 'Updates are temporarily unavailable. [Check PrismaX on X](https://x.com/PrismaXai).'
 return '**'+feed.source+' · '+(feed.stale?'Saved':'Latest')+' updates**\n\n'+feed.tweets.slice(0,3).map(t=>'['+t.date+']('+t.url+') — '+t.text.slice(0,380)).join('\n\n')
 }
 const words=[...new Set(terms(q))]
 const rank=topics.map(([title,text])=>{
 const heading=terms(title),body=terms(text)
 let score=words.reduce((v,w)=>v+(heading.includes(w)?8:body.includes(w)?1:0),0)
 if(/role|discord|rank|level up/.test(q)&&title.includes('PROGRESSION'))score+=25
 if(/teleop|remote control/.test(q)&&title.includes('TELEOPERATIONS PLATFORM'))score+=22
 if(/what is prismax|prismax kya|^prismax\??$/.test(q)&&title.startsWith('WHAT IS'))score+=30
 return {score,title,text}
 }).sort((a,b)=>b.score-a.score)
 const best=rank.filter(x=>x.score>=2||x.score>0&&words.length===1).slice(0,2)
 if(!best.length)return '**PX Guide** · Ask about PrismaX, teleoperation, Discord roles, points or the latest updates. For open-ended AI chat, select a provider and enter your own key in Settings.'
 return '**PX Guide** · From the community knowledge base\n\n'+best.map(({title,text})=>'### '+title+'\n'+text.split('\n').slice(0,9).join('\n')).join('\n\n')+'\n\n[PrismaX website](https://www.prismax.ai/)'
}
