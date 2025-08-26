function palindromeIntegers(arr) {
    function checkIfPalindrome(num) {
        let string = num.toString();
        let reversed = string.split('').reverse().join('');
        return string === reversed ? true : false;
    }

    for (el of arr) {
        console.log(checkIfPalindrome(el));
        
    }
}
palindromeIntegers([123,323,421,121]);


function hello(){}

if (hello) {
    console.log("hhi");
    
}