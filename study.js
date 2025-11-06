const { useState, useEffect } = React;

const StudyTimer = () => {
  const [minutosIniciais, setMinutosIniciais] = useState(25);
  const [segundosRestantes, setSegundosRestantes] = useState(minutosIniciais * 60);
  const [ativo, setAtivo] = useState(false);
  const [sessoesCompletas, setSessoesCompletas] = useState(0);
  const [tempoTotalEstudado, setTempoTotalEstudado] = useState(0);
  const [mensagem, setMensagem] = useState('');

  useEffect(() => {
    let interval = null;

    if (ativo && segundosRestantes > 0) {
      interval = setInterval(() => {
        setSegundosRestantes(segundos => segundos - 1);
      }, 1000);
    } else {
      clearInterval(interval);
    }
    
    return () => clearInterval(interval);
  }, [ativo, segundosRestantes]);

  
  useEffect(() => {
    if (segundosRestantes === 0 && ativo) {
      setAtivo(false);
      setSessoesCompletas(sessoes => sessoes + 1);
      setTempoTotalEstudado(total => total + (minutosIniciais * 60));
      setMensagem('Sessão de estudo concluída! Bom trabalho.');
    }
  }, [segundosRestantes, ativo, minutosIniciais]);


  const formatarTempo = (totalSegundos) => {
    const minutos = Math.floor(totalSegundos / 60);
    const segundos = totalSegundos % 60;
    return `${String(minutos).padStart(2, '0')}:${String(segundos).padStart(2, '0')}`;
  };


  const handleInputChange = (e) => {
    const novosMinutos = parseInt(e.target.value, 10);
    if (novosMinutos > 0) {
      setMinutosIniciais(novosMinutos);
      if (!ativo) {
        setSegundosRestantes(novosMinutos * 60);
      }
    }
  };

  const handleToggle = () => {
    if (segundosRestantes > 0) {
      setAtivo(!ativo);
      setMensagem('');
    }
  };

  const handleReset = () => {
    setAtivo(false);
    setSegundosRestantes(minutosIniciais * 60);
    setMensagem('');
  };

  const classeTimer = segundosRestantes < 60 ? 'timer alerta-vermelho' : 'timer';

  return (
    <div className="study-timer">
      <h2>Temporizador de Estudo</h2>
      
      <div className={classeTimer}>
        <h1>{formatarTempo(segundosRestantes)}</h1>
      </div>

      {mensagem && <p className="mensagem-conclusao">{mensagem}</p>}

      <div className="controles">
        <button onClick={handleToggle} disabled={segundosRestantes === 0}>
          {ativo ? 'Pausar' : 'Iniciar'}
        </button>
        <button onClick={handleReset}>Resetar</button>
      </div>

      <div className="configuracao">
        <label htmlFor="minutos">Minutos por sessão:</label>
        <input
          id="minutos"
          type="number"
          value={minutosIniciais}
          onChange={handleInputChange}
          disabled={ativo}
          min="1"
        />
      </div>

      <div className="estatisticas">
        <h3>Estatísticas</h3>
        <p>Sessões Completas: <strong>{sessoesCompletas}</strong></p>
        <p>Tempo Total de Estudo: <strong>{formatarTempo(tempoTotalEstudado)}</strong></p>
      </div>
    </div>
  );
};

const rootElement = document.getElementById('root');


const root = ReactDOM.createRoot(rootElement);


root.render(<StudyTimer />);