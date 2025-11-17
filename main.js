import { CssClass } from "./Css.js";
import { HtmlElement } from "./HElement.js";
import { HtmlBlock } from "./notmHB.js";

// CSS классы
let modalClass = new CssClass("modal");
modalClass.setStyle("position", "fixed");
modalClass.setStyle("top", "0");
modalClass.setStyle("left", "0");
modalClass.setStyle("width", "100%");
modalClass.setStyle("height", "100%");
modalClass.setStyle("background", "rgba(0,0,0,0.5)");
modalClass.setStyle("display", "flex");
modalClass.setStyle("justify-content", "center");
modalClass.setStyle("align-items", "center");
modalClass.setStyle("opacity", "0");
modalClass.setStyle("pointer-events", "none");
modalClass.setStyle("transition", "0.4s");
console.log(modalClass.getCss());

// Класс, который показывает модалку
let modalShow = new CssClass("modal-show");
modalShow.setStyle("opacity", "1");
modalShow.setStyle("pointer-events", "all");
console.log(modalShow.getCss());

// Окно
let modalWindow = new CssClass("modal-window");
modalWindow.setStyle("background", "#fff");
modalWindow.setStyle("padding", "20px");
modalWindow.setStyle("border-radius", "5px");
modalWindow.setStyle("width", "300px");
modalWindow.setStyle("transition", "0.4s");
modalWindow.setStyle("transform", "scale(0.7)");
console.log(modalWindow.getCss());

let modalWindowShow = new CssClass("modal-window-show");
modalWindowShow.setStyle("transform", "scale(1)");

// HTML структура
let modal = new HtmlElement("div");
modal.setAttribute("class", "modal");

let windowEl = new HtmlElement("div");
windowEl.setAttribute("class", "modal-window");

let title = new HtmlElement("h2", false, "Модальное окно");

let input = new HtmlElement("input", true);
input.setAttribute("placeholder", "Введите текст");

let closeBtn = new HtmlElement("button", false, "Закрыть");
closeBtn.setAttribute("id", "closeModal");

windowEl.addInnerElement(title);
windowEl.addInnerElement(input);
windowEl.addInnerElement(closeBtn);
modal.addInnerElement(windowEl);

// Собираем
let block = new HtmlBlock();
block.addCssClass(modalClass);
block.addCssClass(modalShow);
block.addCssClass(modalWindow);
block.addCssClass(modalWindowShow);

block.setRoot(modal);
document.body.innerHTML += block.getCode();

// Логика
setTimeout(() => {
    document.querySelector(".modal").classList.add("modal-show");
    document.querySelector(".modal-window").classList.add("modal-window-show");
}, 1000);

document.getElementById("closeModal").onclick = () => {
    document.querySelector(".modal").classList.remove("modal-show");
    document.querySelector(".modal-window").classList.remove("modal-window-show");
};
