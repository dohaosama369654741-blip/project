class Student {
  constructor(id, name, grades, attendance) {
    this.id = id;
    this.name = name;
    this.grades = grades;
    this.attendance = attendance;
  }

  getAverage() {
    return this.grades.reduce((a, b) => a + b, 0) / this.grades.length;
  }

  getGrade() {
    const av = this.getAverage();
    if (av >= 90) return 'A';
    else if (av >= 80) return 'B';
    else if (av >= 70) return 'C';
    else if (av >= 60) return 'D';
    else if (av >= 50) return 'E';
    else return 'F';
  }

  getFinalResult() {
    if (this.getAverage() >= 50 && this.attendance >= 75) return 'ناجح';
    else return 'يحتاج مراجعة';
  }
}

const studentsList = [
  new Student(1, 'ايه', [88, 92, 85], 96),
  new Student(2, 'عبدارحمن', [75, 68, 72], 80),
  new Student(3, 'صفيه', [45, 42, 48], 88),
  new Student(4, 'ضحى', [40, 44, 41], 90),
];

// عرض جميع الطلاب في الصفحة
const allListEl = document.getElementById('all-list');
studentsList.forEach(s => {
  const li = document.createElement('li');
  li.textContent = `ID: ${s.id} | ${s.name} | متوسط: ${s.getAverage().toFixed(2)} | تقدير: ${s.getGrade()} | نتيجة: ${s.getFinalResult()}`;
  allListEl.appendChild(li);
});

// فلترة الطلاب المتعثرين
const failedStudents = studentsList.filter(s => {
  const a = s.getAverage();
  return a >= 40 && a <= 49;
});
document.getElementById('failed-names').textContent = failedStudents.map(s => s.name).join('، ');

// تطبيق درجات الرأفة
const afterRafa = failedStudents.map(s => {
  const ng = s.grades.map(g => Math.min(100, g + 5));
  return new Student(s.id, s.name, ng, s.attendance);
});

const rafaListEl = document.getElementById('rafa-list');
afterRafa.forEach(s => {
  const li = document.createElement('li');
  li.textContent = `${s.name} | جديد: ${s.getAverage().toFixed(2)} | ${s.getFinalResult()}`;
  rafaListEl.appendChild(li);
});

// حساب المتوسط العام
const updatedStudentsList = studentsList.map(original => {
  const adjusted = afterRafa.find(f => f.id === original.id);
  return adjusted ? adjusted : original;
});

const totalGeneralSum = updatedStudentsList.reduce((acc, s) => acc + s.getAverage(), 0);
const finalGeneralAvg = totalGeneralSum / updatedStudentsList.length;

document.getElementById('final-avg-text').textContent = `متوسط العام لجميع الطلاب بعد التعديل: ${finalGeneralAvg.toFixed(2)}`;