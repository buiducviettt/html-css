// Bài Tập 1: Quản lý học sinh 
// Tạo một lớp Student với các thuộc tính: 
// name (string) 
// age (number) 
// grade (string) 
// Viết một phương thức để hiển thị thông tin của học sinh. 
class Student {
    name: string; 
    age: string;
    grade: string;
    constructor(name: string, age: string, grade: string) { 
        this.name = name;
        this.age = age;
        this.grade = grade;
    }
    displayInfo(){
        return ` THis is : ${this.name} - ${this.age} - ${this.grade}`;
    }
}
let studentA = new Student("Nguyễn Văn A", "20", "10");
console.log(studentA.displayInfo());
