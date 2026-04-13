import styles from './Sobre.module.css';

const Sobre = () => {
    return (
        <div className={styles.page}>
            <h1>Sobre o Projeto Escola Peguicinhas</h1>
            <br />

            <section className={styles.secao}>
                <h2>História e Objetivo do Projeto</h2>
                <p> O projeto nasceu da necessidade de cadastrar e informar alunos da escola <strong>Peguicinhas</strong>, trazendo tecnologia e agilidade para o dia a dia da instituição.</p>
                <p> Com a crescente demanda por ferramentas digitais no ambiente educacional, nossa equipe se reuniu para desenvolver esse site, rápido e intuitivo. O objetivo principal é facilitar a comunicação, otimizar tarefas diárias de organização e melhorar a experiência digital de alunos, professores e da coordenação.</p>
                <p> Desde a fase de planejamento, levantamento de requisitos até a implementação atual, focamos em construir uma ponte sólida entre a educação tradicional e o futuro digital. Queremos garantir que a excelência e os valores do Peguicinhas estejam de acordo com a altura da escola.</p>
            </section>
            <br />

            <section className={styles.secao}>
                <h2>Desenvolvedores do Projeto</h2>
                <div className={styles.gridEquipe}>

                    <div className={styles.membro}>
                        <img src="https://ovicio.com.br/wp-content/uploads/2022/05/20220502-ovicio-kratos-god_of_war-god_of_war_4-video_games-555x555.jpg" alt="Foto do Samuel" className={styles.avatar} />
                        <p><strong>Samuel</strong></p>
                        <p>Desenvolvedor</p>
                    </div>

                    <div className={styles.membro}>
                        <img src="https://brushme.com/static/uploads/media/products/product_12925_68348a339f0223.48585529.jpg" alt="Foto do Pedro" className={styles.avatar} />
                        <p><strong>Pedro</strong></p>
                        <p>Desenvolvedor</p>
                    </div>

                    <div className={styles.membro}>
                            <img src="https://pbs.twimg.com/media/F1uYSVaWYAE1eQU.jpg" alt="Foto do Nathan" className={styles.avatar} />
                            <p><strong>Nathan</strong></p>
                        <p>Desenvolvedor</p>
                    </div>

                    <div className={styles.membro}>
                        <img src="https://static.wikia.nocookie.net/pixar/images/a/ad/Cars_Lighting_Mcqueen.png/revision/latest?cb=20191025194603&path-prefix=pt-br" alt="Foto do Otavio" className={styles.avatar} />
                        <p><strong>Otavio</strong></p>
                        <p>Desenvolvedor</p>
                    </div>

                    <div className={styles.membro}>
                        <img src="https://rollingstone.com.br/wp-content/uploads/2025/02/chris-evans-retorna-como-steve-rogers-em-capitao-america-admiravel-mundo-novo-novo-filme-do-universo-cinematografico-da-marvel.jpg" alt="Foto do Eduardo" className={styles.avatar} />
                        <p><strong>Eduardo</strong></p>
                        <p>Desenvolvedor</p>
                    </div>

                </div>
            </section>

        </div>
    );
};

export default Sobre;