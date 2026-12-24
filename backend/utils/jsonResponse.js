function jsonResponse(res, statusCode, data){
    res.setHeaders('Content-Type','application/json')
    res.setHeaders('Access-Control-Allow-Origin', '*')
    res.setHeaders('Access-Control-Allow-Methods', 'GET')
    res.statusCode= statusCode
    res.end(JSON.stringify(data))
}

export {jsonResponse}