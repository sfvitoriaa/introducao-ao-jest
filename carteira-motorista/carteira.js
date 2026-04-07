function verificarCarteira(idade) {
  if (idade >= 18) {
    return { podedirigir: true };
  } else {
    return { podedirigir: false };
  }
}

module.exports = verificarCarteira;

suruba