import { useState, useReducer } from 'react'
import { Container, Row, Col, Form } from 'react-bootstrap'
import ResumeForm from '../components/ResumeForm'
import ViewResume from '../components/ViewResume'

function CreateResume() {
  const initFormState = {
    jobTitle: '',
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    summary: ''
  }

  function formReducer(state, action){
    switch (action.type) {
      case 'JOB_TITLE':
        return {
          ...state,
          jobTitle: action.payload
        }
      case 'FIRST_NAME':
        return {
          ...state,
          firstName: action.payload
        }
      case 'LAST_NAME':
        return {
          ...state,
          lastName: action.payload
        }
      case 'EMAIL':
        return {
          ...state,
          email: action.payload
        }
      case 'PHONE':
        return {
          ...state,
          phone: action.payload
        }
      case 'SUMMARY':
        return {
          ...state,
          summary: action.payload
        }
    
      default:
        return state
    }
  }

  const [formState, dispatch] = useReducer(formReducer, initFormState)

  function handleFormInput(e, params){
    const { type } = params
    
    dispatch({ type, payload: e.target.value })
  }

  return (
    <>
      <section>
        <Container>
          <Row>
            <Col className="p-3 bg-light">
              <ResumeForm formState={formState} handleFormInput={handleFormInput} />
            </Col>
            <Col className="p-3 bg-secondary text-white">
              <ViewResume formState={formState} />
            </Col>
          </Row>
        </Container>
      </section>
    </>
  )
}

export default CreateResume
