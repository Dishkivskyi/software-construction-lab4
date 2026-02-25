// 1. Об'єкт, стан якого ми зберігаємо (Memento)
class TextDocumentMemento {
    constructor(private readonly content: string) {}
    public getContent(): string { return this.content; }
}

// 2. Клас документа (Originator)
class TextDocument {
    private content: string = "";

    public setContent(text: string): void { this.content = text; }
    public getContent(): string { return this.content; }

    public save(): TextDocumentMemento {
        return new TextDocumentMemento(this.content);
    }

    public restore(memento: TextDocumentMemento): void {
        this.content = memento.getContent();
    }
}

// 3. Клас редактора (Caretaker)
class TextEditor {
    private document: TextDocument = new TextDocument();
    private history: TextDocumentMemento[] = [];

    public type(text: string): void {
        this.document.setContent(text);
    }

    public save(): void {
        console.log("[Editor]: Збереження стану...");
        this.history.push(this.document.save());
    }

    public undo(): void {
        const memento = this.history.pop();
        if (memento) {
            console.log("[Editor]: Скасування змін...");
            this.document.restore(memento);
        } else {
            console.log("[Editor]: Історія порожня!");
        }
    }

    public show(): void {
        console.log(`[Документ]: ${this.document.getContent()}`);
    }
}

function main() {
    console.log("=== ЗАВДАННЯ 5: МЕМЕНТО (TEXT EDITOR) ===\n");
    const editor = new TextEditor();

    editor.type("Перша версія тексту.");
    editor.save();
    editor.show();

    editor.type("Друга версія (з помилкою).");
    editor.show();

    editor.undo(); // Має повернути першу версію
    editor.show();
}

main();