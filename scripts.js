console.log("Hello World");
const TIPO_IVA = 21;

let nomProduc = "Bambas";
console.log("Nombre: ", nomProduc);
let precioProduc = 100;
console.log("Precio: ", precioProduc);
let unidades = 4;
console.log("Unidades: ", unidades);

let baseImponible = precioProduc * unidades;
baseImponible = baseImponible * (1 + (TIPO_IVA / 100));


let precioFinal = {
  baseImponible: precioProduc * unidades,
  precioTotal:  baseImponible * (1 + (TIPO_IVA / 100))
};

console.log("Precio final: ", baseImponible);
let priceCheck =  false;
if (baseImponible > 100) {
    priceCheck = true;
}
console.log("¿El precio es más grande que 100?", priceCheck);

let comanda1 = {
    nomProduc : "Bambas",
    precioProduc : 100,
    unidades : 4,
    baseImponible : (this.precioProduc*this.unidades),
    precioTotal:  baseImponible * (1 + (TIPO_IVA / 100))
};
let comanda2 = {
    nomProduc : "xiezhi",
    precioProduc : 0.7,
    unidades : 4,
    baseImponible : (this.precioProduc*this.unidades),
    precioTotal:  baseImponible * (1 + (TIPO_IVA / 100))
};
let comanda3 = {
    nomProduc : "Zapatos",
    precioProduc : 10000000,
    unidades : 4,
    baseImponible : (this.precioProduc*this.unidades),//  bomboclat :) 😎
    precioTotal:  baseImponible * (1 + (TIPO_IVA / 100))
};

let comandas = [comanda1, comanda2, comanda3];


document.addEventListener('DOMContentLoaded', () => {
	// Creem una zona de demostració dins del body
	const demoRoot = document.createElement('section');
	demoRoot.id = 'dom-demo-root';
	demoRoot.innerHTML = `

    <table>
        <th>
            <tr>
                <th>Nombre Producto</th>
                <th>precio producto</th>
                <th>Unidades</th>
                <th>Base Imponible</th>
                <th>Precio Total</th>
            </tr>
            <tr>
                <td></td>
                <td></td>
                <td></td>
                <td></td>
                <td></td>
            </tr>
            <tr>
                <td></td>
                <td></td>
                <td></td>
                <td></td>
                <td></td>
            </tr>
             <tr>
                <td></td>
                <td></td>
                <td></td>
                <td></td>
                <td></td>
            </tr>
             <tr>
                <td></td>
                <td></td>
                <td></td>
                <td></td>
                <td></td>
            </tr>
        </th>
    </table>

	`;
	document.body.appendChild(demoRoot);
});