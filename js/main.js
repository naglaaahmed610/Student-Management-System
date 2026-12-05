
class Student {


    #grade1;
    #grade2;
    #grade3;
    #attendance;



    constructor(name, grade1, grade2, grade3, attendance) {

        this.name = name;

        this.grade1 = grade1;

        this.grade2 = grade2;

        this.grade3 = grade3;

        this.attendance = attendance;

    }



    set grade1(value) {

        if (value === "" || value === null || !Number.isFinite(Number(value)) || Number(value) < 0 || Number(value) > 100) {

            throw new Error("درجة المادة الأولى يجب أن تكون بين 0 و100");

        }

        this.#grade1 = Number(value);

    }



    set grade2(value) {

        if (value === "" || value === null || !Number.isFinite(Number(value)) || Number(value) < 0 || Number(value) > 100) {

            throw new Error("درجة المادة الثانية يجب أن تكون بين 0 و100");

        }

        this.#grade2 = Number(value);

    }



    set grade3(value) {

        if (value === "" || value === null || !Number.isFinite(Number(value)) || Number(value) < 0 || Number(value) > 100) {

            throw new Error("درجة المادة الثالثة يجب أن تكون بين 0 و100");

        }

        this.#grade3 = Number(value);

    }


    set attendance(value) {

        if (value === "" || value === null || !Number.isFinite(Number(value)) || Number(value) < 0 || Number(value) > 100) {

            throw new Error("نسبة الحضور يجب أن تكون بين 0 و100");

        }

        this.#attendance = Number(value);

    }



    get grade1() {

        return this.#grade1;

    }


    get grade2() {

        return this.#grade2;

    }


    get grade3() {

        return this.#grade3;

    }


    get attendance() {

        return this.#attendance;

    }



    getAverage() {

        const grades = [

            this.#grade1,

            this.#grade2,

            this.#grade3

        ];

        let total = 0;

        for (let i = 0; i < grades.length; i++) {

            total += grades[i];

        }

        return total / grades.length;

    }

}





const studentsList = [];




const studentName = document.getElementById("studentName");

const grade1 = document.getElementById("grade1");

const grade2 = document.getElementById("grade2");

const grade3 = document.getElementById("grade3");

const attendance = document.getElementById("attendance");

const addStudentBtn = document.getElementById("addStudentBtn");

const mercyBtn = document.getElementById("mercyBtn");

const errorBox = document.getElementById("errorBox");

const studentsBox = document.getElementById("studentsBox");

const reportBox = document.getElementById("reportBox");





addStudentBtn.addEventListener("click", function() {

    try {


        const name = studentName.value.trim();

        if (name === "") {

            throw new Error("من فضلك أدخل اسم الطالب");

        }


        const student = new Student(

            name,

            grade1.value,

            grade2.value,

            grade3.value,

            attendance.value

        );



        studentsList.push(student);


        errorBox.style.display = "none";

        errorBox.textContent = "";



        studentsBox.innerHTML = "";


        for (let i = 0; i < studentsList.length; i++) {

            const item = document.createElement("div");

            item.className = "student-item";

            item.textContent = studentsList[i].name +
                " - متوسط الدرجات: " +
                studentsList[i].getAverage().toFixed(2);

            studentsBox.appendChild(item);

        }



        studentName.value = "";

        grade1.value = "";

        grade2.value = "";

        grade3.value = "";

        attendance.value = "";



        reportBox.innerHTML = "";


    }


    catch(error) {


        errorBox.style.display = "block";

        errorBox.textContent = error.message;

    }

});




mercyBtn.addEventListener("click", function() {



    const weakStudents = studentsList.filter(function(student) {

        const average = student.getAverage();

        return average >= 40 && average <= 49;

    });




    if (weakStudents.length === 0) {

        reportBox.innerHTML = `

            <div class="alert alert-warning">

                لا يوجد طلاب متعثرون يستحقون الرأفة.

            </div>

        `;

        return;

    }




    const updatedStudents = weakStudents.map(function(student) {

        return {

            name: student.name,

            newAverage: student.getAverage() + 5

        };

    });




    const totalAverage = updatedStudents.reduce(function(total, student) {

        return total + student.newAverage;

    }, 0);




    const generalAverage = totalAverage / updatedStudents.length;




    let studentsNames = "";


    for (let i = 0; i < updatedStudents.length; i++) {

        studentsNames += `

            <div class="report-item">

                اسم الطالب:

                <strong>${updatedStudents[i].name}</strong>

                <br>

                المتوسط بعد الرأفة:

                <strong>${updatedStudents[i].newAverage.toFixed(2)}</strong>

            </div>

        `;

    }



    reportBox.innerHTML = `

        <div class="alert alert-success">

            <h4 class="text-center">

                التقرير النهائي للجنة الرأفة

            </h4>

            <hr>

            <p>

                عدد الطلاب المتعثرين:

                <strong>${updatedStudents.length}</strong>

            </p>

            <h5>أسماء الطلاب:</h5>

            ${studentsNames}

            <hr>

            <p>

                المتوسط العام بعد الرأفة:

                <strong>${generalAverage.toFixed(2)}</strong>

            </p>

        </div>

    `;


});