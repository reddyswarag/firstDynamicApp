import https from 'node:https'
import {fetchData} from './utils/fetchData.js'
import {jsonResponse} from './utils/jsonResponse.js'

const PORT = process.env.PORT

const server = https.createServer((req,res)=>{
    const urlObj = new URL(req.url, `https://${req.headers.host}`)
    if(urlObj.pathname != '/api'){
        jsonResponse(res, 404, 'incorrect endpoint :(')
    }
    if(req.url.startsWith('/api/details') && req.method ==='GET'){
        const queryObj = Object.fromEntries(urlObj.searchParams)
        const result = fetchData(queryObj)
        if(result){
            jsonResponse(res, 200, result)
        }else{
            jsonResponse(res, 404, 'requested resource not found!')
        }
    }else{
        jsonResponse(res, 404, 'incorrect API method used XC')
    }
    

})
