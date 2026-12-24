// This function imports the data stored in '../data' folder as
// data.js which has a basic object for now which has basic info about me.

import {about_me} from '../data/data.js'

export const fetchData= (paramObj) =>{
    const result = []
    const {query1, query2, query3, query4, query5,query6,query7} = paramObj
    if(query1){
        result.push(about_me[query1])
    }
    if(query2){
        result.push(about_me[query2])
    }
    if(query3){
        result.push(about_me[query3])
    }
    if(query4){
        result.push(about_me[query4])
    }
    if(query5){
        result.push(about_me[query5])
    }
    if(query6){
        result.push(about_me[query6])
    }
    if(query7){
        result.push(about_me[query7])
    }
    return result 
}
