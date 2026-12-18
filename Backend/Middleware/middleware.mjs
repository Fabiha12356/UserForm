const middleware1 = (req,res,next)=>{
 console.log("middle first")
 next()
}

export {middleware1}