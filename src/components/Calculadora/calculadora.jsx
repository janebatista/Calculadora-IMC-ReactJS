import styles from './Calcula.module.css';

const Calculadora = () => {
    return (
    <header className={styles.header}>
        <div className='container'>
            <h1 className={styles.title}>Calculadora IMC</h1>
            <p className={styles.text}>O Índice de Massa Corporal (IMC) é um parâmetro adotado pela Organização Mundial de Saúde para calcular o peso ideal de cada pessoa.</p>
            <p className={styles.text}>Para descobrir seu IMC insira seu peso e sua altura nos campos abaixo:</p>
        </div>
    </header>
    )
}

export default Calculadora;