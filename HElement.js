/**
 * Класс HTML-элемента.
 * Позволяет задавать атрибуты, стили, вложенные элементы и генерировать HTML.
 */
export default class HtmlElement {

    /**
     * Создает новый HTML элемент.
     * @param {string} tagName - Название тега (div, h1, p...).
     * @param {boolean} isSelfClosing - Самозакрывающийся ли тег.
     * @param {string} textContent - Внутренний текст.
     */
    constructor(tagName, isSelfClosing = false, textContent = "") {
        this.tagName = tagName;
        this.isSelfClosing = isSelfClosing;
        this.textContent = textContent;

        this.attributes = {};
        this.styles = {};
        this.children = [];
    }

    /**
     * Устанавливает HTML-атрибут.
     * @param {string} name - Название атрибута.
     * @param {string} value - Значение атрибута.
     */
    setAttribute(name, value) {
        this.attributes[name] = value;
    }

    /**
     * Устанавливает inline-стиль.
     * @param {string} property - Название CSS-свойства.
     * @param {string} value - Значение.
     */
    setStyle(property, value) {
        this.styles[property] = value;
    }

    /**
     * Добавляет новый вложенный HTML элемент в конец.
     * @param {HtmlElement} element - Элемент который добавляется.
     */
    addInnerElement(element) {
        this.children.push(element);
    }

    /**
     * Добавляет новый HTML элемент в начало.
     * @param {HtmlElement} element - Элемент для добавления.
     */
    prependInnerElement(element) {
        this.children.unshift(element);
    }

    /**
     * Генерирует полноценный HTML-код элемента.
     * @returns {string} HTML-код элемента.
     */
    getHtml() {
        let attrs = "";

        for (let key in this.attributes) {
            attrs += ` ${key}="${this.attributes[key]}"`;
        }

        let styleStr = "";
        for (let key in this.styles) {
            styleStr += `${key}:${this.styles[key]};`;
        }

        if (styleStr.length > 0) {
            attrs += ` style="${styleStr}"`;
        }

        if (this.isSelfClosing) {
            return `<${this.tagName}${attrs} />`;
        }

        let inner = this.textContent;
        for (let child of this.children) {
            inner += child.getHtml();
        }

        return `<${this.tagName}${attrs}>${inner}</${this.tagName}>`;
    }
}
