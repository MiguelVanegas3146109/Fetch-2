const nuevoPost = {
    title: "Nuevo Post",
    body: "Este es el contenido del nuevo post.",
    userId: 1
}

fetch('https://jsonplaceholder.typicode.com/posts', {
    method: 'POST',
    body: JSON.stringify(nuevoPost),
    headers: {
        'Content-type': 'application/json; charset=UTF-8',
    },
})
.then(response => response.json())
.then(json => {
    console.log('Respuesta del servidor:', json);
    alert('Post creado con éxito (simulado)');
});