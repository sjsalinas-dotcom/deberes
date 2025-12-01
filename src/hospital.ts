
export class Hospital {
   
    calcularDosis(peso: number, mgPorKg: number): number {
        return peso * mgPorKg;
    }

 
    calcularIMC(peso: number, altura: number): number {
        if (altura <= 0) {
            throw new Error("La altura debe ser un valor positivo para calcular el IMC.");
        }
        return peso / (altura * altura);
    }


    registrarVisitas(visitasActuales: number, nuevas: number): number {
        return visitasActuales + nuevas;
    }
}