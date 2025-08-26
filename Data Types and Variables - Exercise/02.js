function asciiValues(arg1, arg2, arg3) {
    let reversed = arg3 + arg2 + arg1;
    console.log(reversed);
    
    let ascii = `${arg3.charCodeAt(0)} ${arg2.charCodeAt(0)} ${arg1.charCodeAt(0)}`;

    console.log(ascii);
}
asciiValues('a', 'b', 'c');
asciiValues('%', '2', 'o');
asciiValues('1', '5', 'p');