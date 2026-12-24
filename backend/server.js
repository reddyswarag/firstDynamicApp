// API description:
//  7 query options:
// query = "" & query = "" : ex- queryi(1-7) = "name"or "education" or "interests" or "strengths" or "strengths" or "weaknesses" or "skills" or"goal"

import http from 'node:http'
import {fetchData} from './utils/fetchData.js'
import {jsonResponse} from './utils/jsonResponse.js'


//port changed due to the env port that needs to be assigned by render
const PORT = process.env.PORT

const server = http.createServer(async (req,res)=>{
    console.log(req.url)
    const urlObj = await new URL(req.url, `http://${req.headers.host}`)
    const paramObj =await Object.fromEntries(urlObj.searchParams)

    if(urlObj.pathname === '/api'){
        const result = await fetchData(paramObj)
        console.log(urlObj.pathname)
        console.log(paramObj)
        jsonResponse(res, 200, result)
    }else{
        jsonResponse(res, 404, "From Swarag Reddy: Youve reached the server, endpoints are mentioned in the git repo firstDynamicApp/backend/server.js file")
    }
    
})

server.listen(PORT)
