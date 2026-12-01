const { Musica } = require('../musica');
const { Parte } = require('../parte');

class MusicaDAO {
    constructor() {
        // "banco de dados" em memória — array de objetos Musica
        this.musicas = [];
        this.proximoId = 1;
        this._carregarDadosIniciais();
    }

    // Retorna todas as músicas
    listarTodas() {
        return this.musicas;
    }

    // Busca uma música pelo ID
    buscarPorId(id) {
        return this.musicas.find(m => m.id === id) || null;
    }

    // Insere uma nova música e retorna o objeto criado (com ID)
    inserir(nome, artista) {
        const novaMusica = new Musica(nome, artista);
        novaMusica.id = this.proximoId++;
        this.musicas.push(novaMusica);
        return novaMusica;
    }

    // Adiciona uma Parte a uma música existente (usado só na carga inicial,
    // mas fica disponível caso vocês queiram fazer o desafio extra da Parte 3.5)
    adicionarParte(idMusica, parte) {
        if (!(parte instanceof Parte)) return null;
        const musica = this.buscarPorId(idMusica);
        if (!musica) return null;
        musica.addParte(parte);
        return musica;
    }

    // Atualiza nome e artista de uma música existente
    atualizar(id, nome, artista) {
        const musica = this.buscarPorId(id);
        if (!musica) return null;

        musica.nome = nome;
        musica.artista = artista;
        return musica;
    }

    // Remove uma música pelo ID
    remover(id) {
        const indice = this.musicas.findIndex(m => m.id === id);
        if (indice === -1) return null;

        return this.musicas.splice(indice, 1)[0];
    }

