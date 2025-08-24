const api = 'http://localhost:3001/api/entries';

const entryForm = document.getElementById('entryForm');
const entriesList = document.getElementById('entriesList');
const dateInput = document.getElementById('date');

dateInput.valueAsDate = new Date();

function loadEntries() {
  fetch(`${api}/${dateInput.value}`)
    .then(res => res.json())
    .then(entries => {
      entriesList.innerHTML = '';
      entries.forEach(entry => {
        const li = document.createElement('li');
        li.innerHTML = `
          <b>${entry.description}</b> - $${entry.amount.toFixed(2)} [${entry.type}]
          <button class="edit-btn" onclick="editEntry('${entry._id}', '${entry.description}', ${entry.amount}, '${entry.type}')">Edit</button>
          <button class="delete-btn" onclick="deleteEntry('${entry._id}')">Delete</button>
        `;
        entriesList.appendChild(li);
      });
    });
}

entryForm.onsubmit = e => {
  e.preventDefault();
  const entry = {
    date: dateInput.value,
    description: entryForm.description.value,
    amount: parseFloat(entryForm.amount.value),
    type: entryForm.type.value,
  };
  fetch(api, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(entry),
  }).then(() => {
    entryForm.reset();
    dateInput.valueAsDate = new Date();
    loadEntries();
  });
};

dateInput.onchange = loadEntries;
window.editEntry = function(id, description, amount, type) {
  entryForm.description.value = description;
  entryForm.amount.value = amount;
  entryForm.type.value = type;
  entryForm.onsubmit = function(e) {
    e.preventDefault();
    fetch(`${api}/${id}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        date: dateInput.value,
        description: entryForm.description.value,
        amount: parseFloat(entryForm.amount.value),
        type: entryForm.type.value,
      }),
    }).then(() => {
      entryForm.reset();
      entryForm.onsubmit = defaultSubmit;
      loadEntries();
    });
  };
};
const defaultSubmit = entryForm.onsubmit;

window.deleteEntry = function(id) {
  fetch(`${api}/${id}`, { method: 'DELETE' }).then(loadEntries);
};

loadEntries();