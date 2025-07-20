// Bài Tập 1: Quản lý học sinh 
// Tạo một lớp Student với các thuộc tính: 
// name (string) 
// age (number) 
// grade (string) 
// Viết một phương thức để hiển thị thông tin của học sinh. 
var Student = /** @class */ (function () {
    function Student(name, age, grade) {
        this.name = name;
        this.age = age;
        this.grade = grade;
    }
    Student.prototype.displayInfo = function () {
        return " THis is : ".concat(this.name, " - ").concat(this.age, " - ").concat(this.grade);
    };
    return Student;
}());
var studentA = new Student("Nguyễn Văn A", "20", "10");
console.log(studentA.displayInfo());
