function employees(arr) {
    let result = [];

    for (let employee of arr) {
        let employeeObj = {
            'name': employee,
            'personalNumber': employee.length
        };
        result.push(employeeObj);
    }
    result.forEach((em) => {
        console.log(`Name: ${em.name} -- Personal Number: ${em.personalNumber}`);
        
    })  
}
employees([
'Silas Butler',
'Adnaan Buckley',
'Juan Peterson',
'Brendan Villarreal'
]);