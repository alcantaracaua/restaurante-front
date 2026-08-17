"use client"

import Image from 'next/image'


export default function Home() {

  async function cadastrar(e:any) {
    e.preventDefault()
    alert("Produto cadastrado com sucesso")
  }
  


  return (
    <main className="min-h-screen bg-gray-100 flex items-center justify-center">

    <div className="w-full max-w-lg bg-white rounded-x1 shadow-md p-8 grid grid-cols gap-4">

      <Image 
      src="/lula-restaurante.png"
      alt="logotipo"
      width={150}
      height={150}
      className='mx-auto mb-4'
      />


      <h1 className="text-2x1 font-bold text-black mb-6">
        Restaurante - Come mas...
      </h1>

      <input type="text" 
      placeholder="Digite a descricao..."
      className="w-full rounded border gray-200 bg-white px-4 py-3 text-sm tex-gray-900" 
      />

      <input type="text" 
      placeholder="Digite o preco..."
      className="w-full rounded border gray-200 bg-white px-4 py-3 text-sm tex-gray-900"
      />

      <input type="text" 
      placeholder="Digite a categoria..."
      className="w-full rounded border gray-200 bg-white px-4 py-3 text-sm tex-gray-900"
      />

      <input type="text" 
      placeholder="O lanche esta disponivel..." 
      className="w-full rounded border gray-200 bg-white px-4 py-3 text-sm tex-gray-900"
      />
      
      <button
      onClick={cadastrar}
      className="w-full rounded-x2
      bg-green-400 px-4 py-3
      font-medium text-black shadow-sm cursor-pointer 
      hover: bg-green-800" 
      >
        Cadastrar</button>

    </div>
    </main>
  );
}
