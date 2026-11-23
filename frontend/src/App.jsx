import { useState } from 'react'
import { Container, Row, Col } from 'react-bootstrap'
// import './App.css'

function App() {
  return (
    <>
      <section>
        <Container>
          <Row>
            <Col className="p-3 bg-light">Left section</Col>
            <Col className="p-3 bg-secondary text-white">Right section</Col>
          </Row>
        </Container>
      </section>
    </>
  )
}

export default App
