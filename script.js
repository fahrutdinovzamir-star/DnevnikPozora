const grades = [
  { subject: "Математика", grade: 2 },
  { subject: "Русский язык", grade: 2 },
  { subject: "Физкультура", grade: 5 },
  { subject: "Биология", grade: 3 },
  { subject: "История", grade: 4 }
];

function calculateAverage() {
  const total = grades.reduce(
    (sum, item) => sum + item.grade, 0
  );

  const average = total / grades.length;

  document.getElementById("average").textContent =
    average.toFixed(1);
}

calculateAverage();

console.log("ДНЕВНИК ПОЗОРА ЗАПУЩЕН 💀");
