function fetchData(input){
    const {...params} = input
    let filteredData = []
    params.foreach((curr)=>{
        filteredData.push(input[curr])
    })
    return filteredData
}