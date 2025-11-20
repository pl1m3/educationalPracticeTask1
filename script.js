const nameReg = document.getElementById("nameReg")
const surnameReg = document.getElementById("surnameReg")
const loginReg = document.getElementById("loginReg")
const passwordReg = document.getElementById("passwordReg")
const loginAvt = document.getElementById("loginAvt")
const passwordAvt = document.getElementById("passwordAvt")
const addReg = document.getElementById("addReg")
const addAvt = document.getElementById("addAvt")
const formReg = document.getElementById("formReg")
const formAvt = document.getElementById("formAvt")
const greatReg = document.getElementById("greatReg")
const headerReg = document.getElementById("headerReg")
const headerAvt = document.getElementById("headerAvt")

const studentsArr = []


function valid() {
    if (nameReg.value === '' || surnameReg.value === '' || loginReg.value === '' || passwordReg.value === '') {
        alert("Все поля должны быть заполнены")

    }
    else if (passwordReg.value.length < 6) {
        alert("Пароль должен быть не меньше 6 символов")
    }
    else {
        alert("Вы успешно зарегестрированы")
        addStudent()
    }
}

function clearForm() {
    nameReg.value = '',
        surnameReg.value = '',
        loginReg.value = '',
        passwordReg.value = ''
}

addReg.addEventListener("click", (e) => {
    e.preventDefault()
    valid()
    clearForm()
})

function addStudent() {
    const student = {
        name: nameReg.value,
        surname: surnameReg.value,
        login: loginReg.value,
        password: passwordReg.value
    }
    studentsArr.push(student)
    console.log(studentsArr)
}


function avt() {
    // if(studentsArr.login === loginAvt.value){
    //     alert("Вы успешно вошли в аккаунт")
    // }
    if (studentsArr.some(user => user.login === loginAvt.value)) {
        alert("Вы успешно вошли в аккаунт")
        saveToLocalStorage()
        great()

    }
    else {
        alert("Пользователь не найден, зарегистрируйтесь")
        openReg()
    }
}

addAvt.addEventListener("click", (e) => {
    e.preventDefault()
    avt()
    clearForm()
})


function great() {
    const helloStudent = studentsArr.find(user => user.login === loginAvt.value)
    console.log(helloStudent)
    formAvt.style.display = "none",
        formReg.style.display = "none",
        headerAvt.style.display = "none",
        headerReg.style.display = "none"
    greatReg.textContent = `Добрый день, ${helloStudent.name}`
}

function saveToLocalStorage() {
    localStorage.setItem('item', JSON.stringify(studentsArr))
}


function openReg() {
    formReg.style.display = "flex",
        headerReg.style.display = "block",
        headerAvt.style.display = "none",
        formAvt.style.display = "none"
}

function openAvt() {
    formReg.style.display = "none",
        headerReg.style.display = "none",
        headerAvt.style.display = "block",
        formAvt.style.display = "flex"
}