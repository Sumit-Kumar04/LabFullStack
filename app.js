const http=require("http")
const fs=require("fs")
const os=require("os")
const url=require("url")

const port=3000
const log="visitors.log"
const backup="backup.log"

const server=http.createServer((req,res)=>{

  const p=url.parse(req.url,true)
  const path=p.pathname

  if(req.method=="GET" && path=="/updateUser"){

    let t=new Date().toISOString()

        fs.appendFile(log,"Visited at "+t+"\n",(err)=>{
        if(err){
            return res.end("error")
        }
        res.end("done")
        })
  }

  else if(req.method=="GET" && path=="/saveLog"){

    fs.readFile(log,"utf8",(err,data)=>{
      if(err){
        return res.end("read error")
      }
      res.end(data)
    })
  }

  else if(req.method=="POST" && path=="/backup"){

     fs.copyFile(log,backup,(err)=>{
      if(err){
        
        return res.end("fail")
      }
      res.end("ok backup")
    })
  }

  else if(req.method=="GET" && path=="/clearLog"){

    fs.writeFile(log,"",(err)=>{
      if(err){
      
        return res.end("not cleared")
      }
      res.end("cleared")
    })
  }

  else if(req.method=="GET" && path=="/serverInfo"){

    let info={
      host:os.hostname(),
      os:os.platform(),
      total:os.totalmem(),
      free:os.freemem(),
    }
    res.end(JSON.stringify(info))
   
  }

  else{
    res.end("no route")
  }

})

server.listen(port,()=>{
 console.log("running on "+port)
})