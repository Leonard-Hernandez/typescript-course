export class Person {
    constructor(
        public name: string,
        private address: string) { }
}

export class Hero{
    constructor(
        public person: Person,
        public alterEgo: string,
        public age: number,
        public realName: string
    ) {
    }
}

const person = new Person('Tony', 'New York');

const iroman = new Hero(person, 'ironman', 45, 'Tony');

console.log(iroman);