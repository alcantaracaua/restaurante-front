export default function CardapioPage(){
   
    const produto = [
        {
            id:1,
            nome:"Hamgurguer Artesanal",
            preco:29.90,
            imagem:"/hamburquer.jpg"
        },
          {
            id:2,
            nome:"Pizza Calabresa",
            preco:49.90,
            imagem:"/pizza.jpg"
        },
           {
            id:3,
            nome:"Refrigerante Coca-cola 2L",
            preco:20,
            imagem:"/refri.jpg"
        }
    ]
    return(
        <main className="p-8">

            <h1 className="mb-6 text-3x1 font-bold">Cardapio</h1>

            <div className="grid grid-cols-3 gap-6">
              {
                produto.map(produtos=>())
              }
            </div>

        </main>

    )
}