const API_URL = "/tareas"; 
const lista = document.getElementById("lista");

async function getTareas() {
    const res = await fetch(`${API_URL}/tarea`);
    const { data } = await res.json();
    lista.innerHTML = "";
    data.forEach(t => {
        const li = document.createElement("li");
        li.innerHTML = `
            <div class="${t.completed ? 'completed' : ''}">
                <strong>${t.title}</strong>
                <p>${t.description}</p>
            </div>
            <div class="actions">
                <button onclick="updateTarea(${t.id}, ${t.completed})">✓</button>
                <button class="btn-del" onclick="deleteTarea(${t.id})">✕</button>
            </div>
        `;
        lista.appendChild(li);
    });
}

async function addTarea() {
    const title = document.getElementById("title").value;
    const description = document.getElementById("description").value;
    if (!title || !description) return;
    await fetch(`${API_URL}/add-tarea`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ title, description, completed: false })
    });
    getTareas();
}

async function updateTarea(id, estado) {
    await fetch(`${API_URL}/tarea/${id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ completed: !estado })
    });
    getTareas();
}

async function deleteTarea(id) {
    await fetch(`${API_URL}/tarea/${id}`, { method: 'DELETE' });
    getTareas();
}

document.getElementById("btn-add").addEventListener("click", addTarea);
document.getElementById("btn-refresh").addEventListener("click", getTareas);
getTareas();