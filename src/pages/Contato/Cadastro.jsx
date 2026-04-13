import { Link } from 'react-router-dom';
import styles from './Cadastro.module.css';

export default function Cadastro() {
    return (
        <div className={styles.container}>
            <div className={styles.card}>
                <div className={styles.header}>
                    <h1 className={styles.titulo}>Escola Peguicinhas</h1>
                    <p className={styles.subtitulo}>Cadastro de Aluno</p>
                </div>

                <form className={styles.formulario}>
                    <div className={styles.grupoInput}>
                        <label>Nome Completo</label>
                        <input type="text" name="nome" required />
                    </div>

                    <div className={styles.grupoInput}>
                        <label>E-mail</label>
                        <input type="email" name="email" required />
                    </div>

                    <div className={styles.linhaDupla}>
                        <div className={styles.grupoInput}>
                            <label>RM</label>
                            <input type="text" name="rm" required />
                        </div>

                        <div className={styles.grupoInput}>
                            <label>Turma</label>
                            <select name="turma" required>
                                <option value="">Selecione...</option>
                                <option value="1A">1º Ano A</option>
                                <option value="1B">1º Ano B</option>
                                <option value="2A">2º Ano A</option>
                                <option value="3A">3º Ano A</option>
                            </select>
                        </div>
                    </div>

                    <div className={styles.grupoInput}>
                        <label>Telefone do Responsável</label>
                        <input type="tel" name="telefone" required />
                    </div>

                    <button type="submit" className={styles.botao}>Realizar Cadastro</button>
                </form>

                <div className={styles.voltar}>
                    <Link to="/">Voltar para a página inicial</Link>
                </div>
            </div>
        </div>
    );
}