    // Carga inicial — para o servidor não começar "vazio".
    // Mantivemos a "Beatriz", que já era a música usada no projeto
    // (no lugar da "My Hero" do enunciado original) — é só trocar o
    // texto abaixo se quiserem usar outra música.
    _carregarDadosIniciais() {
        const Beatriz = this.inserir('Beatriz', '2ZDinizz');

        const introBeatriz = `(Uh, uh, uh-uh-uh, yeah)`;
        const refraoBeatriz1 = `Tu era tudo, baby (tudo, baby, ó), tudo, baby
        E era tudo, baby (oh, yeah)
        Mas você não quis (mas agora me diz)
        Diz se ainda pensa em nós (pensa em nós)
        Eu ainda penso`;
        const versoBeatriz1 = `Ainda vejo tuas coisa, ainda curto tuas foto (rapaz, hahaha)
        Ainda abro o story pra ver se você olha tudo que eu posto (jamais, haha)
        Ainda sinto sua falta quando eu vejo cair a chuva, beijo uma boca que não é a sua
        E mermo que outras me façam de banco, eu não consigo achar tua substituta`;
        const versoBeatriz2 = `Filha da, filha da puta (hahaha)
        Ainda gelo quando você passa
        Será que, se a gente se encontra na rua, teu olhar ainda vai ser minha casa?
        Teu abraço ainda vai ser escudo?
        Teu sorriso ainda vai ser refúgio?`;
        const versoBeatriz3 = `Ironia é lutar pelo amor e, depois, esse amor ser motivo de luto
        E foi assim, eu cuidei de você, mas tu não cuidava de mim
        Eu tentei te dizer que eu não queria ir embora
        Lá fora, no jogo do amor, empate sempre é vitória`;
        const versoBeatriz4 = `E eu aprendi te amar, mas não tinha como isso funcionar
        Eu cresci na rua, tu cresceu no lar
        Tu é vinho branco, eu sou gole pro santo e mesa de bar
        Tu é Bukowski, eu sou Basquiat`;
        const ponteBeatriz1 = `E, quando eu te olhei nos olhos, pude enxergar
        Que o que torna nossa vida ímpar é saber dividir ela com um par
        Porque era pra ser
        Tu (e era), tu (e era), tu, só tu (fala)`;
        const refraoBeatriz2 = `Tu era tudo, baby (tudo, baby, ó), tudo, baby
        E era tudo, baby (baby)
        Mas você não quis (mas agora me diz)
        Diz se ainda pensa em nós (ainda pensa em nós)
        Eu ainda penso`;
        const versoBeatriz5 = `Mas você virou uma desconhecida que eu sei o nome, sei das ferida
        Sei os defeitos, sei suas manias, sei até qual é tua cor favorita
        Sei que ama o Sol, sei que é de libra
        Sei seu perfume, sei o que te irrita`;
        const ponteBeatriz2 = `Só não sei como a gente junto não conseguiu dar certo nessa vida
        Mas, Beatriz, ainda penso em tu, me diz se ainda pensa em mim
        Eu tentei te dizer que eu não queria ir embora
        Lá fora, no jogo do amor, empate sempre é vitória`;
        const versoBeatriz6 = `Tu me culpa pela gente, eu também quis que fosse diferente
        Era bom, pena não ser pra sempre
        Tua gargalhada ainda ecoa na mente
        Mermo que eu explique, tu não entende`;
        const versoBeatriz7 = `Então segue tua vida primeiramente
        Acabou a conversa, então vai sem pressa
        Com uma bunda dessa, eu prefiro até que tu vá na frente
        Era pra ser`;
        const refraoFinalBeatriz = `Tudo, baby (tudo), tudo, baby
        E era tudo, baby (baby)
        Mas você não quis
        Diz se ainda pensa em nós
        Eu ainda penso em`;
        const refraoFinalBeatriz2 = `Tudo, baby (tudo, baby, ó), tudo, baby
        E era tudo, baby
        Mas você não quis
        Diz se ainda pensa em nós
        Eu ainda penso`;
        const finalBeatriz = `Admito que eu sinto sua falta, fiz de tudo pra isso funcionar
        Eu não te amei, eu fui além, eu quis que nóis fosse singular
        Saudade do olhar que diziam palavras
        Do sorriso que eu já sei de cor
        Do pós-sexo só de risada
        Do abraço que quase dá nó
        Saudade do toque que eletrocutava, dois corpos bêbados de suor
        Você foi a parte mais linda de mim
        Não era amor, era bem melhor
        Lembra de quando a gente transbordava?
        Agora eu me afogo se eu ouço sua voz
        Mas, hoje, essa letra fala de você
        Pra eu nunca mais ter que falar de nóis, Beatriz`;

        Beatriz.addParte(new Parte(introBeatriz, 3500, 'Intro'));
        Beatriz.addParte(new Parte(refraoBeatriz1, 14000, 'Refrao1'));
        Beatriz.addParte(new Parte(versoBeatriz1, 21000, 'Verso1'));
        Beatriz.addParte(new Parte(versoBeatriz2, 21000, 'Verso2'));
        Beatriz.addParte(new Parte(versoBeatriz3, 21000, 'Verso3'));
        Beatriz.addParte(new Parte(versoBeatriz4, 21000, 'Verso4'));
        Beatriz.addParte(new Parte(ponteBeatriz1, 12000, 'Ponte1'));
        Beatriz.addParte(new Parte(refraoBeatriz2, 14000, 'Refrao2'));
        Beatriz.addParte(new Parte(versoBeatriz5, 21000, 'Verso5'));
        Beatriz.addParte(new Parte(ponteBeatriz2, 14000, 'Ponte2'));
        Beatriz.addParte(new Parte(versoBeatriz6, 18000, 'Verso6'));
        Beatriz.addParte(new Parte(versoBeatriz7, 18000, 'Verso7'));
        Beatriz.addParte(new Parte(refraoFinalBeatriz, 14000, 'RefraoFinal'));
        Beatriz.addParte(new Parte(refraoFinalBeatriz2, 14000, 'RefraoFinal2'));
        Beatriz.addParte(new Parte(finalBeatriz, 24000, 'Final'));

        // segunda música, só para a listagem não ficar com um item só
        const Smells = this.inserir('Smells Like Teen Spirit', 'Nirvana');

        const instrumentalSmells = `...`
        const introSmells = `Load up on guns, bring your friends
        It's fun to lose and to pretend
        She's over-bored, and self-assured
        Oh no, I know a dirty word`
        const preRefraoSmells = `Hello, hello, hello, how low?
        Hello, hello, hello, how low?
        Hello, hello, hello, how low?
        Hello, hello, hello`
        const refraoSmells = `With the lights out, it's less dangerous
        Here we are now, entertain us
        I feel stupid and contagious
        Here we are now, entertain us
        A mulatto, an albino
        A mosquito, my libido, yeah
        Hey, yey`
        const verso1Smells = `I'm worse at what I do best
        And for this gift, I feel blessed
        Our little group has always been
        And always will until the end`
        const verso2Smells = `Hello, hello, hello, how low?
        Hello, hello, hello, how low?
        Hello, hello, hello, how low?
        Hello, hello, hello`
        const refrao2Smells = `With the lights out, it's less dangerous
        Here we are now, entertain us
        I feel stupid and contagious
        Here we are now, entertain us
        A mulatto, an albino
        A mosquito, my libido, yeah
        Hey, yey`
        const verso3Smells = `And I forget just why I taste
        Oh yeah, I guess it makes me smile
        I found it hard, it's hard to find
        Oh well, whatever, never mind`
        const verso4Smells = `Hello, hello, hello, how low?
        Hello, hello, hello, how low?
        Hello, hello, hello, how low?
        Hello, hello, hello` 
        const refrao3Smells = `With the lights out, it's less dangerous
        Here we are now, entertain us
        I feel stupid and contagious
        Here we are now, entertain us
        A mulatto, an albino
        A mosquito, my libido`
        const finalSmells = `A denial, a denial
        A denial, a denial
        A denial, a denial
        A denial, a denial
        A denial`

        Smells.addParte(new Parte(instrumentalSmells, 16000, 'Instrumental'));
        Smells.addParte(new Parte(introSmells, 16000, 'Intro'));
        Smells.addParte(new Parte(preRefraoSmells, 12000, 'PreRefrao1'));
        Smells.addParte(new Parte(refraoSmells, 14000, 'Refrao1'));
        Smells.addParte(new Parte(verso1Smells, 16000, 'Verso1'));
        Smells.addParte(new Parte(verso2Smells, 12000, 'PreRefrao2'));
        Smells.addParte(new Parte(refrao2Smells, 14000, 'Refrao2'));
        Smells.addParte(new Parte(verso3Smells, 16000, 'Verso2'));
        Smells.addParte(new Parte(verso4Smells, 12000, 'PreRefrao3'));
        Smells.addParte(new Parte(refrao3Smells, 14000, 'Refrao3'));
        Smells.addParte(new Parte(finalSmells, 12000, 'Final'));
        
        //terceira música
        const Baby = this.inserir('Baby', 'Justin Bieber');

        const introBaby = `Oh, whoa
        Oh, whoa
        Oh, whoa`
        const  preRefraoBaby1=`You know you love me (yo), I know you care (uh-huh)
        Just shout whenever (yo), and I'll be there (uh-huh)
        You are my love (yo), you are my heart (uh-huh)
        And we will never, ever, ever be apart (yo, uh-huh)`
        const preRefraoBaby2 = `Are we an item? (Yo) girl, quit playin' (uh-huh)
        "We're just friends" (yo), what are you sayin'? (Uh-huh)
        Said, "There's another" (yo), and looked right in my eyes (uh-huh)
        My first love broke my heart for the first time (yo), and I was like (uh-huh)`
        const refraoBaby1 = `Baby, baby, baby, oh
        Like baby, baby, baby, no
        Like baby, baby, baby, oh
        I thought you'd always be mine, mine`
        const refraoBaby2 = `Baby, baby, baby, oh
        Like baby, baby, baby, no
        Like baby, baby, baby, oh
        I thought you'd always be mine, mine`
        const refraoBaby3 = `Oh, for you, I would've done whatever (uh-huh)
        And I just can't believe we ain't together (yo, uh-huh)
        And I wanna play it cool (yo), but I'm losin' you (uh-huh)
        I'll buy you anything (yo), I'll buy you any ring (uh-huh)
        And I'm in pieces (yo), baby, fix me (uh-huh)
        And just shake me 'til you wake me from this bad dream (yo, uh-huh)
        I'm goin' down (yo), down, down, down (uh-huh)
        And I just can't believe my first love won't be around, and I'm like`
        const refraoBaby4 = `Baby, baby, baby, oh
        Like baby, baby, baby, no
        Like baby, baby, baby, oh
        I thought you'd always be mine, mine`
        const refraoBaby5 = `Baby, baby, baby, oh
        Like baby, baby, baby, no
        Like baby, baby, baby, oh
        I thought you'd always be mine, mine`
        const versoBaby1 =`You can give all of your love
        But sometimes it won't be enough
        Nobody told me this day would come
        Now I'm all gone`
        const versoBaby2 =`You can give all of your love
        But sometimes it won't be enough
        Nobody told me this day would come
        Now I'm all gone`
        const refraoBaby6 = `Baby, baby, baby, oh
        Like baby, baby, baby, no
        Like baby, baby, baby, oh
        I thought you'd always be mine, mine`
        const refraoBaby7 = `Baby, baby, baby, oh
        Like baby, baby, baby, no
        Like baby, baby, baby, oh
        I thought you'd always be mine, mine`
        const finalizacaoBaby = `I'm gone (yeah-yeah-yeah, yeah-yeah-yeah)
        Now I'm all gone (yeah-yeah-yeah, yeah-yeah-yeah)
        Now I'm all gone (yeah-yeah-yeah, yeah-yeah-yeah)
        Now I'm all gone (gone, gone, gone, gone), I'm gone`

        Baby.addParte(new Parte(introBaby, 14000, 'Intro'));
        Baby.addParte(new Parte(preRefraoBaby1, 15000, 'PreRefrao1'));
        Baby.addParte(new Parte(preRefraoBaby2, 15000, 'PreRefrao2'));
        Baby.addParte(new Parte(refraoBaby1, 28000, 'Refrao1'));
        Baby.addParte(new Parte(refraoBaby2, 28000, 'Refrao2'));
        Baby.addParte(new Parte(refraoBaby3, 30000, 'Verso2'));
        Baby.addParte(new Parte(refraoBaby4, 28000, 'Refrao3'));
        Baby.addParte(new Parte(refraoBaby5, 28000, 'Refrao4'));
        Baby.addParte(new Parte(versoBaby1, 16000, 'Verso3'));
        Baby.addParte(new Parte(versoBaby2, 16000, 'Verso4'));
        Baby.addParte(new Parte(refraoBaby6, 28000, 'Refrao5'));
        Baby.addParte(new Parte(refraoBaby7, 28000, 'Refrao6'));
        Baby.addParte(new Parte(finalizacaoBaby, 12000, 'Final'));

        //quarta música
        const nFoiPConveniencia = this.inserir("Não foi por conveniência", "Marília Mendonça")

        const instrumentalnFoiPConveniencia = `...`        
        const intronFoiPConveniencia = `Bonito não é, nem chega aos pés
        Do conto de fadas que a moça sonhou`
        const verso1nFoiPConveniencia = `Não foi por querer, foi por convencer
        De tanto forçar, ele se acostumou, não soltou`
        const preRefrao1nFoiPConveniencia = `Água mole na pedra bateu
        De tão dura a pedra cedeu`
        const preRefrao2nFoiPConveniencia = `Ela achou que era amor
        Ele achou confortável, ficou`
        const principal1nFoiPConveniencia = `Não foi por amor`
        const refrao1nFoiPConveniencia = `Foi aquele domingo de cama vazia
        Saudade dos filhos, da mensagem de bom dia
        Medo de morrer sozinho, pressão da família
        Foi tudo, menos isso que chamam de amor` 
        const verso2nFoiPConveniencia = `Não teve pedido, nem data marcada
        Nem quer casar comigo, nem beijo na escada`
        const verso3nFoiPConveniencia = `Em nome da solidão e da carência
        Não foi por amor, foi por conveniência`
        const preRefrao3nFoiPConveniencia = `Água mole na pedra bateu
        De tão dura a pedra cedeu`
        const preRefrao4nFoiPConveniencia = `Ela achou que era amor
        Ele achou confortável, ficou`
        const principal2nFoiPConveniencia = `Não foi por amor`
        const refrao2nFoiPConveniencia = `Foi aquele domingo de cama vazia
        Saudade dos filhos, da mensagem de bom dia
        Medo de morrer sozinho, pressão da família
        Foi tudo, menos isso que chamam de amor`
        const verso4nFoiPConveniencia = `Não teve pedido, nem data marcada
        Nem quer casar comigo, nem beijo na escada`
        const verso5nFoiPConveniencia = `Em nome da solidão e da carência`
        const finalnFoiPConveniencia = `Não foi por amor, foi por conveniência
        Não foi por amor, foi por conveniência
        Não foi por amor, foi por conveniência`

        nFoiPConveniencia.addParte(new Parte(instrumentalnFoiPConveniencia,8000,'Instrumental'))
        nFoiPConveniencia.addParte(new Parte(intronFoiPConveniencia, 9000, 'Intro'));
        nFoiPConveniencia.addParte(new Parte(verso1nFoiPConveniencia, 11000, 'Verso1'));
        nFoiPConveniencia.addParte(new Parte(preRefrao1nFoiPConveniencia, 10000, 'PreRefrao1'));
        nFoiPConveniencia.addParte(new Parte(preRefrao2nFoiPConveniencia, 6000, 'PreRefrao2'));
        nFoiPConveniencia.addParte(new Parte(principal1nFoiPConveniencia, 1000, 'Principal1'));
        nFoiPConveniencia.addParte(new Parte(refrao1nFoiPConveniencia, 17000, 'Refrao1'));
        nFoiPConveniencia.addParte(new Parte(verso2nFoiPConveniencia, 9000, 'Verso2'));
        nFoiPConveniencia.addParte(new Parte(verso3nFoiPConveniencia, 8000, 'Verso3'));
        nFoiPConveniencia.addParte(new Parte(preRefrao3nFoiPConveniencia, 1000, 'PreRefrao3'));
        nFoiPConveniencia.addParte(new Parte(preRefrao4nFoiPConveniencia, 6000, 'PreRefrao4'));
        nFoiPConveniencia.addParte(new Parte(principal2nFoiPConveniencia, 1000, 'Principal2'));
        nFoiPConveniencia.addParte(new Parte(refrao2nFoiPConveniencia, 17000, 'Refrao2'));
        nFoiPConveniencia.addParte(new Parte(verso4nFoiPConveniencia, 9000, 'Verso4'));
        nFoiPConveniencia.addParte(new Parte(verso5nFoiPConveniencia, 1000, 'Verso5'));
        nFoiPConveniencia.addParte(new Parte(finalnFoiPConveniencia, 74000, 'Final'));
    }
}
// Exporta uma INSTÂNCIA única (Singleton) — ver pergunta 4 em respostas.md
module.exports = new MusicaDAO();