const Btn = document.getElementById('start-btn');
const list = document.getElementById('order-list');

Btn.addEventListener('click', () => {
  
    list.innerHTML += '<li>آرڈر موصول ہو گیا!</li>';

    const prepareFood = new Promise((resolve) => {
        setTimeout(() => {
            list.innerHTML += '<li>کھانا تیار ہو رہا ہے...</li>';
            resolve("تیار ہے!");
        }, 2000);
    });

    prepareFood.then((message) => {
        setTimeout(() => {
            list.innerHTML += `<li>آرڈر مکمل: ${message} ✅</li>`;
        }, 1500);
    });
});