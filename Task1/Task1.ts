import * as readline from 'readline';

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

// 1. Абстрактний базовий обробник (Handler)
abstract class SupportHandler {
    protected next: SupportHandler | null = null;

    public setNext(handler: SupportHandler): SupportHandler {
        this.next = handler;
        return handler;
    }

    public abstract handle(request: string): void;
}

// 2. Конкретні рівні підтримки (Завдання 1.3)
class Level1Support extends SupportHandler {
    public handle(request: string): void {
        if (request === "1") {
            console.log("\n[L1]: Ваше загальне питання вирішено автоматично.");
            rl.close();
        } else if (this.next) {
            this.next.handle(request);
        }
    }
}

class Level2Support extends SupportHandler {
    public handle(request: string): void {
        if (request === "2") {
            console.log("\n[L2]: Спеціаліст технічної підтримки підключився до чату.");
            rl.close();
        } else if (this.next) {
            this.next.handle(request);
        }
    }
}

class Level3Support extends SupportHandler {
    public handle(request: string): void {
        if (request === "3") {
            console.log("\n[L3]: Фінансовий менеджер розглядає вашу проблему з оплатою.");
            rl.close();
        } else if (this.next) {
            this.next.handle(request);
        }
    }
}

class Level4Support extends SupportHandler {
    public handle(request: string): void {
        if (request === "4") {
            console.log("\n[L4]: Адміністратор системи прийняв ваш пріоритетний запит.");
            rl.close();
        } else {
            console.log("\n[Система]: Рівень не знайдено. Повернення до меню..."); // Завдання 1.3
            showMenu(this.firstHandler);
        }
    }
    // Потрібне посилання на початок ланцюга для повтору
    constructor(private firstHandler: SupportHandler) { super(); }
}

// 3. Логіка меню
function showMenu(handler: SupportHandler) {
    console.log("\n--- Меню підтримки ---");
    console.log("1. Загальні питання");
    console.log("2. Технічна допомога");
    console.log("3. Питання оплати");
    console.log("4. Критична помилка (Адмін)");

    rl.question("Оберіть опцію: ", (answer) => {
        handler.handle(answer);
    });
}

// Запуск ланцюжка
const l1 = new Level1Support();
const l2 = new Level2Support();
const l3 = new Level3Support();
const l4 = new Level4Support(l1); // Замикаємо для повтору за потреби

l1.setNext(l2).setNext(l3).setNext(l4);

console.log("Лабораторна 4: Завдання 1");
showMenu(l1);