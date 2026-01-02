const URL = "https://jsonplaceholder.typicode.com/todos/1";

async function getData() {
  const res = await fetch(URL);
  const data = await res.json();
  console.log(data);
}

getData();

const data = await fetch(URL).then((res) => res.json());
console.log(data);
