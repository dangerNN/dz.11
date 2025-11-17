/**
 * Класс для объединения CSS-классов и HTML-корня в один блок.
 * Используется для финальной генерации HTML и CSS кода.
 */
export default class HtmlBlock {

    constructor() {
        this.cssClasses = [];
        this.root = null;
    }

    /**
     * Добавляет CSS класс в блок.
     * @param {CssClass} cssClass - объект CSS класса.
     */
    addCssClass(cssClass) {
        this.cssClasses.push(cssClass);
    }

    /**
     * Устанавливает основной HTML элемент.
     * @param {HtmlElement} element - HTML корневой элемент.
     */
    setRoot(element) {
        this.root = element;
    }

    /**
     * Генерирует и возвращает весь HTML + CSS код.
     * @returns {string} HTML+CSS.
     */
    getCode() {
        let css = "<style>\n";
        this.cssClasses.forEach(c => css += c.getCss());
        css += "</style>\n";

        let html = this.root ? this.root.getHtml() : "";

        return css + html;
    }
}
