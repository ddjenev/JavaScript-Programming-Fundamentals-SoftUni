function addAndSubtract(a, b, c) {
    function sum() {
        return a + b;
    }
    function subtract() {
        return sum() - c;
    }
    
    let result = subtract();
    console.log(result);
    
}
addAndSubtract(1, 17, 30);