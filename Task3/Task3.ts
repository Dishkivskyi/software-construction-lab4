// 1. Інтерфейс Спостерігача (Завдання 3.28)
interface IEventListener {
    onEvent(eventType: string): void;
}

// 2. Конкретний слухач подій
class EventLogger implements IEventListener {
    constructor(private id: string) {}

    public onEvent(eventType: string): void {
        console.log(`[Слухач ${this.id}]: Отримано сигнал про подію "${eventType}"`);
    }
}

// 3. HTML-елемент (Суб'єкт спостереження)
class LightElementNode {
    // Карта подій: тип події -> список слухачів (Завдання 3.29)
    private eventListeners: Map<string, IEventListener[]> = new Map();

    constructor(private tagName: string) {}

    // Метод підписки (Завдання 3.28)
    public addEventListener(eventType: string, listener: IEventListener): void {
        if (!this.eventListeners.has(eventType)) {
            this.eventListeners.set(eventType, []);
        }
        this.eventListeners.get(eventType)?.push(listener);
        console.log(`Додано підписку на "${eventType}" для <${this.tagName}>`);
    }

    // Метод для імітації виникнення події (Завдання 3.30)
    public trigger(eventType: string): void {
        console.log(`\n--- Подія "${eventType}" відбулася на <${this.tagName}> ---`);
        const listeners = this.eventListeners.get(eventType);
        if (listeners) {
            listeners.forEach(l => l.onEvent(eventType));
        } else {
            console.log("Слухачів для цієї події немає.");
        }
    }
}

// 4. Демонстрація роботи (Завдання 3.30)
function main() {
    console.log("=== ЛР4 ЗАВДАННЯ 3: СПОСТЕРІГАЧ ===\n");

    const button = new LightElementNode("button");
    const clickLogger = new EventLogger("Кнопка-Логер");
    const analytics = new EventLogger("Аналітика");

    // Підписуємося на різні івенти (Завдання 3.29)
    button.addEventListener("click", clickLogger);
    button.addEventListener("click", analytics);
    button.addEventListener("mouseover", clickLogger);

    // Викликаємо події
    button.trigger("click");
    button.trigger("mouseover");
    button.trigger("focus"); // Для цієї події слухачів немає
}

main();