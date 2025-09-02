/*
class Persona {
    constructor(nombre, dni, edad){
        this.nombre = nombre
        this.dni = dni
        this.edad = edad
    }
    datos(){
        return `Nombre: ${this.nombre} DNI: ${this.dni} Edad: ${this.edad}`
    }
}

function enviar() {
    let nombre = document.getElementById("nombre").value
    let dni = document.getElementById("dni").value
    let edad = document.getElementById("edad").value
    
    let persona = new Persona(nombre, dni, edad)

    console.log(persona)
    
    let li = document.createElement("li")
    li.textContent = persona.datos()
    ul.appendChild(li)
}

let boton = document.querySelector("#enviar")

let ul = document.querySelector("#listado")

boton.addEventListener("click", ()=>{
    enviar()
})
*/

class Persona {
    constructor(nombre, dni, edad) {
        this.nombre = nombre
        this.dni = dni
        this.edad = edad
        this.productos = []
    }
    subtotal() {
        let acum = 0
        this.productos.forEach(x => {
            acum = acum + x.precio
        })
        return acum * (1.21)
    }
    agregarProducto(producto) {
        this.productos.push(producto)
    }
    eliminarProducto(producto) {
        let indice = this.productos.findIndex(p => p === producto)
        this.productos.splice(indice, 1)
    }
    reset() {
        this.productos = []
    }
    datos() {
        return `Nombre: ${this.nombre} DNI: ${this.dni} Edad: ${this.edad}`
    }
}

class Producto {
    constructor(id, nombre, marca, descripcion, precio, stock) {
        this.id = id
        this.nombre = nombre
        this.marca = marca
        this.descripcion = descripcion
        this.precio = precio
        this.stock = stock
    }

    mostrarInfo() {
        return `ID: ${this.id} Nombre: ${this.nombre} Marca: ${this.marca} Descripcion: ${this.descripcion} Precio: ${this.precio} Stock: ${this.stock}`
    }
}

let persona1 = new Persona("Juancito", 477934953, 19)

let listaProductos = [
    new Producto(1, "Arroz", "Susarelli", "fino largo", 2000, 20),
    new Producto(2, "Arroz", "Gallo", "fino largo", 2500, 30),
    new Producto(3, "Fideo", "Mattarazzo", "moñito", 1000, 50)
]

let botonCrearProducto = document.querySelector("#boton-crear")
botonCrearProducto.addEventListener("click", function (e) {
    e.preventDefault()
    productAdd()
    mostrarProductos()
})

let errorCampo = document.querySelector("#error")
let errorId = document.querySelector("#errorId")
let errorName = document.querySelector("#errorName")
let errorMark = document.querySelector("#errorMark")
let errorDescrip = document.querySelector("#errorDescrip")
let errorPrice = document.querySelector("#errorPrice")
let errorStock = document.querySelector("#errorStock")

function productAdd() {
    const id = document.querySelector("#productId").value
    const productName = document.querySelector("#productName").value
    const productMark = document.querySelector("#productMark").value
    const productDescrip = document.querySelector("#productDescrip").value
    const productPrice = document.querySelector("#productPrice").value
    const productStock = document.querySelector("#productStock").value
    if (id !== "" && productName !== "" && productMark !== "" && productDescrip !== "" && productPrice !== "" && productStock > 0) {
        errorId.textContent = ""
        errorName.textContent = ""
        errorMark.textContent = ""
        errorDescrip.textContent = ""
        errorPrice.textContent = ""
        errorStock.textContent = ""
        errorCampo.classList.remove("text-danger")
        errorCampo.textContent = "Producto creado con exito"
        errorCampo.classList.add("text-success")
        let product = new Producto(id, productName, productMark, productDescrip, productPrice, productStock)
        listaProductos.push(product)
    } else {
        errorCampo.textContent = "Algunos campos son requeridos o inexistentes"
        errorCampo.classList.add("text-danger")
        if (id == "") {
            errorId.textContent = "Campo requerido"
            errorId.classList.add("text-danger")
        } else {
            errorId.textContent = ""
        }
        if (productName == "") {
            errorName.textContent = "Campo requerido"
            errorName.classList.add("text-danger")
        } else {
            errorName.textContent = ""
        }
        if (productMark == "") {
            errorMark.textContent = "Campo requerido"
            errorMark.classList.add("text-danger")
        } else {
            errorMark.textContent = ""
        }
        if (productDescrip == "") {
            errorDescrip.textContent = "Campo requerido"
            errorDescrip.classList.add("text-danger")
        }
        else {
            errorDescrip.textContent = ""
        }
        if (productPrice == "") {
            errorPrice.textContent = "Campo requerido"
            errorPrice.classList.add("text-danger")
        } else {
            errorPrice.textContent = ""
        }
        if (productStock == "") {
            errorStock.textContent = "Campo requerido"
            errorStock.classList.add("text-danger")
        } else {
            errorStock.textContent = ""
        }
    }
}

