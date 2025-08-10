

export function whatsMyType<T>( argument: T ): T {
    return argument
}

const amIString = whatsMyType( 'hola' );
const amINumber = whatsMyType( 10 );
const amIArray = whatsMyType( [1,2,3] );

console.log( amIString.split( '' ) );
console.log( amINumber.toFixed( 2 ) );
console.log( amIArray.length );
