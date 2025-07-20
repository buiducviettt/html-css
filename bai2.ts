// Bài Tập 2: Hệ thống ngân hàng 
// Tạo lớp BankAccount với các thuộc tính accountNumber, balance. 
// Tạo các phương thức deposit(amount) và withdraw(amount) để cập nhật số dư. 
// Tạo lớp SavingAccount kế thừa BankAccount, thêm thuộc tính interestRate và phương thức calculateInterest(). 
class BankAccount{
    private accountNumber: number; 
    protected balance: number; 
    constructor(accountNumber: number, balance: number) {
        this.accountNumber = accountNumber;
        this.balance = balance;
    }
    //getter
    getAccountNumber(): number{
        return this.accountNumber;
    }
    getBalance(): number { 
        return this.balance;
    }
    // tạo phương thức deposit 
    deposit(amount: number) {
        if (amount > 0) {
            this.balance += amount;
            console.log(`Số dư sau khi nạp tiền: ${this.balance}`);   
        }
        else {
            console.log("Phải nhập số dư > 0");
        }
    }
    withdraw(amount: number) {
        if (amount > 0 && amount <= this.balance) {
            this.balance -= amount;
            console.log(`Số dư sau khi rút tiền: ${this.balance}`);   
        } else {
            console.log("Số dư không đủ để rút")
        }
    }
}
// tạo saving account kế thừa từ BankAccount
class SavingAccount extends BankAccount {
    private interestRate: number;
    constructor(accountNumber: number, balance: number, interestRate: number) { 
        super(accountNumber, balance);
        this.interestRate = interestRate;
    }
    // tạo phương thức tính lãi suất 
    calcInterest(): number {
        return this.balance * this.interestRate / 100;
    }
    displayInterest() :void{
        console.log(`Lãi suất của tài khoản ${this.getAccountNumber()} là: ${this.calcInterest()}`);
    }
    
}
let vietaccount = new BankAccount(123456789, 1000000);
console.log(vietaccount.getAccountNumber())
vietaccount.deposit(-123);
vietaccount.withdraw(123);
let savingAccount = new SavingAccount(987654321, 2000000, 5);
console.log(savingAccount.getAccountNumber());
savingAccount.deposit(500000);
savingAccount.withdraw(300000);
console.log(`Số dư tài khoản tiết kiệm: ${savingAccount.getBalance()}`);
savingAccount.displayInterest();