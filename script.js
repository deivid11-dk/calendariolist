const habitsList = [
    "Arrumar cama",
    "Higiene pessoal",
    "Comer fruta",
    "Beber água",
    "Sem refrigerante",
    "Estudo TI",
    "Inglês",
    "Corrida",
    "Jantar",
    "Anotar algo novo aprendido"
];

const calendar = document.getElementById("calendar");
const monthYear = document.getElementById("monthYear");
const habitsDiv = document.getElementById("habits");
const completed = document.getElementById("completed");

let currentDate = new Date();
let selectedDate = null;

function createDateKey(year, month, day){
    return `${year}-${month+1}-${day}`;
}

function renderCalendar(){

    calendar.innerHTML = "";

    const year = currentDate.getFullYear();
    const month = currentDate.getMonth();

    const firstDay = new Date(year, month, 1).getDay();

    const daysInMonth =
        new Date(year, month + 1, 0).getDate();

    monthYear.textContent =
        currentDate.toLocaleDateString(
            "pt-BR",
            {
                month:"long",
                year:"numeric"
            }
        );

    for(let i=0;i<firstDay;i++){

        const empty =
            document.createElement("div");

        calendar.appendChild(empty);
    }

    for(let day=1; day<=daysInMonth; day++){

        const dayElement =
            document.createElement("div");

        dayElement.classList.add("day");

        dayElement.textContent = day;

        const today = new Date();

        if(
            day === today.getDate() &&
            month === today.getMonth() &&
            year === today.getFullYear()
        ){
            dayElement.classList.add("today");
        }

        dayElement.addEventListener(
            "click",
            () => {

                document
                .querySelectorAll(".day")
                .forEach(d => {
                    d.classList.remove("selected");
                });

                dayElement.classList.add(
                    "selected"
                );

                selectedDate =
                    createDateKey(
                        year,
                        month,
                        day
                    );

                loadHabits();
            }
        );

        calendar.appendChild(dayElement);
    }
}

function loadHabits(){

    if(!selectedDate) return;

    document
    .getElementById(
        "selectedDateTitle"
    ).textContent =
        "Dia: " + selectedDate;

    habitsDiv.innerHTML = "";

    let savedData =
        JSON.parse(
            localStorage.getItem(
                selectedDate
            )
        ) || {};

    let completedCount = 0;

    habitsList.forEach(habit => {

        const label =
            document.createElement("label");

        const checkbox =
            document.createElement("input");

        checkbox.type = "checkbox";

        checkbox.checked =
            savedData[habit] || false;

        if(checkbox.checked){
            completedCount++;
        }

        checkbox.addEventListener(
            "change",
            () => {

                savedData[habit] =
                    checkbox.checked;

                localStorage.setItem(
                    selectedDate,
                    JSON.stringify(savedData)
                );

                loadHabits();
            }
        );

        label.appendChild(checkbox);

        label.append(
            " " + habit
        );

        habitsDiv.appendChild(label);

    });

    completed.textContent =
        `Hábitos concluídos: ${completedCount}/${habitsList.length}`;
}

document
.getElementById("prevMonth")
.addEventListener(
    "click",
    () => {

        currentDate.setMonth(
            currentDate.getMonth() - 1
        );

        renderCalendar();
    }
);

document
.getElementById("nextMonth")
.addEventListener(
    "click",
    () => {

        currentDate.setMonth(
            currentDate.getMonth() + 1
        );

        renderCalendar();
    }
);

document
.querySelectorAll(".extra")
.forEach(checkbox => {

    const id =
        checkbox.dataset.id;

    checkbox.checked =
        localStorage.getItem(
            "extra-" + id
        ) === "true";

    checkbox.addEventListener(
        "change",
        () => {

            localStorage.setItem(
                "extra-" + id,
                checkbox.checked
            );
        }
    );
});

renderCalendar();