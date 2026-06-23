const selecDimension = document.getElementById("select-dimension-arreglo")
const btnCargarVector = document.getElementById("btn-cargar-vector")
const btnVaciarVector = document.getElementById("btn-vaciar-vector")
const btnPresentarVector = document.getElementById("btn-presentar-vector")
const btnNumeroMayor = document.getElementById("btn-numero-mayor")
const btnNumeroMenor = document.getElementById("btn-numero-menor")
const btnPromedio = document.getElementById("btn-promedio-vector")
const btnProducto = document.getElementById("btn-producto-vector")
const btnCalcularModa = document.getElementById("btn-calcular-moda")
const btnCalcularMedia = document.getElementById("btn-calcular-media")
const btnCalcularMediana = document.getElementById("btn-calcular-mediana")
const tableTbody = document.querySelector("#id-table-vector-numerico > tbody")
const txtRespuesta = document.getElementById("id-txt-respuesta")
const btnOrdenarSeleccion = document.getElementById("btn-ordenar-seleccion")
const btnOrdenarBurbuja = document.getElementById("btn-ordenar-burbuja")
const selectOrden = document.getElementById("id-select-orden")
const btnOrdenarInsercion = document.getElementById("btn-ordenar-insercion")
const btnOrdenarFusion = document.getElementById("btn-ordenar-fusion")
const btnBusquedaSecuencial = document.getElementById("btn-busqueda-secuencial")
const btnBusquedaBinaria = document.getElementById("btn-busqueda-binaria")
const txtValorBusqueda = document.getElementById("id-valor-busqueda")
const btnInvertirVector = document.getElementById("btn-invertir-vector")
const btnEliminarDuplicados = document.getElementById("btn-eliminar-duplicados")
const btnRotarVector = document.getElementById("btn-rotar-vector")
const btnIntercambiarElementos = document.getElementById("btn-intercambiar-elementos")
const txtNumeroRotaciones = document.getElementById("id-numero-rotaciones")
const radioIzquierda = document.getElementById("id-radio-izquierda")
const radioDerecha = document.getElementById("id-radio-derecha")
const txtPosicionUno = document.getElementById("id-posicion-uno")
const txtPosicionDos = document.getElementById("id-posicion-dos")

const NUM_MAXIMO_RANDOM = 100

let vector = []

btnCargarVector.addEventListener("click", function(e){
    const dimension = selecDimension.value
    vaciarVector()
    cargarVector(dimension)
})

btnVaciarVector.addEventListener("click", function(e){
    vaciarVector()
    presentarVector()
})

btnPresentarVector.addEventListener("click", function(e){
    presentarVector()
})

btnNumeroMayor.addEventListener("click", function(e){
    txtRespuesta.value = fnBuscarNumeroMayor()
})

btnNumeroMenor.addEventListener("click", function(e){
    txtRespuesta.value = fnBuscarNumeroMenor()
})

btnPromedio.addEventListener("click", function(e){
    txtRespuesta.value = fnCalcularPromedio()
})

btnProducto.addEventListener("click", function(e){
    txtRespuesta.value = fnCalcularProducto()
})

btnCalcularModa.addEventListener("click", function(e){
    txtRespuesta.value = fnCalcularModa()
})

btnCalcularMedia.addEventListener("click", function(e){
    txtRespuesta.value = fnCalcularMedia()
})

btnCalcularMediana.addEventListener("click", function(e){
    txtRespuesta.value = fnCalcularMediana()
})

btnOrdenarSeleccion.addEventListener("click", function(e){
    const orden = selectOrden.value
    if(orden == "ASC"){
        fnOrdenarSeleccionASC()
    }
    else{
        fnOrdenarSeleccionDESC()
    }
    presentarVector()
    txtRespuesta.value = "Vector ordenado por Seleccion"
})

btnOrdenarBurbuja.addEventListener("click", function(e){
    const orden = selectOrden.value
    if(orden == "ASC"){
        fnOrdenarBurbujaASC()
    }
    else{
        fnOrdenarBurbujaDESC()
    }
    presentarVector()
    txtRespuesta.value = "Vector ordenado por Burbuja"
})

btnOrdenarInsercion.addEventListener("click", function(e){
    const orden = selectOrden.value
    if(orden == "ASC"){
        fnOrdenarInsercionASC()
    }
    else{
        fnOrdenarInsercionDESC()
    }
    presentarVector()
    txtRespuesta.value = "Vector ordenado por Insercion"
})

btnOrdenarFusion.addEventListener("click", function(e){
    fnOrdenarFusion()
    presentarVector()
    txtRespuesta.value = "Vector ordenado por Fusion"
})

