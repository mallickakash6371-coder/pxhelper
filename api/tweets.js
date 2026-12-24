const updates=require('../lib/updates')
module.exports=async(req,res)=>{
 if(req.method!=='GET')return res.status(405).json({ok:false})
 try{
 const data=await updates()
 res.setHeader('Cache-Control','public, max-age=30, s-maxage=120, stale-while-revalidate=300')
 res.json(data)
 }catch{res.status(503).json({ok:false,tweets:[]})}
}
