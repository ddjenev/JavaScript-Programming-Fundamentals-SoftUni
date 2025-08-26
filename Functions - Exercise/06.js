function passwordValidator(password) {

    function checkLength(string) {
        if (string.length >= 6 && string.length <= 10) {
            return true;
        } else {
            return false;
        }
    }

    function checkLettersAndDigits(string) {
        for (let i = 0; i < string.length; i++) {
            let current = string[i].charCodeAt();

            if (!(current >= 48 && current <= 57) &&
                !(current >= 65 && current <= 90) &&
                !(current >= 97 && current <= 122)) {
                return false;
            }
        }
        return true;
    }

    function checkForTwoNums(string) {
        let count = 0;

        for (let i = 0; i < string.length; i++) {
            if (string[i] >= '0' && string[i] <= '9') {
                count++;
            }
        }
        return count >= 2;
    }

    let isLengthValid = checkLength(password);
    let isContentValid = checkLettersAndDigits(password);
    let hasTwoDigits = checkForTwoNums(password);

    if (!isLengthValid) {
        console.log('Password must be between 6 and 10 characters');
    }
    if (!isContentValid) {
        console.log('Password must consist only of letters and digits');
    }
    if (!hasTwoDigits) {
        console.log('Password must have at least 2 digits');
    }
    if (isLengthValid && isContentValid && hasTwoDigits) {
        console.log('Password is valid');
    }

}
passwordValidator('logIn');