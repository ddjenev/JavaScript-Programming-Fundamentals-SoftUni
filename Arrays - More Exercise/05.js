function steamAccount(input) {
    let rawAccount = input.shift();
    let account = rawAccount.split(' ');

    let index = 0;
    let current = input[index];

    while (current !== 'Play!') {
        let [command, game]  = current.split(' ');

        switch (command) {
            case 'Install':
                if (!account.includes(game)) {
                    account.push(game);   
                }
                break;
                

            case 'Uninstall':
                if (account.includes(game)) {
                    account = account.filter(el => el !== game);
                }
                break;

            case 'Update':
                if (account.includes(game)) {
                    let id = account.indexOf(game);
                    let item = account.splice(id, 1);
                    account.push(item);
                }
                break;

            case 'Expansion':
                let [currentGame, expansion] = game.split('-');
                if (account.includes(currentGame)) {
                    let id = account.indexOf(currentGame);
                    account.splice(id + 1, 0, `${currentGame}:${expansion}`);
                }
                break;
        }
        index++;
        current = input[index];
    }
    console.log(account.join(' '));
    
}
steamAccount([
'CS WoW Diablo',
'Install LoL',
'Uninstall WoW',
'Update Diablo',
'Expansion CS-Go',
'Play!']);