'use strict'
const form = document.querySelector('form')
const nameInput = document.querySelector('#name')
const surnameInput = document.querySelector('#surname')
const postInput = document.querySelector('.post')
const statusInput = document.querySelectorAll('.status')
const childrenInput = document.querySelector('#children')
const btnSave = document.querySelector('.btn-save')
const tbody = document.querySelector('tbody')

let btnDelete
let workers = []

class Worker {
    constructor(name, surname, status, children) {
        this.name = name[0].toUpperCase() + name.slice(1).toLowerCase()
        this.surname = surname[0].toUpperCase() + surname.slice(1).toLowerCase()
        this.status = status
        this.children = children
    }
    test () {
        console.log('Input');
        
    }
    // get name() {
    //     return this._name[0].toUpperCase() + this._name.slice(1).toLowerCase()
    // }

    // get surname() {
    //     return this._surname[0].toUpperCase() + this._surname.slice(1).toLowerCase()
    // }
}

class Manager extends Worker {
    constructor(name, surname, status, children) {
        super(name, surname, status, children)
        this.post = 'менеджер'
        this.skills = ['внимательность', 'пунктуальность', 'организованность']
    }
}

class Developer extends Worker {
    constructor(name, surname, status, children) {
        super(name, surname, status, children)
        this.post = 'разработчик'
        this.skills = ['усидчивость', 'любознательность']
    }
}

class Designer extends Worker {
    constructor(name, surname, status, children) {
        super(name, surname, status, children)
        this.post = 'дизайнер'
        this.skills = ['рисование', 'креативность', 'чувство вкуса']
    }
}


const getStatus = () => {
    let value
    statusInput.forEach((radio) => {
        console.log(radio.checked);

        if (radio.checked) {
            value = radio.value
        }
    })
    if (value) {
        return value
    }
}

const getChildren = () => {
    if (childrenInput.checked) {
        return 'Есть'
    } else {
        return 'Нет'
    }
}

const createWorker = (event) => {
    if (postInput.value == 'manager') {
        const manager = new Manager(nameInput.value, surnameInput.value, getStatus(), getChildren())
        workers.push(manager)
    }
    if (postInput.value == 'dev') {
        const dev = new Developer(nameInput.value, surnameInput.value, getStatus(), getChildren())
        workers.push(dev)
    }
    if (postInput.value == 'designer') {
        const designer = new Designer(nameInput.value, surnameInput.value, getStatus(), getChildren())
        workers.push(designer)
    }
    render()
}

const deleteWorker = (event) => {
    let btnIndex = +event.target.getAttribute('data-id')
    workers.splice(btnIndex, 1)
    render()
}

const render = () => {
    tbody.innerHTML = ''
    workers.forEach((worker, index) => {
        tbody.insertAdjacentHTML('beforeend', `
                <tr>
                    <td>${worker.name}</td>
                    <td>${worker.surname}</td>
                    <td>${worker.post}</td>
                    <td>${worker.status}</td>
                    <td>${worker.children}</td>
                    <td>
                        <button class="btn-delete" data-id="${index}">Удалить</button>
                    </td>
                </tr>
            `
        )
    })
    btnDelete = document.querySelectorAll('.btn-delete')
    btnDelete.forEach(btn => {
        btn.addEventListener('click', deleteWorker)
    })
    localStorage.data = JSON.stringify(workers)
}


form.addEventListener('submit', createWorker)

if (localStorage.length !== 0) {
    workers = JSON.parse(localStorage.getItem('data'))
    render()
}

