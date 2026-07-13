export const resetButton = (buttonName) => {
    let __root = document.createElement('button');
    __root.innerText = buttonName;
    const wrap = (func) => {
        __root.addEventListener('click', () => {
            func();
        })
    }
    const element = __root;
    return {element, wrap};
}