function cargarDatos(prod) {
    document.querySelector("#productId").value = prod.id
    document.querySelector("#productName").value = prod.nombre
    document.querySelector("#productMark").value = prod.marca
    document.querySelector("#productDescrip").value = prod.descripcion
    document.querySelector("#productPrice").value = prod.precio
    document.querySelector("#productStock").value = prod.stock
    console.log(prod)
    modificarProducto (prod)
}

function modificarProducto(producto){
    const indice = listaProductos.indexOf(producto)
    const id = document.querySelector("#productId").value
    const productName = document.querySelector("#productName").value
    const productMark = document.querySelector("#productMark").value
    const productDescrip = document.querySelector("#productDescrip").value
    const productPrice = document.querySelector("#productPrice").value
    const productStock = document.querySelector("#productStock").value
    let productoModificado = new Producto (id, productName, productMark, productDescrip, productPrice, productStock)
    listaProductos.splice(indice,1,productoModificado)
}

let botonupDate = document.querySelector("#boton-update")
botonupDate.addEventListener("click", function() {
    modificarProducto()
    mostrarProductos()
})

function mostrarProductos() {
    if (fila.innerHTML !== "") {
        fila.innerHTML = ""
    }
    filtrodevuelto.forEach(x => {
        let columna = document.createElement("div")
        columna.classList.add("col-4")
        let card = document.createElement("div")
        card.classList.add("card")
        card.style = "background-color: rgba(0, 9, 36, 1);" //color de fondo de la card
        let img = document.createElement("img")
        img.classList.add("card-img-top")
        img.src = "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSyuNi5G8axu_oqkAfwKd1wAtqN8YObLgW9Mw&s"
        img.alt = "productos de almacen"
        card.appendChild(img)
        let cardBody = document.createElement("div")
        cardBody.classList.add("card-body")
        let titulo = document.createElement("h5")
        titulo.textContent = `${x.nombre} - ${x.marca}`
        titulo.classList.add("card-title")
        titulo.style = "color: white;" //color del titulo
        cardBody.appendChild(titulo)
        let p = document.createElement("p")
        p.classList.add("card-text")
        p.textContent = `${x.descripcion}`
        p.style = "color: white;" //color de la descripcion
        cardBody.appendChild(p)
        let p1 = document.createElement("p")
        p1.classList.add("card-text")
        p1.textContent = `Precio: $${x.precio} - Stock: ${x.stock}`
        p1.style = "color: white;" //color del precio y stock
        cardBody.appendChild(p1)
        //boton add
        let button = document.createElement("button")
        button.classList.add("btn")
        button.classList.add("btn-info")

        button.textContent = "Add"
        button.addEventListener("click", function () {
            persona1.agregarProducto(x)
            console.log(persona1.productos)
            mostrar()
        })

        //boton actualizar
        let buttonUpdate = document.createElement("button")
        buttonUpdate.classList.add("btn")
        buttonUpdate.classList.add("btn-info")
        buttonUpdate.style = "margin-left: 10px;"
        buttonUpdate.textContent = "Update"
        buttonUpdate.addEventListener("click", function () {
            cargarDatos(x)
            mostrar()
        })

        cardBody.append(button, buttonUpdate)
        card.appendChild(cardBody)
        columna.appendChild(card)
        fila.appendChild(columna)
    })
}

