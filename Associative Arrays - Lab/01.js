function phoneBook(arr) {
    let phoneBook = {};

    for (el of arr) {
        [name, number] = el.split(' ');

        phoneBook[name] = number;
    }

    for (el in phoneBook) {
        console.log(`${el} -> ${phoneBook[el]}`); 
    }
    
}
phoneBook(['Tim 0834212554',
 'Peter 0877547887',
 'Bill 0896543112',
 'Tim 0876566344']);