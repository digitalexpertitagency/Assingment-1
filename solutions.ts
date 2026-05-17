
// Solution problem - 1
function filterEvenNumbers(value: number[]): number[] {
    return value.filter(num => num % 2 === 0);
}

filterEvenNumbers([1, 2, 3, 4, 5, 6])
// solution problem-2
function reverseString(text: string) {
    return text.split("").reverse().join("")
}

reverseString("typescript")
// solution problem - 3
function checkType(text: string | number) {
    if (typeof text === "string") {
        return "String"
    } else if (typeof text === "number") {
        return "Number"
    }
}

checkType("Hello")
checkType(42)

// solution problem-4

function getProperty<T, K extends keyof T>(obj: T, key: K): T[K] {
    return obj[key];
}

const user = {
    id: 1,
    name: "John Doe",
    age: 21
};

getProperty(user, "name");

// solution problem - 5
interface Book {
    title: string;
    author: string;
    publishedYear: number;
}

function toggleReadStatus(book: Book) {
    return {
        ...book,
        isRead: true
    };
}

const myBook = {
    title: "TypeScript Guide",
    author: "Jane Doe",
    publishedYear: 2024
};

toggleReadStatus(myBook);

// solution problem - 6
class Person {
    name: string;
    age: number;

    constructor(name: string, age: number) {
        this.name = name;
        this.age = age;
    }
}

class Student extends Person {
    grade: string;

    constructor(name: string, age: number, grade: string) {
        super(name, age);
        this.grade = grade;
    }

    getDetails(): string {
        return `Name: ${this.name}, Age: ${this.age}, Grade: ${this.grade}`;
    }
}

const student = new Student("Alice", 20, "A");

student.getDetails();

// solution problem -7 
function getIntersection(arr1: number[], arr2: number[]): number[] {
    return arr1.filter(num => arr2.includes(num));
}

getIntersection([1, 2, 3, 4, 5], [3, 4, 5, 6, 7]);




