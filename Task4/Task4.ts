// 1. Інтерфейс стратегії (Завдання 4.1)
interface IImageLoadingStrategy {
    loadImage(href: string): void;
}

// 2. Стратегія для мережі (Завдання 4.1)
class NetworkImageStrategy implements IImageLoadingStrategy {
    loadImage(href: string): void {
        console.log(`[Network]: Завантаження картинки з інтернету за адресою: ${href}`);
    }
}

// 3. Стратегія для файлової системи (Завдання 4.1)
class FileSystemImageStrategy implements IImageLoadingStrategy {
    loadImage(href: string): void {
        console.log(`[FileSystem]: Читання картинки з локального диска: ${href}`);
    }
}

// 4. Елемент Image (Контекст)
class LightImage {
    private strategy: IImageLoadingStrategy;

    constructor(private href: string) {
        // Обираємо стратегію автоматично (Завдання 4.1)
        if (href.startsWith("http")) {
            this.strategy = new NetworkImageStrategy();
        } else {
            this.strategy = new FileSystemImageStrategy();
        }
    }

    public display(): void {
        this.strategy.loadImage(this.href);
    }
}

function main() {
    console.log("=== ЗАВДАННЯ 4: СТРАТЕГІЯ ===\n");

    const remoteImg = new LightImage("https://example.com/nature.jpg");
    remoteImg.display();

    const localImg = new LightImage("C:/Users/Admin/Desktop/avatar.png");
    localImg.display();
}

main();