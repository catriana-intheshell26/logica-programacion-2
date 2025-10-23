function convertirTemperatura(){
    const input = document.getElementById("celsiusInput").value;
    const resultado = document.getElementById("resultado");

    const prueba = input * 1;

    if(input === "" || prueba != prueba ){
        resultado.innerHTML = "Error, ingresa un número válido";
        return;
    }

    const celsius = input * 1;
    const fahrenheit = (celsius * 9/5 ) + 32;
    const kelvin = celsius + 273.15;

    resultado.innerHTML =` <p> Celsius: ${celsius.toFixed(4)}°C</p>
    <p> Fahrenheit: ${fahrenheit.toFixed(4)} °F</p>
    <p> Kelvin: ${kelvin.toFixed(4)} °K </p>`
}