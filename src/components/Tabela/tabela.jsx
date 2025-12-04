import './Tabela.module.css';

const Tabela = () => {

    return (
    <div className='container'>
    <table>
        <thead>
            <tr>
                <th>IMC</th>
                <th>Classificação</th>
            </tr>
        </thead>
        <tbody className='tableBody'>
            <tr>
                <td>Menor que 18.5</td>
                <td>Baixo peso</td>
            </tr>
            <tr>
                <td>De 18.5 a 24.9</td>
                <td>Peso normal</td>
            </tr>
            <tr>
                <td>De 25 a 29.9</td>
                <td>Sobrepeso</td>
            </tr>
            <tr>
                <td>De 30 a 34.9</td>
                <td>Obesidade grau I</td>
            </tr>
            <tr>
                <td>De 35 a 39.9</td>
                <td>Obesidade grau II</td>
            </tr>
            <tr>
                <td>Maior que 40</td>
                <td>Obesidade grave</td>
            </tr>
        </tbody>
    </table>
    </div>
    )
}

export default Tabela;