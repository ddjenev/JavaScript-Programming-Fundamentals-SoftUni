function sortArr(arr){
    arr.sort((a, b) => {
        if(a.length > b.length){
            return 1;
        }
    
        if(a.length < b.length) {
            return -1;
        }
    
        if(a.length == b.length){
            for(let i = 0; i < a.length; i++) {
                if(a.charCodeAt(i) < b.charCodeAt(i)){
                    return -1;
                }
        
                if(a.charCodeAt(i) > b.charCodeAt(i)){
                    return 1;
                }
            }
        }
    
        return 0
    })

    console.log(arr.join("\n"))
}
sortArr(['Isacc', 'Theodor', 'Jack', 'Harrison', 'George']);