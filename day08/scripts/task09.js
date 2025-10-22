function $(selector) {
    if (selector.startsWith('#')) {
        return document.querySelector(selector);
    }
    else {
        return document.querySelectorAll(selector);
    }
}