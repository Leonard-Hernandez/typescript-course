
export interface Product {
    description: string;
    price: number;
}

const phone: Product = {
    description: "Nokia ",
    price: 150.0
}

const tablet: Product = {
    description: "iPad ",
    price: 500.0
}

interface taxCalculationOptions {
    products: Product[];
    tax: number;
}

export function taxCalculation(options: taxCalculationOptions): [number, number] {

    const { tax, products } = options;

    let total = 0;

    products.forEach( ({price}) => {
        total += price;
    });

    return [total, total * tax];

}

const shopping = [phone, tablet];
const tax = 0.15;

const [total, taxTotal] = taxCalculation({
    products: shopping,
    tax
});

console.log('Total: ', total);
console.log('Tax: ', taxTotal);