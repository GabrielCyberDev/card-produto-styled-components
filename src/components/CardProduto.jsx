import { useState } from "react";
import styled from "styled-components";

const Container = styled.div`
  min-height: 100vh;
  background: #e9ecef;
  display: flex;
  flex-direction: column;
  align-items: center;
  padding: 40px 20px;
`;

const Titulo = styled.h1`
  color: #212529;
  margin-bottom: 10px;
`;

const Descricao = styled.p`
  color: #6c757d;
  margin-bottom: 40px;
  text-align: center;
`;

const Produtos = styled.div`
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 25px;
  width: 100%;
  max-width: 1000px;

  @media (max-width: 900px) {
    grid-template-columns: repeat(2, 1fr);
  }

  @media (max-width: 600px) {
    grid-template-columns: 1fr;
  }
`;

const Card = styled.div`
  background: white;
  border-radius: 12px;
  padding: 25px;
  text-align: center;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.12);
`;

const NomeProduto = styled.h2`
  color: #212529;
  margin-bottom: 15px;
`;

const Preco = styled.p`
  color: #0d6efd;
  font-size: 1.3rem;
  font-weight: bold;
  margin-bottom: 20px;
`;

const Botao = styled.button`
  width: 100%;
  padding: 12px;
  border: none;
  border-radius: 8px;
  color: white;
  cursor: pointer;
  font-size: 1rem;
  transition: 0.3s;

  background: ${(props) =>
    props.adicionado ? "#198754" : "#6c757d"};

  &:hover {
    opacity: 0.9;
  }
`;

const produtos = [
  {
    id: 1,
    nome: "Headset Gamer RGB",
    preco: "R$ 299,90",
  },
  {
    id: 2,
    nome: "Teclado Mecânico",
    preco: "R$ 399,90",
  },
  {
    id: 3,
    nome: "Mouse Gamer",
    preco: "R$ 149,90",
  },
  {
    id: 4,
    nome: 'Monitor Gamer 24"',
    preco: "R$ 899,90",
  },
  {
    id: 5,
    nome: "Cadeira Gamer",
    preco: "R$ 1.299,90",
  },
  {
    id: 6,
    nome: "Webcam Full HD",
    preco: "R$ 249,90",
  },
];

function CardProduto() {
  const [adicionados, setAdicionados] = useState({});

  function adicionarAoCarrinho(id) {
    setAdicionados((estadoAnterior) => ({
      ...estadoAnterior,
      [id]: !estadoAnterior[id],
    }));
  }

  return (
    <Container>
      <Titulo>
        Catálogo de Produtos
      </Titulo>

      <Descricao>
        Escolha um ou mais produtos para adicionar ao carrinho.
      </Descricao>

      <Produtos>
        {produtos.map((produto) => (
          <Card key={produto.id}>
            <NomeProduto>
              {produto.nome}
            </NomeProduto>

            <Preco>
              {produto.preco}
            </Preco>

            <Botao
              adicionado={adicionados[produto.id]}
              onClick={() => adicionarAoCarrinho(produto.id)}
            >
              {adicionados[produto.id]
                ? "✓ Adicionado"
                : "Adicionar ao carrinho"}
            </Botao>
          </Card>
        ))}
      </Produtos>
    </Container>
  );
}

export default CardProduto;