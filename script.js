function addTask(button) {
  const day = button.parentElement;
  const input = day.querySelector("input");
  const list = day.querySelector("ul");

  if (input.value.trim() === "") return;

  const li = document.createElement("li");

  li.innerHTML = `
    ${input.value}
    <button onclick="this.parentElement.remove()">❌</button>
  `;

  list.appendChild(li);
  input.value = "";
}