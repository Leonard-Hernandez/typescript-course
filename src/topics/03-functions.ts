
function addNumbers(a: number, b: number): number {
    return a + b;
}

const addNumberArrow = (a: number, b: number): string => {
    return `${a + b}`
};
function multiply(firstNumber: number, secondNumber?: number, base: number = 2) {
    return firstNumber * base
}

// const sum1: number = addNumbers(1, 2);
// const sum2: string = addNumberArrow(1, 2);
// const multiplyResult: number = multiply(5);
// console.log({ sum1, sum2, multiplyResult });

interface Character {
    name: string;
    hp: number;
    showHp: () => number;
}

const healCharacter = (character: Character, amount: number ) => {

    character.hp += amount;

}

const strider: Character = {
    name: 'strider',
    hp: 50,
    showHp() {
        console.log('Points of life', this.hp);
        return this.hp
    }
}

healCharacter(strider, 10);
strider.showHp();

export { };