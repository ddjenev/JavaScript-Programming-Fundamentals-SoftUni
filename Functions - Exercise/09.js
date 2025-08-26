function loadingBar(number) {
    function percentage(input) {
        let count = input / 10;
        let rest = 10 - count;
        let bar = '[';

        for (let i = 1; i <= count; i++) {
            bar += '%';
        }
        for (let i = 1; i <= rest; i++) {
            bar += '.';
        }

        return bar += ']';
    }


    if (number < 100) {
        console.log(`${number}% ${percentage(number)}`);
        console.log('Still loading...');
        
    } else {
        console.log('100% Complete!');
        console.log('[%%%%%%%%%%]');
        
    }
}
loadingBar(130);