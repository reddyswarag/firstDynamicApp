// This function imports the data stored in '../data' folder as
// data.js which has a basic object for now which has basic info about me.

import {about_me} from '..data/data.js'

function fetchData(input){
    const {...params} = input
    let filteredData = []
    params.foreach((curr)=>{
        filteredData.push(about_me[curr])
    })
    return filteredData
}

export{fetchData}