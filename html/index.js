
// bu jarayon malumotlarni storagega saqlashda qulaniladigan logika yani malumot bulsa shu malumotni qaytaradi aks holda array qaytaradi 
let TODOS = JSON.parse(localStorage.getItem('list')) || []


const NEWTODO = document.querySelector('.addtotask')
const modal = document.querySelector('.modal')
const editModal = document.querySelector('.edit-modal')
const overlay = document.querySelector('.overlay')
const Save = document.querySelector('.save')
const form = document.querySelector('.form')
const BTN = document.querySelector('.btn')
const TodoCont = document.querySelector('.item-cont')
const change = document.querySelector('.change')
const formEdit = document.querySelector('.form-edit')



let editItem
// console.log(NEWTODO, modal, overlay, form);

NEWTODO.addEventListener('click', () => {
    modal.classList.add('show')
    overlay.classList.add('overlay-show')
})

Save.addEventListener('click', () => {
    modal.classList.remove('show')
    overlay.classList.remove('overlay-show')
})



//  bu qism ham huhim hisoblanadi  agar todosda lalumotlar bulsa show funksiyasi chaqiriladi va todos malumotlari desplayga chiqadi 
if (TODOS.length) (
    ShowTodos()
)
// bu qism esa malumotlarni loaclstragega saqlash da qullaniladi va shu kurinishda malumotlarni saqlaymiz 
function SETLOCAL() {
    localStorage.setItem('list', JSON.stringify(TODOS))
}


//  bu qism malumotlarni dinamik  holatda uchirish da qullaniladi  yani harbir bosilgan elementni id olinadi  va todos filter qilinadi filter qilingan elementni indexsi id bilan tugri kelsa shu malumot uchiriladi yani filter shartga mos kelmagan elementni uz arrayiga saqlamaydi va filter tengalangan qiymat bilan todosni tenglab turib kiyin setlocal va showtodos qilshi lozim bu eng muhim qismlari hisoblanadi  {arrayda xar qanday uzgarsh qilishdan qatiy nazar  setlocal showtodos qilish kerak }
function Deleted(id) {
    alert("Ma'lumot uchirilmoqda")
    const newDotos = TODOS.filter((i, index) => {
        return id !== index
    })
    TODOS = newDotos
    SETLOCAL()
    ShowTodos()
    console.log(TODOS);


}


function Showedit(id) {
    editItem = id


    overlay.classList.add('overlay-show')
    editModal.classList.add('showedit')
}


// bu qism elememntni bajarilishiga javobberadi  yani elementni ustiga ondblclick bulganda todosni map qilinadi va item,index lari olinadi va shart quyiladi elementni idsi bilan mapni idsi tugri kelsa  return da {} return qilinadi va obj ichida item nusha olinadi va complatedni quymati uzgartiriladi     agar shart mos kelmasa returnda {...item}ning uzi qaytarilib yuboriladi va eng muhimi mapga tenglangan qiymat todos bilan ham tenglanadi va setlocal , showtodos chaqiriladi 
function compalted(id) {
    const setCompalted = TODOS.map((item, index) => {

        if (id == index) {
            return { ...item, complated: item.complated == true ? false : true }
        } else {
            return { ...item }
        }
    })

    TODOS = setCompalted
    SETLOCAL()
    ShowTodos()
}

function ShowTodos() {
    TodoCont.innerHTML = ''
    TODOS.forEach((item, index) => {
        TodoCont.innerHTML +=
            `
     <div ondblclick="compalted(${index})"  class="item  product  ${item.complated == true ? 'complated' : ''}" >
       <div class="todo-txt">
           <p> ${item.name}</p>
       </div>
           <div class="btn">
             <span> ${item.time}</span>
             <button class="edit" onclick="Showedit(${index})">edit</button>
             <button class="delete" onclick="Deleted(${index})">delete</button>
           </div>

      </div>
    `
    })
}






form.addEventListener('submit', (e) => {
    e.preventDefault()
    if (form['name'].value.trim()) {
        let InputValue = form['name'].value.trim()

        todoOBJ = {
            name: InputValue,
            time: new Date().toLocaleDateString(),
            complated: false

        }
        TODOS.push(todoOBJ)

        SETLOCAL()
        ShowTodos()

    } else {
        alert('Iltimos nimadur kiriting ')

    }
    form.reset()

})


formEdit.addEventListener('submit', (e) => {
    e.preventDefault()


    if (formEdit['edit'].value.trim()) {
        let editForm = formEdit['edit'].value.trim()

        todoOBJ = {
            name: editForm,
            time: new Date().toLocaleDateString(),
            complated: false

        }
        TODOS.splice(editItem, 1, todoOBJ)

        SETLOCAL()
        ShowTodos()

    } else {
        alert('Iltimos nimadur kiriting ')

    }
    form.reset()

    formEdit.reset()
    editModal.classList.remove('showedit')
    overlay.classList.remove('overlay-show')
})






