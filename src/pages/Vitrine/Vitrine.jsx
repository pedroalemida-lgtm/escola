import styles from './Vitrine.module.css';

const Vitrine = () => {
    // Turmas do período Diurno
    const materiasManha = [
        { id: 1, nome: 'Matemática', professor: 'Jorge Almeida', horario: '07:15 - 08:55' },
        { id: 2, nome: 'Português', professor: 'Milêna Morais', horario: '09:10 - 10:50' },
        { id: 3, nome: 'Física', professor: 'Carlos Souza', horario: '11:00 - 12:40' },
        { id: 4, nome: 'Química', professor: 'Ana Paula Almeida', horario: '13:30 - 15:10' },
        { id: 5, nome: 'Biologia', professor: 'Roberto Lima', horario: '07:15 - 08:55' },
        { id: 6, nome: 'História', professor: 'Fernanda Costa', horario: '09:10 - 10:50' },
        { id: 7, nome: 'Geografia', professor: 'Eduardo Santos', horario: '11:00 - 12:40' },
        { id: 8, nome: 'Filosofia', professor: 'Alberto Mendes', horario: '13:30 - 15:10' },
        { id: 9, nome: 'Sociologia', professor: 'Wagner Oliveira', horario: '07:15 - 08:55' },
        { id: 10, nome: 'Educação Física', professor: 'Alexandre Henrique', horario: '09:10 - 10:50' },
        { id: 11, nome: 'Inglês', professor: 'Milêna Morais', horario: '11:00 - 12:40' },
        { id: 12, nome: 'Artes', professor: 'Hermínio Costa', horario: '13:30 - 15:10' },
    ];

    // Turmas do período da Noite
    const materiasNoite = [
        { id: 13, nome: 'Matemática', professor: 'Jorge Almeida', horario: '19:00 - 19:45' },
        { id: 14, nome: 'Português', professor: 'Sônia Leite', horario: '19:45 - 20:30' },
        { id: 15, nome: 'Física', professor: 'Marcos Portinari', horario: '20:45 - 21:30' },
        { id: 16, nome: 'Química', professor: 'Barbara Solange', horario: '21:30 - 22:15' },
        { id: 17, nome: 'Biologia', professor: 'Nathan Poltronieri', horario: '19:00 - 19:45' },
        { id: 18, nome: 'História', professor: 'Maurício Lins', horario: '19:45 - 20:30' },
        { id: 19, nome: 'Geografia', professor: 'João Silva', horario: '20:45 - 21:30' },
        { id: 20, nome: 'Filosofia', professor: 'Pedro Antunes', horario: '21:30 - 22:15' },
        { id: 21, nome: 'Sociologia', professor: 'Wagner Oliveira', horario: '19:00 - 19:45' },
        { id: 22, nome: 'Educação Física', professor: 'Samuel Bastos', horario: '19:45 - 20:30' },
        { id: 23, nome: 'Inglês', professor: 'Carina Lopes', horario: '20:45 - 21:30' },
        { id: 24, nome: 'Artes', professor: 'Otávio Almeida', horario: '21:30 - 22:15' },
    ];

    return (
        <div className={styles.page}>
           
           
           
            <h1>Informações sobre as nossas matérias escolares:</h1>
           
            <br/>

            <p>Nesta página, você encontrará informações sobre todas as matérias lecionadas na nossa escola, incluindo os professores e horários de cada uma.</p>
            <br/>
           
            <hr className={styles.divisor} /><br/><br/>
           
            <section>
                <h2 className={styles.sectionTitle}>Período Diurno</h2>
                <br/><br/>
                <div className={styles.containerCards}>
                    {materiasManha.map((materia) => (
                        <div key={materia.id} className={styles.card}>
                            <div className={styles.cardContent}>
                                <h3 className={styles.tituloMateria}>{materia.nome}</h3>
                                <p className={styles.infoProfessor}>{materia.professor}</p>
                                <span className={styles.horario}>{materia.horario}</span>
                            </div>
                        </div>
                    ))}
                </div>
            </section>

            <br /><br /><br/><hr className={styles.divisor} /><br/><br/>

            <section>
                <h2 className={styles.sectionTitle}>Período Noturno</h2>
                <br/><br/>
                <div className={styles.containerCards}>
                    {materiasNoite.map((materia) => (
                        <div key={materia.id} className={styles.card}>
                            <div className={styles.cardContent}>
                                <h3 className={styles.tituloMateria}>{materia.nome}</h3>
                                <p className={styles.infoProfessor}>{materia.professor}</p>
                                <span className={styles.horario}>{materia.horario}</span>
                            </div>
                        </div>
                    ))}
                </div>
            </section>

            <br />
            <p className={styles.footerText}>
                Caso busque por outras informações, <strong>acesse nossas outras páginas</strong>.
            </p>
        </div>
    );
};

export default Vitrine;