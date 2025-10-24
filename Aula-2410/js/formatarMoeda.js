export function formatarMoeda(valor){
    const valorFormatado = new Intl.NumberFormat('pt-BR', {
        //definir o estilo de formatação
        style: 'currency',

        //definir qual a moeda que será usada
        currency: 'BRL'
    }).format(valor);
    return valorFormatado;
}