btnBusquedaSecuencial.addEventListener("click", function(e){
    txtRespuesta.value = fnBusquedaSecuencial()
})

btnBusquedaBinaria.addEventListener("click", function(e){
    txtRespuesta.value = fnBusquedaBinaria()
})

btnInvertirVector.addEventListener("click", function(e){
    fnInvertirVector()
    presentarVector()
    txtRespuesta.value = "Vector invertido"
})

btnEliminarDuplicados.addEventListener("click", function(e){
    fnEliminarDuplicados()
    presentarVector()
    txtRespuesta.value = "Duplicados eliminados"
})

btnRotarVector.addEventListener("click", function(e){
    fnRotarVector()
    presentarVector()
    txtRespuesta.value = "Vector rotado"
})

btnIntercambiarElementos.addEventListener("click", function(e){
    fnIntercambiarElementos()
    presentarVector()
    txtRespuesta.value = "Elementos intercambiados"
})

function cargarVector(dimension){
    for(let i = 0; i < dimension; i++){
        const numero = Math.ceil(Math.random() * NUM_MAXIMO_RANDOM)
        vector[i] = numero
    }
}

function vaciarVector(){
    vector = []
}

function presentarVector(){
    let contador = 0
    let str = ""
    while(contador < 2){
        str += "<tr>"
        for(let i = 0; i < vector.length; i++){
            if(contador == 0){
                str += "<td>" + i + "</td>"
            }
            else{
                str +=
                "<td bgcolor='#00ff00'>" + vector[i] + "</td>"
            }
        }
        str += "</tr>"
        contador++
    }
    tableTbody.innerHTML = str
}

function fnBuscarNumeroMayor(){
    let mayor = vector[0]
    for(let i = 0; i < vector.length; i++){
        if(vector[i] > mayor){
            mayor = vector[i]
        }
    }
    return mayor
}

function fnBuscarNumeroMenor(){
    let menor = vector[0]
    for(let i = 0; i < vector.length; i++){
        if(vector[i] < menor){
            menor = vector[i]
        }
    }
    return menor
}

function fnCalcularPromedio(){
    let suma = 0
    for(let i = 0; i < vector.length; i++){
        suma = suma + vector[i]
    }
    const promedio = suma / vector.length
    return promedio
}

function fnCalcularProducto(){
    let producto = 1
    for(let i = 0; i < vector.length; i++){
        producto = producto * vector[i]
    }
    return producto
}

function fnCalcularModa(){
    let moda = vector[0]
    let mayorFrecuencia = 0
    for(let i = 0; i < vector.length; i++){
        let frecuencia = 0
        for(let j = 0; j < vector.length; j++){
            if(vector[i] == vector[j]){
                frecuencia++
            }
        }
        if(frecuencia > mayorFrecuencia){
            mayorFrecuencia = frecuencia
            moda = vector[i]
        }
    }
    return moda
}

function fnCalcularMedia(){
    let suma = 0
    for(let i = 0; i < vector.length; i++){
        suma = suma + vector[i]
    }
    const media = suma / vector.length
    return media
}

function fnCalcularMediana(){
    fnOrdenarSeleccionASC()
    const dimension = vector.length
    let mediana = 0
    if(dimension % 2 == 0){
        const centro = dimension / 2
        const valor1 = vector[centro]
        const valor2 = vector[centro - 1]
        mediana = (valor1 + valor2) / 2
    }
    else{
        const centro = (dimension - 1) / 2
        mediana = vector[centro]
    }
    return mediana
}

function fnOrdenarSeleccionASC(){
    const dimension = vector.length
    for(let i = 0; i < dimension - 1; i++){
        let posicionMenor = i
        for(let j = i + 1; j < dimension; j++){
            if(vector[j] < vector[posicionMenor]){
                posicionMenor = j
            }
        }
        let auxiliar = vector[i]
        vector[i] = vector[posicionMenor]
        vector[posicionMenor] = auxiliar
    }
}

function fnOrdenarSeleccionDESC(){
    const dimension = vector.length
    for(let i = 0; i < dimension - 1; i++){
        let posicionMayor = i
        for(let j = i + 1; j < dimension; j++){
            if(vector[j] > vector[posicionMayor]){
                posicionMayor = j
            }
        }
        let auxiliar = vector[i]
        vector[i] = vector[posicionMayor]
        vector[posicionMayor] = auxiliar
    }
}

