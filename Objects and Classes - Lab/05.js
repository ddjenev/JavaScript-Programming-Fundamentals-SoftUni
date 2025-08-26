function cats(arr) {
    let cats = [];

    class Cat {
        constructor(name, age) {
            this.name = name;
            this.age = age;
        }
        meow() {
            console.log(`${this.name}, age ${this.age} says Meow`);
            
        }
    }

    for (let i = 0; i < arr.length; i++) {
        let current = arr[i].split(' ');
        let name = current[0];
        let age = current[1];
        cats.push(new Cat(name, age));
    }

    for (let cat of cats) {
        cat.meow()
    }
}
cats(['Mellow 2', 'Tom 5']);