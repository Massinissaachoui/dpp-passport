
function getByPath(body, path){
    return path.split(".").reduce((acc, current)=>{
        return acc?.[current];
    }, body)
}

export default getByPath