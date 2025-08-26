function addAndRemove(commands) {
    let result = [];

    for (let i = 0; i < commands.length; i++) {
        switch (commands[i]) {
            case 'add':
                result.push(i +1);
                break;
            case 'remove':
                result.pop();
                break;
        }
    }

    if (result.length === 0) {
        console.log('Empty');
        
    } else {
        console.log(result.join(' '));
        
    }
}
addAndRemove(['remove', 'remove', 'remove']);