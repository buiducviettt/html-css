var __extends = (this && this.__extends) || (function () {
    var extendStatics = function (d, b) {
        extendStatics = Object.setPrototypeOf ||
            ({ __proto__: [] } instanceof Array && function (d, b) { d.__proto__ = b; }) ||
            function (d, b) { for (var p in b) if (Object.prototype.hasOwnProperty.call(b, p)) d[p] = b[p]; };
        return extendStatics(d, b);
    };
    return function (d, b) {
        if (typeof b !== "function" && b !== null)
            throw new TypeError("Class extends value " + String(b) + " is not a constructor or null");
        extendStatics(d, b);
        function __() { this.constructor = d; }
        d.prototype = b === null ? Object.create(b) : (__.prototype = b.prototype, new __());
    };
})();
// Bài Tập 2: Hệ thống ngân hàng 
// Tạo lớp BankAccount với các thuộc tính accountNumber, balance. 
// Tạo các phương thức deposit(amount) và withdraw(amount) để cập nhật số dư. 
// Tạo lớp SavingAccount kế thừa BankAccount, thêm thuộc tính interestRate và phương thức calculateInterest(). 
var BankAccount = /** @class */ (function () {
    function BankAccount(accountNumber, balance) {
        this.accountNumber = accountNumber;
        this.balance = balance;
    }
    //getter
    BankAccount.prototype.getAccountNumber = function () {
        return this.accountNumber;
    };
    BankAccount.prototype.getBalance = function () {
        return this.balance;
    };
    // tạo phương thức deposit 
    BankAccount.prototype.deposit = function (amount) {
        if (amount > 0) {
            this.balance += amount;
            console.log("S\u1ED1 d\u01B0 sau khi n\u1EA1p ti\u1EC1n: ".concat(this.balance));
        }
        else {
            console.log("Phải nhập số dư > 0");
        }
    };
    BankAccount.prototype.withdraw = function (amount) {
        if (amount > 0 && amount <= this.balance) {
            this.balance -= amount;
            console.log("S\u1ED1 d\u01B0 sau khi r\u00FAt ti\u1EC1n: ".concat(this.balance));
        }
        else {
            console.log("Số dư không đủ để rút");
        }
    };
    return BankAccount;
}());
// tạo saving account kế thừa từ BankAccount
var SavingAccount = /** @class */ (function (_super) {
    __extends(SavingAccount, _super);
    function SavingAccount(accountNumber, balance, interestRate) {
        var _this = _super.call(this, accountNumber, balance) || this;
        _this.interestRate = interestRate;
        return _this;
    }
    // tạo phương thức tính lãi suất 
    SavingAccount.prototype.calcInterest = function () {
        return this.balance * this.interestRate / 100;
    };
    SavingAccount.prototype.displayInterest = function () {
        console.log("L\u00E3i su\u1EA5t c\u1EE7a t\u00E0i kho\u1EA3n ".concat(this.getAccountNumber(), " l\u00E0: ").concat(this.calcInterest()));
    };
    return SavingAccount;
}(BankAccount));
var vietaccount = new BankAccount(123456789, 1000000);
console.log(vietaccount.getAccountNumber());
vietaccount.deposit(-123);
vietaccount.withdraw(123);
var savingAccount = new SavingAccount(987654321, 2000000, 5);
console.log(savingAccount.getAccountNumber());
savingAccount.deposit(500000);
savingAccount.withdraw(300000);
console.log("S\u1ED1 d\u01B0 t\u00E0i kho\u1EA3n ti\u1EBFt ki\u1EC7m: ".concat(savingAccount.getBalance()));
savingAccount.displayInterest();
