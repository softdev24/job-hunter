import { Container, Row, Col, Form } from 'react-bootstrap'

const viewResume = ({ formState })=>{
    return (
        <Row>
            <Col className='border'>
                <Row>
                    <Col>
                        {formState.jobTitle}
                    </Col>
                    <Col>
                        
                    </Col>
                </Row>
            </Col>
            <Col className='border'>
                <h1>{formState.summary}</h1>
            </Col>
        </Row>
    )
}

export default viewResume