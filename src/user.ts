export class User { // Добавляем export, чтобы использовать класс в других файлах
    static count: number = 0;
    private _name: string;
    private readonly _login: string;
    private _password: string;
    private _grade: number;

    constructor(name: string, login: string, password: string, grade: number) {
        this._name = name;
        this._login = login;
        this._password = password;
        this._grade = grade;
        User.count++;
    }

    // Геттер и сеттер для name
    get name(): string {
        return this._name;
    }
    set name(newName: string) {
        this._name = newName;
    }

    // Геттер для login (сеттер должен выводить сообщение об ошибке)
    get login(): string {
        return this._login;
    }
    set login(newLogin: string) {
        console.log("Невозможно изменить логин!");
    }

    // Сеттер для password (геттер возвращает звёздочки)
    set password(newPassword: string) {
        this._password = newPassword;
    }
    get password(): string {
        return "********";
    }

    // Геттер и сеттер для grade (должны возвращать сообщение об ошибке)
    get grade(): string {
        return "Неизвестное свойство grade";
    }
    set grade(newGrade: number) {
        console.log("Неизвестное свойство grade");
    }

    showInfo(): void {
        console.log(`Name: ${this._name}, Login: ${this._login}`);
    }

    // Методы сравнения (добавляем приватный метод для доступа к _grade)
    private getGradeValue(): number {
        return this._grade;
    }
    eq(otherUser: User): boolean {
        return this.getGradeValue() === otherUser.getGradeValue();
    }
    lt(otherUser: User): boolean {
        return this.getGradeValue() < otherUser.getGradeValue();
    }
    gt(otherUser: User): boolean {
        return this.getGradeValue() > otherUser.getGradeValue();
    }
}

export class SuperUser extends User { // Добавляем export
    static count: number = 0;
    private _role: string;

    constructor(name: string, login: string, password: string, role: string, grade: number) {
        super(name, login, password, grade);
        this._role = role;
        SuperUser.count++;
    }

    get role(): string {
        return this._role;
    }
    set role(newRole: string) {
        this._role = newRole;
    }

    showInfo(): void {
        console.log(`Name: ${this.name}, Login: ${this.login}, Role: ${this._role}`);
    }
}