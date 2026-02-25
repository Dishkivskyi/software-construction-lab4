// 1. Інтерфейс Посередника (Завдання 2.99)
interface IMediator {
    requestLanding(aircraft: Aircraft): boolean;
    notifyTakeoff(runway: Runway): void;
}

// 2. Клас Злітної смуги
class Runway {
    private isFree: boolean = true;

    constructor(private mediator: IMediator) {}

    public getStatus(): boolean {
        return this.isFree;
    }

    public setStatus(status: boolean): void {
        this.isFree = status;
        if (status) {
            console.log("[Runway]: Смуга тепер вільна.");
            this.mediator.notifyTakeoff(this);
        } else {
            console.log("[Runway]: Смуга зайнята літаком.");
        }
    }
}

// 3. Клас Літака (Завдання 2.97)
class Aircraft {
    constructor(private mediator: IMediator, public name: string) {}

    public land(): void {
        console.log(`[${this.name}]: Запит на посадку...`);
        const canLand = this.mediator.requestLanding(this);

        if (canLand) {
            console.log(`[${this.name}]: Успішно приземлився.`);
        } else {
            console.log(`[${this.name}]: Очікування вільної смуги...`);
        }
    }
}

// 4. Конкретний Посередник (Завдання 2.99)
class CommandCentre implements IMediator {
    private runways: Runway[] = [];
    private landingQueue: Aircraft[] = [];

    public addRunway(runway: Runway): void {
        this.runways.push(runway);
    }

    public requestLanding(aircraft: Aircraft): boolean {
        const freeRunway = this.runways.find(r => r.getStatus());

        if (freeRunway) {
            freeRunway.setStatus(false);
            return true;
        } else {
            this.landingQueue.push(aircraft);
            return false;
        }
    }

    public notifyTakeoff(runway: Runway): void {
        if (this.landingQueue.length > 0) {
            const nextAircraft = this.landingQueue.shift();
            console.log(`[CommandCentre]: Смуга звільнилася. Дозволяю посадку для ${nextAircraft?.name}`);
            nextAircraft?.land();
        }
    }
}

// 5. Головний метод (Завдання 2.100)
function main() {
    console.log("=== ЗАВДАННЯ 2: ПОСЕРЕДНИК (AIRPORT) ===\n");

    const mediator = new CommandCentre();
    const runway1 = new Runway(mediator);
    mediator.addRunway(runway1);

    const plane1 = new Aircraft(mediator, "Boeing 747");
    const plane2 = new Aircraft(mediator, "Airbus A320");

    plane1.land(); // Займає смугу
    console.log("-------------------");
    plane2.land(); // Має стати в чергу
    console.log("-------------------");

    // Звільняємо смугу — посередник має автоматично посадити другий літак
    runway1.setStatus(true);
}

main();