function login(array) {
    let username = array[0];
    let password = '';
    let attemps = 0;
    let index = 1;
    let current = array[index];
    
    for (let i = username.length - 1; i >= 0; i--){
        password += username[i];
    }
    
    

    while (current !== password) {
        console.log('Incorrect password. Try again.');
        index++;
        current = array[index];
        attemps++;
        if (attemps >= 3 && password !== current) {
            console.log(`User ${username} blocked!`);
            break;
        }
    }
    if (current === password) {
        console.log(`User ${username} logged in.`);
        
    }
}
login(['Acer','login','go','let me in','recA']);