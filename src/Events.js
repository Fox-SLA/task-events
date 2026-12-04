function makeItem(text) {
  const item = document.createElement('li');
  item.textContent = text;
  return item;
}

export function createButton() {
  const button = document.createElement('button');
  button.textContent = 'Удали меня';
  button.addEventListener('click', () => button.remove());
  document.body.append(button);
}

export function createArrList(arr) {
  const list = document.createElement('ul');
  for (const text of arr) {
    const item = makeItem(text);
    item.addEventListener('mouseover', () => {
      item.title = item.textContent;
    });
    list.append(item);
  }
  document.body.append(list);
}

export function createLink() {
  const link = document.createElement('a');
  link.href = 'https://tensor.ru/';
  link.textContent = 'tensor';
  link.addEventListener(
    'click',
    (event) => {
      event.preventDefault();
      link.textContent += ' ' + link.href;
    },
    { once: true },
  );
  document.body.append(link);
}

export function createList() {
  const list = document.createElement('ul');
  const button = document.createElement('button');
  button.textContent = 'Добавить пункт';
  list.append(makeItem('Пункт'));
  list.addEventListener('click', (event) => {
    const item = event.target;
    if (item instanceof HTMLLIElement && item.parentElement === list) {
      item.textContent += '!';
    }
  });
  button.addEventListener('click', () => list.append(makeItem('Пункт')));
  document.body.append(list, button);
}
