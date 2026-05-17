Generics: The secret sauce for reusable and strongly typed typescript code

The logic of most modern applications is the same, just on different types of data. Having separate functions for strings , numbers , objects and arrays can lead to duplication .
Generics are one of the strongest features of TypeScript. This is the place where they shine.
Generics allow developers to write reusable functions, interfaces, and classes without sacrificing strict type safety.

What is a generic medicine?

Generics enable you to write functions or classes that can work with a number of data types, and also keep type information.

This means that developers can write code that can be reused and that is flexible, as opposed to copying the same logic many times.
Issue: Lack of Generics
We have the two following functions

function getString(value: string): string { 
    return value; 
}

function getNumber(value: number): number { 
    return value;
 }

Both functions do the same thing but the code is duplicated.
The Trouble with Generic The Cure of
This is what generics give you: a reusable function.

function identity(arg: T): T { 
    return arg; 
}

Now the same function works for different .types
console.log(identity("Hello"));// Hello 
console.log(identity(100));// 100
console.log(identity(true));// true

TypeScript will correctly infer the return type.
Benefits of Generics
1. Code Reusability
    A function can take a lot of data types.
2. Strong Type Safety
    Any does not have any type information. Generics do .
3. Tidier code 
    Developers do not duplicate logic.
4. Improved scalability
    Big projects are more extensible, more maintainable.

Arrays - General
Generics are useful particularly when dealing with arrays.

function first (arr: T[]): T { 
    return arr[0]; 
}

console.log(getFirstElement([1, 2, 3])) 
console.log(getFirstElement(["a", "b", "c"]))

Typescript will figure out the correct return type for you.
Interfaces and Generics
Interfaces can be generic as well.
interface ApiResponse { success: boolean; data: T; }
Now the same interface could have different response schemas

const userResponse: ApiResponse<{ name: string; age: number }> = { 
    success: true, data: { name: 'Alice', age: 25 }
 };

This is very common when communicating from Back-end. In API's.

Generics in the wild
Generics are frequently used to:
    Reusable React Components
    Processing the API response
    Database Utilities
    Form Validation Frameworks
    Hooks (custom)
    Data Processing Libraries
They allowed us to build scalable systems without sacrificing type safety.

Conclusion.

One of the most useful features of TypeScript is generics. They enable the developers to write reusable, scalable code with good typing.

This enables developers to create flexible functions, interfaces and components that automatically adapt themselves to the types they are dealing with rather than duplicating logic for different data structures.

Generics are very important in modern typescript development to build clean, maintainable and professional applications. 
