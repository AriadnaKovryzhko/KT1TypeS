export class User {
    constructor(name, login, password, grade) {
        this._name = name;
        this._login = login;
        this._password = password;
        this._grade = grade;
        User.count++;
    }
    // Геттер и сеттер для name
    get name() {
        return this._name;
    }
    set name(newName) {
        this._name = newName;
    }
    // Геттер для login (сеттер должен выводить сообщение об ошибке)
    get login() {
        return this._login;
    }
    set login(newLogin) {
        console.log("Невозможно изменить логин!");
    }
    // Сеттер для password (геттер возвращает звёздочки)
    set password(newPassword) {
        this._password = newPassword;
    }
    get password() {
        return "********";
    }
    // Геттер и сеттер для grade (должны возвращать сообщение об ошибке)
    get grade() {
        return "Неизвестное свойство grade";
    }
    set grade(newGrade) {
        console.log("Неизвестное свойство grade");
    }
    showInfo() {
        console.log(`Name: ${this._name}, Login: ${this._login}`);
    }
    // Методы сравнения (добавляем приватный метод для доступа к _grade)
    getGradeValue() {
        return this._grade;
    }
    eq(otherUser) {
        return this.getGradeValue() === otherUser.getGradeValue();
    }
    lt(otherUser) {
        return this.getGradeValue() < otherUser.getGradeValue();
    }
    gt(otherUser) {
        return this.getGradeValue() > otherUser.getGradeValue();
    }
}
User.count = 0;
export class SuperUser extends User {
    constructor(name, login, password, role, grade) {
        super(name, login, password, grade);
        this._role = role;
        SuperUser.count++;
    }
    get role() {
        return this._role;
    }
    set role(newRole) {
        this._role = newRole;
    }
    showInfo() {
        console.log(`Name: ${this.name}, Login: ${this.login}, Role: ${this._role}`);
    }
}
SuperUser.count = 0;
