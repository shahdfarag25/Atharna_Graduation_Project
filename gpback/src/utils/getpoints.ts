export function getPoints(difficulty: string): number {
    switch (difficulty) {
        case "EASY": return 10;
        case "MEDIUM": return 20;
        case "HARD": return 30;
        default: return 0;
    }
}