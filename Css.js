/**
 * Класс, представляющий CSS-класс.
 * Позволяет добавлять стили, удалять стили и генерировать CSS-код строки.
 */
export default class CssClass {

    /**
     * Создает новый CSS класс.
     * @param {string} className - Имя CSS-класса.
     */
    constructor(className) {
        this.className = className;
        this.styles = {};
    }

    /**
     * Добавляет или изменяет CSS-свойство.
     * @param {string} property - Название CSS-свойства.
     * @param {string} value - Значение свойства.
     */
    setStyle(property, value) {
        this.styles[property] = value;
    }

    /**
     * Удаляет CSS-свойство.
     * @param {string} property - Название свойства которое нужно удалить.
     */
    removeStyle(property) {
        delete this.styles[property];
    }

    /**
     * Возвращает CSS-код класса в виде строки.
     * @returns {string} CSS-код.
     */
    getCss() {
        let css = `.${this.className} {\n`;
        for (let prop in this.styles) {
            css += `  ${prop}: ${this.styles[prop]};\n`;
        }
        css += `}\n`;
        return css;
    }
}