function filtro(prop, val) {
    let retorno
    if (prop == "todos") {
        retorno = listaProductos
    } else {
        if (prop == "marca") {
            retorno = listaProductos.filter(x => x.marca == val)
        } else {
            if (prop == "nombre") {
                retorno = listaProductos.filter(x => x.nombre == val)
            } else {
                if (prop == "precio") {
                    val == parseFloat(val)
                    retorno = listaProductos.filter(x => x.precio >= 0 && x.precio <= val)
                } else {
                    retorno = []
                }
            }
        }
    }
    return retorno
}

let contenedor = document.querySelector("#contenedor")
let fila = document.createElement("div")
let subtotal = document.querySelector("#subtotal")
let propiedad //etiqueta para los filtros
let valor //etiqueta para los filtros
let botonfiltro = document.querySelector("#aplicarfiltro")
let filtrodevuelto
botonfiltro.addEventListener("click", function () {
    propiedad = document.querySelector("#propiedad").value
    valor = document.querySelector("#valor").value
    filtrodevuelto = filtro(propiedad, valor)
    mostrarProductos()
})

fila.classList.add("row")

contenedor.appendChild(fila)

let personas = []

let tbody = document.querySelector("#tbody")

/*
function enviar() {
    let nombre = document.getElementById("nombre").value
    let dni = document.getElementById("dni").value
    let edad = document.getElementById("edad").value

    let persona = new Persona(nombre, dni, edad)

    personas.push(persona)

    console.log(persona)

    //let li = document.createElement("li")
    //li.textContent = persona.datos()
    //ul.appendChild(li)

    //Validar si existen datos previos
    if (tbody.innerHTML !== "") {
        tbody.innerHTML = ""
    }

    personas.forEach(p => {
        let tr = document.createElement("tr")
        let td1 = document.createElement("td")
        td1.textContent = p.nombre
        tr.appendChild(td1)
        let td2 = document.createElement("td")
        td2.textContent = p.dni
        tr.appendChild(td2)
        let td3 = document.createElement("td")
        td3.textContent = p.edad
        tr.appendChild(td3)
        tbody.appendChild(tr)
    })
}
*/

function mostrar() {
    /*
    let nombre = document.getElementById("nombre").value
    let dni = document.getElementById("dni").value
    let edad = document.getElementById("edad").value

    let persona = new Persona(nombre, dni, edad)

    personas.push(persona)

    console.log(persona)
    */

    /*
    let li = document.createElement("li")
    li.textContent = persona.datos()
    ul.appendChild(li)
    */

    //Validar si existen datos previos
    if (tbody.innerHTML !== "") {
        tbody.innerHTML = ""
    }

    if (subtotal.innerHTML !== 0) {
        subtotal.textContent = 0
    }

    persona1.productos.forEach(p => {
        let tr = document.createElement("tr")
        let td1 = document.createElement("td")
        td1.textContent = p.nombre
        tr.appendChild(td1)
        let td2 = document.createElement("td")
        td2.textContent = p.marca
        tr.appendChild(td2)
        let td3 = document.createElement("td")
        td3.textContent = p.descripcion
        tr.appendChild(td3)
        let td4 = document.createElement("td")
        td4.textContent = `$${p.precio}`
        tr.appendChild(td4)
        let td5 = document.createElement("td")
        td5.textContent = p.stock
        tr.appendChild(td5)
        //Creacion del boton eliminar
        let td6 = document.createElement("td")
        let buttonEliminar = document.createElement("button")
        buttonEliminar.classList.add("btn")
        buttonEliminar.classList.add("btn-danger")
        let icono = document.createElement("i")
        icono.classList.add("bi")
        icono.classList.add("bi-x-square")
        buttonEliminar.appendChild(icono)
        //agregar el evento al boton eliminar
        buttonEliminar.addEventListener("click", function () {
            persona1.eliminarProducto(p)
            mostrar()
        })
        td6.appendChild(buttonEliminar)
        tr.appendChild(td6)
        tbody.appendChild(tr)

        subtotal.textContent = persona1.subtotal()
    })
}

let botonReset = document.querySelector("#reset")
let iconoReset = document.createElement("i")
iconoReset.classList.add("bi")
iconoReset.classList.add("bi-trash3")
botonReset.appendChild(iconoReset)
botonReset.addEventListener("click", function () {
    persona1.reset()
    mostrar()
})

let ul = document.querySelector("#listado")

/*
boton.addEventListener("click", () => {
    enviar()
})
*/