console.log("=============== Ejercicio 1 ===============");

type Color = "write" | "black" | "red" | "green" | "blue";
type Justify = "left" | "center" | "right";

interface ICabecera {
  title: string;
  color: Color;
  font: string;
}

class Cabecera {
  private title: string;
  private readonly color: Color;
  private font: string;
  private justify: Justify

  constructor(title: string, color: Color, font: string) {
    this.title = title;
    this.color = color;
    this.font = font;
    this.justify = "left";
  }

  getTitleColorAndFont(): ICabecera {
    return {
      title: this.title,
      color: this.color,
      font: this.font
    }
  }

  setJustifyText(justify: Justify) {
    this.justify = justify;
  }

  printProperties() {
    console.log(
      {
        title: this.title,
        color: this.color,
        font: this.font,
        justify: this.justify
      }
    );
  }
}

const cabecera = new Cabecera("Titulo", "black", "Arial");
console.log(cabecera.getTitleColorAndFont());
cabecera.setJustifyText("center");
cabecera.printProperties();



console.log("=============== Ejercicio 2 ===============");


class Calculator {

  public sum(firstNumber: number, secondNumber: number): number {
    return firstNumber + secondNumber;
  }

  public subtraction(firstNumber: number, secondNumber: number): number {
    return firstNumber - secondNumber;
  }

  public multiplication(firstNumber: number, secondNumber: number): number {
    return firstNumber * secondNumber;
  }

  public division(firstNumber: number, secondNumber: number): string | number {
    return firstNumber == 0
      ? "no se puede dividir por 0"
      : firstNumber / secondNumber;
  }

  public power(firstNumber: number, secondNumber: number): number {
    return Math.pow(firstNumber, secondNumber);
  }

  public factorial(firstNumber: number): number {
    if (firstNumber === 0) {
      return 1;
    } else if (firstNumber === 1) {
      return 1;
    } else {
      return firstNumber * this.factorial(firstNumber - 1);
    }
  }
}

const calculator = new Calculator();
console.log( `suma de 1 + 2: ${calculator.sum(1, 2)}`);
console.log(`resta de 1 + 2: ${calculator.subtraction(1, 2)}`);
console.log(`multiplicación de 10 * 20: ${calculator.multiplication(10, 20)}`);
console.log(`division de 1 / 2: ${calculator.division(1, 2)}`);
console.log(`potencia de 2^³: ${calculator.power(2, 3)}`);
console.log(`factorial de 5: ${calculator.factorial(5)}`);


console.log("=============== Ejercicio 3 ===============");

class Song {
  public title: string;
  public gender: string;
  private autor: string;

  constructor(title: string, gender: string) {
    this.title = title;
    this.gender = gender;
    this.autor = "";
  }

  setAutor(autor: string) {
    this.autor = autor;
  }

  getAutor() {
    return this.autor;
  }

  printSong() {
    console.log(
      {
        title: this.title,
        gender: this.gender,
        autor: this.getAutor()
      }
    );
  }
}

const song = new Song("00:00", "Pop");
song.setAutor("Siddhartha");
song.printSong();


console.log("=============== Ejercicio 4 ===============");

interface IAccount {
  name: string;
  balance: number;
  typeAccount: "corriente" | "crédito" | "ahorro";
  numberOfAccounts: number;
}

class Account {
  private name: string;
  private balance: number;
  private typeAccount: string;
  private numberOfAccounts: number;

  constructor({name, balance, typeAccount, numberOfAccounts}: IAccount) {
    this.name = name;
    this.balance = balance;
    this.typeAccount = typeAccount;
    this.numberOfAccounts = numberOfAccounts;
  }

  deposit(amount: number) {
    if (amount < 5) return "El monto a depositar debe ser mayor a $5.00";

    this.balance += amount;
    return "El monto se ha depositado correctamente";
  }

  retrieve(amount: number) {
    if (amount < 5) return "El monto a retirar debe ser mayor a $5.00";
    if ((this.balance - amount) < 0) return "El monto a retirar excede la cantidad de saldo actual"

    this.balance -= amount;
    return "El monto se ha retirado correctamente";
  }

  printAccount() {
    console.log(
      {
        name: this.name,
        typeAccount: this.typeAccount,
        numberOfAccounts: this.numberOfAccounts
      }
    );
  }
}

const account = new Account({
  name:'Erick',
  balance: 150,
  typeAccount: 'ahorro',
  numberOfAccounts: 15487896521
})

console.log(account.deposit(2));
console.log(account.retrieve(100));
account.printAccount();


console.log("=============== Ejercicio 5 ===============");

interface IUser {
  firstname: string;
  lastName: string;
  address: string;
  phone: number;
  age: number;
}


abstract class Person {
  public firstname: string;
  public lastName: string;
  public address: string;
  public phone: number;
  public age: number;

  constructor({firstname, lastName, address, phone, age}: IUser) {
    this.firstname = firstname;
    this.lastName = lastName;
    this.address = address;
    this.phone = phone;
    this.age = age;
  }

  verifyAge(): string {
    return this.age < 18
      ? "Eres menor de edad"
      : "Eres mayor de edad";
  }

  abstract printPerson(): void;
}

class Employee extends Person {
  private salary: number;

  constructor({firstname, lastName, address, phone, age}: IUser) {
    super({firstname, lastName, address, phone, age});
    this.salary = 0;
  }

  chargeSalary(salary: number) {
    this.salary = salary;
  }

  printSalary() {
    console.log(
      {
        salary: this.salary
      }
    );
  }

  printPerson() {
    console.log(
      {
        firstname: this.firstname,
        lastName: this.lastName,
        address: this.address,
        phone: this.phone,
        age: this.age,
        salary: this.salary
      }
    )
  }
}

const employee = new Employee({firstname: "Erick", lastName: "Perez", address: "Calle 123", phone: 123456789, age: 22});
employee.chargeSalary(500);
console.log(employee.verifyAge());
employee.printSalary();
employee.printPerson();