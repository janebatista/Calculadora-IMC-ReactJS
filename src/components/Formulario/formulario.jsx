import { useState } from 'react';
 
import styles from './Formula.module.css';

const Formulario = () => {
    const [alturaCm, setAlturaCm] = useState(0);
    const [peso, setPeso] = useState(0);
    const [resultadoImc, setResultadoImc] = useState('');

    const processarCalculoImc = () => {
        if (alturaCm === 0 || peso === 0) {
            setResultadoImc("Insira valores válidos para altura e peso");
            return;
        }
        
        const alturaEmMetros = alturaCm / 100;
        const imc = peso/(alturaEmMetros*alturaEmMetros); 
        
        console.log(imc);

        let mensagem = '';

        if (imc < 18.5) {
            mensagem = 'Abaixo do peso';
        } else if (imc >= 18.5 && imc <= 24.9) {
            mensagem = 'Peso normal';
        } else if (imc >= 25 && imc <= 29.9) {
            mensagem = 'Sobrepeso';
        } else if (imc >= 30 && imc <= 34.9) {
            mensagem = 'Obesidade grau I';
        } else if (imc >= 35 && imc <= 39.9) {
            mensagem = 'Obesidade grau II';
        } else if (imc >= 40) {
            mensagem = 'Obesidade grave';
        }

        setResultadoImc(
        <>
            Seu IMC é: <strong>{imc.toFixed(2)}</strong><br />Classificação: {mensagem}
        </>
        );
    }

    const handleSubmit = (evento) => {
        evento.preventDefault(); 
        processarCalculoImc(); 
    }

    return (
        <div className='container'> 
            <form onSubmit={handleSubmit}>
                <div className={styles.formGroup}>
                    <label>Altura (cm)</label>
                    <input type="number" placeholder='ex: 176' onChange={evento => setAlturaCm(parseInt(evento.target.value) || 0)} />
                </div>
                <div className={styles.formGroup}>
                    <label>Peso (kg)</label>
                    <input type="number" placeholder='ex: 73' onChange={evento => setPeso(parseInt(evento.target.value) || 0)} />
                </div>
                <button type="submit">Calcular IMC</button>
            </form>
            <div>
                    {resultadoImc && (
                        <p className={styles.resultadoFinal}>{resultadoImc}</p>
                    )}
            </div>
        </div>
    )
}

export default Formulario;