function fnOrdenarBurbujaASC(){
    const dimension = vector.length
    for(let i = 0; i < dimension - 1; i++){
        for(let j = 0; j < dimension - 1; j++){
            if(vector[j] > vector[j + 1]){
                let auxiliar = vector[j]
                vector[j] = vector[j + 1]
                vector[j + 1] = auxiliar
            }
        }
    }
}

function fnOrdenarBurbujaDESC(){
    const dimension = vector.length
    for(let i = 0; i < dimension - 1; i++){
        for(let j = 0; j < dimension - 1; j++){
            if(vector[j] < vector[j + 1]){
                let auxiliar = vector[j]
                vector[j] = vector[j + 1]
                vector[j + 1] = auxiliar
            }
        }
    }
}

function fnOrdenarInsercionASC(){
    const dimension = vector.length
    for(let i = 1; i < dimension; i++){
        let actual = vector[i]
        let j = i - 1
        while(j >= 0 && vector[j] > actual){
            vector[j + 1] = vector[j]
             j--
        }
        vector[j + 1] = actual
    }
}

function fnOrdenarInsercionDESC(){
    const dimension = vector.length
    for(let i = 1; i < dimension; i++){
        let actual = vector[i]
        let j = i - 1
        while(j >= 0 && vector[j] < actual){
            vector[j + 1] = vector[j]
            j--
        }
        vector[j + 1] = actual
    }
}

function fnOrdenarFusion(){
    const dimension = vector.length
    for(let i = 0; i < dimension - 1; i++){
        for(let j = i + 1; j < dimension; j++){
            if(vector[i] > vector[j]){
                let auxiliar = vector[i]
                vector[i] = vector[j]
                vector[j] = auxiliar
            }
        }
    }
}

function fnBusquedaSecuencial(){
    const valor = parseInt(txtValorBusqueda.value)
    let posicion = -1
    for(let i = 0; i < vector.length; i++){
        if(vector[i] == valor){
            posicion = i
        }
    }
    if(posicion == -1){
        return "Valor no encontrado"
    }
    return "Valor encontrado en posicion: "
           + posicion
}

function fnBusquedaBinaria(){
    fnOrdenarSeleccionASC()
    presentarVector()
    const valor = parseInt(txtValorBusqueda.value)
    let inicio = 0
    let fin = vector.length - 1
    let encontrado = false
    let posicion = -1
    while(inicio <= fin){
        let centro = parseInt((inicio + fin) / 2)
        if(vector[centro] == valor){
            encontrado = true
            posicion = centro
            inicio = fin + 1
        }
        else{
            if(valor < vector[centro]){
                fin = centro - 1
            }
            else{
                inicio = centro + 1
            }
        }
    }
    if(encontrado){
        return "Valor encontrado en posicion: "
               + posicion
    }
    return "Valor no encontrado"
}

function fnInvertirVector(){
    let inicio = 0
    let fin = vector.length - 1
    while(inicio < fin){
        let auxiliar = vector[inicio]
        vector[inicio] = vector[fin]
        vector[fin] = auxiliar
        inicio++
        fin--
    }
}

function fnEliminarDuplicados(){
    let nuevoVector = []
    let posicion = 0
    for(let i = 0; i < vector.length; i++){
        let repetido = false
        for(let j = 0; j < nuevoVector.length; j++){
            if(vector[i] == nuevoVector[j]){
                repetido = true
            }
        }
        if(!repetido){
            nuevoVector[posicion] = vector[i]
            posicion++
        }
    }
    vector = nuevoVector
}

function fnRotarVector(){
    const rotaciones = parseInt(txtNumeroRotaciones.value)
    if(radioIzquierda.checked){
        for(let k = 0; k < rotaciones; k++){
            let primero = vector[0]
            for(let i = 0; i < vector.length - 1; i++){
                vector[i] = vector[i + 1]
            }
            vector[vector.length - 1] = primero
        }
    }
    else{
        for(let k = 0; k < rotaciones; k++){
            let ultimo = vector[vector.length - 1]
            for(let i = vector.length - 1;
                i > 0;
                i--){
                vector[i] = vector[i - 1]
            }
            vector[0] = ultimo
        }
    }
}

function fnIntercambiarElementos(){
    const posicionUno = parseInt(txtPosicionUno.value)
    const posicionDos = parseInt(txtPosicionDos.value)
    if(
        posicionUno >= 0 &&
        posicionUno < vector.length &&
        posicionDos >= 0 &&
        posicionDos < vector.length
    ){
        let auxiliar = vector[posicionUno]
        vector[posicionUno] = vector[posicionDos]
        vector[posicionDos] = auxiliar
    }
}