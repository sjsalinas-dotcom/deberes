export class Auto {
 
    acelerar(velocidadActual: number, incremento: number): number {
        return velocidadActual + incremento;
    }


    frenar(velocidadActual: number, decremento: number): number {
        const nuevaVelocidad = velocidadActual - decremento;
        
        return Math.max(0, nuevaVelocidad);
    }

    recorrer(distancia: number, tiempo: number): number {
        if (tiempo <= 0) {
            
            throw new Error("El tiempo debe ser un valor positivo.");
        }
        return distancia / tiempo;
    }
}

