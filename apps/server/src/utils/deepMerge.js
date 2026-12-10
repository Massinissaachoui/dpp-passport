
export default function deepMerge(source, target){

    
    const keys = Object.keys(source);

    keys.forEach(key => {
        let isObject = false;

        if((typeof source[key] ==="object") 
            && !(Array.isArray(source[key])) 
            && !(source[key] instanceof Date) 
            && (source[key] != null) ) 
                isObject = true;


        if(isObject){
            if (!target[key]) target[key] = {};
            deepMerge(source[key], target[key])
        }else{
            target[key] = source[key];
        }
    })
}