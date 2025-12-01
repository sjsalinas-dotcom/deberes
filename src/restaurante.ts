export class Restaurante {
 
    calcularTotal(precio: number, cantidad: number): number {
        return precio * cantidad;
    }


    aplicarDescuento(total: number, descuento: number): number {
        const montoDescuento = total * (descuento / 100);
        return total - montoDescuento;
    }

  
    calcularPropina(total: number, porcentaje: number): number {
        return total * (porcentaje / 100);
    }
}