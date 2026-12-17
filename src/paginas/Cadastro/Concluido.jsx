import { Col, Row } from "react-grid-system";
import { Tipografia } from "../../componentes/Tipografia/Tipografia";

import concluido from "./assets/cliente-concluido.png";
import { Botao } from "../../componentes/Botao/Botao";
import styled from "@emotion/styled";
import { Link } from "react-router-dom";

const ImagemEstilizada = styled.img`
  max-width: 100%;
  border-radius: 16px;
`;

const Concluido = () => {
  return (
    <>
      <div style={{ textAlign: "center" }}>
        <Tipografia variante="h1" componente="h1">
          Crie seu cadastro
        </Tipografia>
        <Tipografia variante="h3" componente="h3">
          Agora é só começar a se conectar com os melhores freelancers do
          mercado!
        </Tipografia>
        <figure>
          <ImagemEstilizada src={concluido} alt="Concluído" />
        </figure>
        <Row justify="center">
          <Col lg={6} md={6} sm={6} style={{ textAlign: "center" }}>
            <Link to="/cadastro">
              <Botao variante="secundaria">Voltar para a home</Botao>
            </Link>
          </Col>
        </Row>
      </div>
    </>
  );
};

export default Concluido;
