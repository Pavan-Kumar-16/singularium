const tasks = [];
const resultsDiv = document.getElementById('results');
const form = document.getElementById('taskForm');
const bulkInput = document.getElementById('bulkInput');
const strategyEl = document.getElementById('strategy');
const analyzeBtn = document.getElementById('analyzeBtn');

// Add a task locally
form.addEventListener('submit', (e) => {
  e.preventDefault();
  const fd = new FormData(form);

  const task = {
    id: fd.get('id'),
    title: fd.get('title'),
    due_date: fd.get('due_date') || null,
    estimated_hours: fd.get('estimated_hours')
      ? Number(fd.get('estimated_hours'))
      : null,
    importance: fd.get('importance')
      ? Number(fd.get('importance'))
      : 5,
    dependencies: fd.get('dependencies')
      ? fd.get('dependencies')
          .split(',')
          .map(x => x.trim())
          .filter(Boolean)
      : []
  };

  tasks.push(task);
  form.reset();
  renderLocalTasks();
});

// Show local tasks before analyze
function renderLocalTasks() {
  resultsDiv.innerHTML =
    `<h3>Local Tasks</h3>` +
    tasks.map(
      t => `<div class="task-preview">${t.id}: ${t.title}</div>`
    ).join('');
}

// Analyze tasks button
analyzeBtn.addEventListener('click', async () => {
  let payloadTasks = tasks.slice();

  if (bulkInput.value.trim().length > 0) {
    try {
      payloadTasks = JSON.parse(bulkInput.value);
    } catch (e) {
      alert("Invalid JSON in bulk input");
      return;
    }
  }

  if (!payloadTasks.length) {
    alert("Add at least 1 task!");
    return;
  }

  const strategy = strategyEl.value;
  resultsDiv.innerHTML = "Loading...";

  try {
    const resp = await fetch("http://127.0.0.1:8000/api/tasks/analyze/", {
      method: "POST",
      headers: {"Content-Type": "application/json"},
      body: JSON.stringify({tasks: payloadTasks, strategy})
    });

    const data = await resp.json();
    if (!resp.ok) {
      resultsDiv.innerHTML = `<pre>${JSON.stringify(data, null, 2)}</pre>`;
      return;
    }

    displayResults(data.tasks);
  } catch (err) {
    resultsDiv.innerHTML = `Error: ${err.message}`;
  }
});

// Display analyzed tasks
function displayResults(tasks) {
  tasks.sort((a,b)=>b.score - a.score);

  resultsDiv.innerHTML = tasks.map(t => {
    const levelClass = t.score >= 75
      ? 'high'
      : t.score >= 40
      ? 'medium'
      : 'low';

    return `
      <div class="task ${levelClass}">
        <h4>${t.title} (${t.id}) — Score: ${t.score}</h4>
        <small>Due: ${t.due_date || "None"} | Importance: ${t.importance} | Est.Hours: ${t.estimated_hours}</small><br>
        <details><summary>Details</summary>
        <pre>${JSON.stringify(t.explanation, null, 2)}</pre>
        </details>
      </div>
    `;
  }).join('<br>');
}
