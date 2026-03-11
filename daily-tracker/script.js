let activities = JSON.parse(localStorage.getItem("activities")) || [];

function saveData() {
    localStorage.setItem("activities", JSON.stringify(activities));
}

function render() {
    let list = document.getElementById("activityList");
    list.innerHTML = "";

    let completed = 0;

    activities.forEach((item, index) => {
        if (item.done) completed++;

        let li = document.createElement("li");

        li.innerHTML = `
            <div>
                <input type="checkbox" ${item.done ? "checked" : ""} 
                       onchange="toggleDone(${index})">
                <span style="${item.done ? 'text-decoration:line-through; opacity:0.7' : ''}">
                    ${item.name}
                </span>
            </div>
            <button onclick="removeActivity(${index})">❌</button>
        `;

        list.appendChild(li);
    });

    let total = activities.length;
    let percent = total ? Math.round((completed / total) * 100) : 0;

    document.getElementById("progressText").innerText =
        `Progress: ${completed}/${total} completed (${percent}%)`;
}

function addActivity() {
    let input = document.getElementById("activity");
    let value = input.value.trim();
    if (value === "") return;

    activities.push({ name: value, done: false });
    saveData();
    render();
    input.value = "";
}

function toggleDone(index) {
    activities[index].done = !activities[index].done;
    saveData();
    render();
}

function removeActivity(index) {
    activities.splice(index, 1);
    saveData();
    render();
}

render();